import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";
import crypto from "https://deno.land/std@0.168.0/node/crypto.ts";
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
    const supabaseClient = createClient(
      Deno.env.get("SUPABASE_URL") ?? "",
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
    );

    const { data: settings } = await supabaseClient
      .from("site_settings")
      .select("*")
      .single();

    if (!settings || !settings.oxapay_api_key) {
      throw new Error("Missing OxaPay API Key in settings");
    }

    const payload = await req.text();
    const hmacHeader = req.headers.get("hmac");

    const calculatedHmac = crypto
      .createHmac("sha512", settings.oxapay_api_key)
      .update(payload)
      .digest("hex");

    if (calculatedHmac !== hmacHeader) {
      return new Response("Invalid HMAC signature", { status: 400 });
    }

    const data = JSON.parse(payload);

    if (data.type === "invoice" && data.status === "Paid") {
      const { data: order, error: orderError } = await supabaseClient
        .from("orders")
        .update({ status: "paid" })
        .eq("transaction_id", data.track_id)
        .select()
        .single();

      if (orderError) throw orderError;

      // Send Email Notification using SMTP
      if (order && order.customer_email) {
          const emailHtml = `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
              <h2 style="color: #00cfd5;">Payment Confirmed!</h2>
              <p>Hello <strong>${order.customer_name}</strong>,</p>
              <p>Thank you for your payment. Your order has been successfully confirmed and is now being processed.</p>
              <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 0; font-size: 14px; color: #666;">Order ID: #${order.id}</p>
                <p style="margin: 5px 0 0 0; font-size: 14px; color: #666;">Transaction ID: ${data.track_id}</p>
                <p style="margin: 5px 0 0 0; font-size: 14px; color: #666;">Amount: ${data.amount} ${data.currency} (${data.value} USD)</p>
              </div>
              <p>You will receive your delivery shortly. If you have any questions, feel free to contact us.</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="font-size: 12px; color: #999;">Regards,<br />${settings.site_title || 'Digital Canvas'}</p>
            </div>
          `;

          if (settings.smtp_host && settings.smtp_user && settings.smtp_pass) {
            try {
              const client = new SmtpClient();
              const port = Number(settings.smtp_port) || 587;
              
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

              await client.send({
                from: settings.smtp_from_email || settings.smtp_user,
                fromName: settings.smtp_from_name || settings.site_title || "Digital Canvas",
                to: order.customer_email,
                subject: `Payment Confirmed - Order #${order.id}`,
                content: emailHtml,
                html: emailHtml,
              });

              await client.close();
              console.log("Email sent successfully via SMTP");
            } catch (smtpError) {
              console.error("SMTP Delivery Error:", smtpError);
            }
          }
      }
    }

    return new Response("OK", { status: 200, headers: corsHeaders });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
