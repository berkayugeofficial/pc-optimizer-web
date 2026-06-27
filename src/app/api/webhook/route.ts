import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// Initialize Supabase with service role or anon key. 
// For this webhook simulation we are using the public keys, but in production
// a webhook should use a SUPABASE_SERVICE_ROLE_KEY to bypass RLS securely.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;
const supabase = createClient(supabaseUrl, supabaseKey);

function generateLicenseKey(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let key = "";
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    if (i < 3) key += "-";
  }
  return key;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const userId = body.user_id;

    if (!userId) {
      return NextResponse.json({ error: "Missing user_id" }, { status: 400 });
    }

    // 1. Yeni Anahtar Üret
    const newKey = generateLicenseKey();

    // 2. Supabase 'licenses' tablosuna kaydet
    const { error } = await supabase.from('licenses').insert({
      user_id: userId,
      license_key: newKey,
      status: 'active'
    });

    if (error) {
      console.error("Supabase Error:", error.message);
      return NextResponse.json({ error: "Veritabanına kaydedilemedi." }, { status: 500 });
    }

    // 3. İstemciye (Veya PayTR'ye) Başarılı Dönüş Yap
    return NextResponse.json({ status: "success", licenseKey: newKey });
  } catch (error) {
    return NextResponse.json({ status: "error" }, { status: 400 });
  }
}
