import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import crypto from 'crypto';
import nodemailer from 'nodemailer';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
// Server-side: use SUPABASE_SERVICE_ROLE_KEY to bypass Row-Level Security
const supabaseKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) as string;
const supabase = createClient(supabaseUrl, supabaseKey);

// Shopier API Credentials
const SHOPIER_API_SECRET = process.env.SHOPIER_API_SECRET || "";

// Gmail SMTP Email Credentials
const EMAIL_USER = process.env.EMAIL_USER || "";
const EMAIL_PASS = process.env.EMAIL_PASS || "";

export async function POST(req: Request) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let platform_order_id = "";
    let status = "";
    let total_order_value = "";
    let random_nr = "";
    let signature = "";
    let email = "";
    let buyer_name = "";

    if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      platform_order_id = (formData.get('platform_order_id') as string) || "";
      status = (formData.get('status') as string) || "";
      total_order_value = (formData.get('total_order_value') as string) || "";
      random_nr = (formData.get('random_nr') as string) || "";
      signature = (formData.get('signature') as string) || "";
      email = (formData.get('email') as string) || "";
      buyer_name = (formData.get('buyer_name') as string) || "";
    } else {
      // Fallback for application/json or other types
      const body = await req.json().catch(() => ({}));
      platform_order_id = body.platform_order_id || "";
      status = body.status || "";
      total_order_value = body.total_order_value || "";
      random_nr = body.random_nr || "";
      signature = body.signature || "";
      email = body.email || "";
      buyer_name = body.buyer_name || "";
    }

    // 1. Signature Verification
    if (!SHOPIER_API_SECRET) {
      console.error("SHOPIER_API_SECRET is missing in environment variables!");
      return new Response("Configuration error", { status: 500 });
    }

    const hashData = random_nr + platform_order_id + total_order_value;
    const expectedSignature = crypto
      .createHmac('sha256', SHOPIER_API_SECRET)
      .update(hashData)
      .digest('base64');

    if (signature !== expectedSignature) {
      console.error("Shopier Webhook: Invalid signature!");
      return new Response("Invalid signature", { status: 400 });
    }

    // 2. Check payment status
    if (status.toLowerCase() !== 'success') {
      return NextResponse.json({ status: "ignored_failed_status" });
    }

    // 3. Select an unused license key from Supabase (status='active' and hardware_id is null)
    // We fetch one key where user_id is the admin user, indicating it is pre-generated and unsold.
    const { data: licenseData, error: selectError } = await supabase
      .from('licenses')
      .select('*')
      .eq('status', 'active')
      .is('hardware_id', null)
      .limit(1);

    if (selectError || !licenseData || licenseData.length === 0) {
      console.error("No unused license key found in database!");
      return new Response("No available licenses", { status: 500 });
    }

    const selectedLicense = licenseData[0];
    const licenseKey = selectedLicense.license_key;

    // 4. Check if a registered user exists on our site with this email
    const { data: userData } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    const updateData: any = {};
    if (userData) {
      // Link the license key to their website user account
      updateData.user_id = userData.id;
    }

    // Mark the license as sold by removing its link to admin or keeping status active
    // (If userData is not found yet, user_id remains unchanged or null so they can link it on registration)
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
        subject: 'PC Optimizer PRO VIP Lisans Anahtariniz!',
        html: `
          <div style="font-family: 'Segoe UI', Arial, sans-serif; background-color: #0a0a0f; color: #ffffff; padding: 40px; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid #1c2233;">
            <div style="text-align: center; margin-bottom: 30px;">
              <span style="font-size: 42px;">⚡</span>
              <h1 style="color: #ff3333; margin: 10px 0 0 0; font-size: 28px;">PC Optimizer PRO</h1>
              <p style="color: #788299; font-size: 14px; margin: 5px 0 0 0;">Esport Edition &bull; VIP Lisans</p>
            </div>
            
            <p>Merhaba ${buyer_name || 'Degerli Musterimiz'},</p>
            <p>PC Optimizer PRO VIP satin aldiginiz icin tesekkur ederiz! Siparisiniz basariyla onaylandi.</p>
            
            <div style="background-color: #11111a; padding: 25px; border-radius: 8px; border: 1px solid #1c2233; margin: 30px 0; text-align: center;">
              <p style="color: #888; margin: 0 0 10px 0; font-size: 14px; font-weight: bold; text-transform: uppercase;">SIZE OZEL LISANS ANAHTARINIZ</p>
              <code style="display: inline-block; background-color: rgba(0, 255, 136, 0.1); color: #00ff88; padding: 12px 24px; border-radius: 6px; border: 1px dashed #00ff88; font-size: 20px; font-family: monospace; letter-spacing: 2px;">
                ${licenseKey}
              </code>
            </div>
            
            <h3 style="color: #00ff88; margin-top: 25px;">Kurulum ve Aktivasyon Adimlari:</h3>
            <ol style="line-height: 1.6; padding-left: 20px; color: #ccc;">
              <li>Programi indirmek icin buraya tiklayin: <a href="https://pcoptimizerpro.tr/download/PCOptimizerPRO.zip" style="color: #00e5ff; text-decoration: none; font-weight: bold;">PCOptimizerPRO.zip</a></li>
              <li>ZIP dosyasini klasore cikartin ve kirmizi roket logolu <strong>PCOptimizer.exe</strong>'yi calistirin.</li>
              <li>Acilan ekranda yukaridaki lisans anahtarinizi yapistirarak <strong>"Aktif Et"</strong> butonuna basin.</li>
              <li>Islem bittikten sonra <strong>"Oyun Profilleri"</strong> sekmesinden istediginiz oyunu tek tikla e-spor modunda baslatabilirsiniz.</li>
            </ol>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #1c2233; font-size: 12px; color: #555; text-align: center;">
              <p>Herhangi bir sorunuzda destek almak icin destek.pcoptimizer@gmail.com adresinden bize ulasabilirsiniz.</p>
              <p>&copy; 2026 PC Optimizer PRO. Tum haklari saklidir.</p>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log(`[+] Webhook: License key ${licenseKey} sent successfully to ${email}`);
    } else {
      console.warn("Email credentials missing, email delivery skipped but key is reserved.");
    }

    return new Response("OK", { status: 200 });
  } catch (error: any) {
    console.error("Webhook Error:", error.message);
    return new Response("Internal server error", { status: 500 });
  }
}
