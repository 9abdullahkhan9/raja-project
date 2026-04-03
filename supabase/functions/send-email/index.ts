import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";
import { SmtpClient } from "https://deno.land/x/smtp@v0.7.0/mod.ts";
import { writeAll } from "https://deno.land/std@0.168.0/streams/write_all.ts";
import { readAll } from "https://deno.land/std@0.168.0/streams/read_all.ts";

// Polyfill for deprecated Deno APIs used by x/smtp library
if (!(Deno as any).writeAll) {
  (Deno as any).writeAll = writeAll;
}
if (!(Deno as any).readAll) {
  (Deno as any).readAll = readAll;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { to, subject, html } = await req.json();

    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { data: settings } = await supabaseClient
      .from("site_settings")
      .select("*")
      .single();

    if (!settings || !settings.smtp_host || !settings.smtp_user || !settings.smtp_pass) {
      return new Response(JSON.stringify({ success: false, error: "SMTP settings not configured" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const client = new SmtpClient();
    const port = Number(settings.smtp_port) || 587;
    
    try {
      console.log(`Step 1: Connecting to ${settings.smtp_host}:${port}`);
      
      if (port === 465) {
        await client.connectTLS({
          hostname: settings.smtp_host,
          port: port,
          username: settings.smtp_user,
          password: settings.smtp_pass,
        });
      } else {
        await client.connect({
          hostname: settings.smtp_host,
          port: port,
          username: settings.smtp_user,
          password: settings.smtp_pass,
        });
      }

      console.log(`Step 2: Sending mail to ${to}`);

      await client.send({
        from: settings.smtp_from_email || settings.smtp_user,
        fromName: settings.smtp_from_name || settings.site_title || "Digital Canvas",
        to: to,
        subject: subject,
        content: html,
        html: html,
      });

      await client.close();
      console.log(`Step 3: Email sent successfully`);
      
      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });

    } catch (smtpError) {
      console.error("SMTP Error Details:", smtpError);
      return new Response(JSON.stringify({ 
        success: false, 
        error: `SMTP Library Error: ${smtpError.message || "Unknown SMTP failure"}. This usually happens when the mail server uses an older encryption method or the library is incompatible with the server's handshake.` 
      }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      });
    }

  } catch (error) {
    console.error("General Function Error:", error);
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
