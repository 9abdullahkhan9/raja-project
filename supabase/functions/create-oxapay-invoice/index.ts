import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";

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
      .select("oxapay_api_key, oxapay_sandbox, site_title")
      .single();

    if (!settings || !settings.oxapay_api_key) {
      throw new Error("Missing OxaPay API Key in settings");
    }

    const { order_id, amount, email, name, description } = await req.json();

    const oxapayData = {
        amount: parseFloat(amount),
        currency: "USD",
        life_time: 60,
        fee_paid_by_payer: 1,
        under_paid_coverage: 0,
        callback_url: `${Deno.env.get("SUPABASE_URL")}/functions/v1/oxapay-webhook`,
        return_url: `${req.headers.get("origin") || "http://localhost:5173"}/success`,
        cancel_url: `${req.headers.get("origin") || "http://localhost:5173"}/checkout`,
        email: email,
        order_id: order_id,
        description: description || `Order from ${settings.site_title}`,
        sandbox: settings.oxapay_sandbox ? true : false
    };

    const response = await fetch("https://api.oxapay.com/v1/payment/invoice", {
        method: "POST",
        headers: {
            "merchant_api_key": settings.oxapay_api_key,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(oxapayData)
    });

    const body = await response.json();
    if (body.status !== 200 || !body.data?.payment_url) {
      throw new Error(body.message || "Failed to create invoice");
    }

    // Update the local transaction id to map to order_id, so the webhook can find it
    await supabaseClient.from('orders').update({
        transaction_id: body.data.track_id
    }).eq('id', order_id);

    return new Response(JSON.stringify({ payment_url: body.data.payment_url }), { 
        status: 200, 
        headers: { ...corsHeaders, "Content-Type": "application/json" }
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 400,
    });
  }
});
