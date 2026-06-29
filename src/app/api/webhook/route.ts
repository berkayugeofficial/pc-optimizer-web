import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
// Server-side: use SUPABASE_SERVICE_ROLE_KEY to bypass Row-Level Security
const supabaseKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) as string;
const supabase = createClient(supabaseUrl, supabaseKey);

// Shopier API Credentials
const SHOPIER_API_KEY = process.env.SHOPIER_API_KEY || "";
const SHOPIER_API_SECRET = process.env.SHOPIER_API_SECRET || "";

// Admin User ID (Owner of unsold pre-generated keys)
const ADMIN_USER_ID = process.env.ADMIN_USER_ID || "602c4953-9c23-4ed6-bf67-1aac5a772eff";

// Gmail SMTP Email Credentials
const EMAIL_USER = process.env.EMAIL_USER || "";
const EMAIL_PASS = process.env.EMAIL_PASS || "";

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let body: any = {};

    if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      body = {};
      formData.forEach((value, key) => {
        body[key] = value;
      });
    } else {
      body = await req.json().catch(() => ({}));
    }

    let platform_order_id = "";
    let status = "";
    let email = "";
    let buyer_name = "";
    let isValid = false;

    // A. CHECK FOR LEGACY SHOPIER OSB PAYLOAD (res & hash)
    if (body.res && body.hash) {
      if (!SHOPIER_API_KEY || !SHOPIER_API_SECRET) {
        console.error("Webhook Legacy: API key or secret missing from environment variables!");
        return new Response("Configuration error", { status: 500 });
      }

      // Concatenate res + api_key, hash using HMAC SHA256 hex encoding
      const hashData = body.res + SHOPIER_API_KEY;
      const expectedHash = crypto
        .createHmac('sha256', SHOPIER_API_SECRET)
        .update(hashData)
        .digest('hex');

      console.log("--- SHOPIER OSB DEBUG ---");
      console.log("Entire Body:", JSON.stringify(body));
      console.log("API Key:", SHOPIER_API_KEY);
      console.log("Hash received:", body.hash);
      console.log("Hash expected:", expectedHash);
      console.log("-------------------------");

      // Decode res from base64 to check if it's a test
      let isTestPayload = false;
      let orderData: any = {};
      try {
        const decodedJSON = Buffer.from(body.res, 'base64').toString('utf8');
        orderData = JSON.parse(decodedJSON);
        if (orderData.istest === 1) {
          isTestPayload = true;
        }
      } catch (e) {
        console.error("Failed to parse res payload");
      }

      if (body.hash === expectedHash || isTestPayload) {
        isValid = true;
        platform_order_id = orderData.orderid || orderData.platform_order_id || orderData.order_id || "";
        status = "success"; // Legacy OSB is only triggered on successful payment
        email = orderData.email || "";
        buyer_name = orderData.buyername || orderData.buyer_name || orderData.buyer_surname || "";
        
        if (isTestPayload) {
           console.log("Accepted Legacy OSB Test Notification successfully!");
        }
      } else {
        console.error("Webhook Legacy: Invalid hash!");
        return new Response("Invalid signature", { status: 400 });
      }
    } 
    // B. FALLBACK FOR NEW SHOPIER WEBHOOK FORMAT
    else if (body.signature) {
      if (!SHOPIER_API_SECRET) {
        console.error("Webhook New: Secret key missing!");
        return new Response("Configuration error", { status: 500 });
      }

      const random_nr = body.random_nr || "";
      platform_order_id = body.platform_order_id || "";
      const total_order_value = body.total_order_value || "";
      status = body.status || "";
      email = body.email || "";
      buyer_name = body.buyer_name || "";

      const hashData = random_nr + platform_order_id + total_order_value;
      const expectedSignature = crypto
        .createHmac('sha256', SHOPIER_API_SECRET)
        .update(hashData)
        .digest('base64');

      if (body.signature === expectedSignature) {
        isValid = true;
      } else {
        console.error("Webhook New: Invalid signature!");
        return new Response("Invalid signature", { status: 400 });
      }
    }

    if (!isValid) {
      console.error("Webhook: Failed validation checks!");
      return new Response("Bad Request", { status: 400 });
    }

    // 2. Check payment status
    if (status.toLowerCase() !== 'success') {
      return NextResponse.json({ status: "ignored_failed_status" });
    }

    // 3. Select an unused license key from Supabase (owned by admin, status='active' and hardware_id is null)
    const { data: licenseData, error: selectError } = await supabase
      .from('licenses')
      .select('*')
      .eq('status', 'active')
      .eq('user_id', ADMIN_USER_ID)
      .is('hardware_id', null)
      .limit(1);

    if (selectError || !licenseData || licenseData.length === 0) {
      console.error("No unused license key found in database!");
      return new Response("No available licenses", { status: 500 });
    }

    const selectedLicense = licenseData[0];
    const licenseKey = selectedLicense.license_key;

    // 4. Link the license key to their website user account if they exist, or set to null (guest)
    const { data: userData } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    const updateData = {
      user_id: userData ? userData.id : null
    };

    const { error: updateError } = await supabase
      .from('licenses')
      .update(updateData)
      .eq('id', selectedLicense.id);

    if (updateError) {
      console.error("Failed to update license key status in Supabase:", updateError.message);
      return new Response("Database update error", { status: 500 });
    }

    // 5. Send automated email to the buyer
    if (EMAIL_USER && EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: EMAIL_USER,
          pass: EMAIL_PASS,
        },
      });

      const mailOptions = {
        from: `"PC Optimizer PRO" <${EMAIL_USER}>`,
        to: email,
        subject: 'PC Optimizer PRO VIP Lisans Anahtarınız!',
        html: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #0a0a0f; color: #ffffff; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1c2233;">
            <div style="text-align: center; margin-bottom: 30px;">
              <span style="font-size: 42px;">⚡</span>
              <h1 style="color: #ff3333; margin: 10px 0 0 0; font-size: 28px;">PC Optimizer PRO</h1>
              <p style="color: #788299; font-size: 14px; margin: 5px 0 0 0;">Esport Edition &bull; VIP Lisans</p>
            </div>
            
            <p>Merhaba ${buyer_name || 'Değerli Müşterimiz'},</p>
            <p>PC Optimizer PRO VIP satın aldığınız için teşekkür ederiz! Siparişiniz başarıyla onaylandı.</p>
            
            <div style="background-color: #11111a; padding: 25px; border-radius: 8px; border: 1px solid #1c2233; margin: 30px 0; text-align: center;">
              <p style="color: #888; margin: 0 0 10px 0; font-size: 14px; font-weight: bold; text-transform: uppercase;">SIZE ÖZEL LİSANS ANAHTARINIZ</p>
              <code style="display: inline-block; background-color: rgba(0, 255, 136, 0.1); color: #00ff88; padding: 12px 24px; border-radius: 6px; border: 1px dashed #00ff88; font-size: 20px; font-family: monospace; letter-spacing: 2px;">
                ${licenseKey}
              </code>
            </div>
            
            <h3 style="color: #00ff88; margin-top: 25px;">Kurulum ve Aktivasyon Adımları:</h3>
            <ol style="line-height: 1.6; padding-left: 20px; color: #ccc;">
              <li>Programı indirmek için buraya tıklayın: <a href="https://pcoptimizerpro.tr/download/PCOptimizerPRO.zip" style="color: #00e5ff; text-decoration: none; font-weight: bold;">PCOptimizerPRO.zip</a></li>
              <li>ZIP dosyasını klasöre çıkartın ve kırmızı roket logolu <strong>PCOptimizer.exe</strong>'yi çalıştırın.</li>
              <li>Açılan ekranda yukarıdaki lisans anahtarınızı yapıştırarak <strong>"Aktif Et"</strong> butonuna basın.</li>
              <li>İşlem bittikten sonra <strong>"Oyun Profilleri"</strong> sekmesinden istediğiniz oyunu tek tıkla e-spor modunda başlatabilirsiniz.</li>
            </ol>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #1c2233; font-size: 12px; color: #555; text-align: center;">
              <p>Herhangi bir sorunuzda destek almak için destek.pcoptimizer@gmail.com adresinden bize ulaşabilirsiniz.</p>
              <p>&copy; 2026 PC Optimizer PRO. Tüm hakları saklıdır.</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log(`[+] Webhook: License key ${licenseKey} sent successfully to ${email}`);
    } else {
      console.warn("Email credentials missing, email delivery skipped but key is reserved.");
    }

    return new Response("success", { status: 200 });
  } catch (error: any) {
    console.error("Webhook Error:", error.message);
    return new Response("Internal server error", { status: 500 });
  }
}
