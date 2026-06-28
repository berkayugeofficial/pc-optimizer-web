import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
// Using Service Role Key here if available to bypass RLS for reading user's info,
// but anon key is fine if RLS allows reading users.
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;
const supabase = createClient(supabaseUrl, supabaseKey);

// Yorumları Listele (GET)
export async function GET() {
  try {
    const { data: reviews, error } = await supabase
      .from('reviews')
      .select(`
        id,
        rating,
        comment,
        created_at,
        user_id
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error("GET Reviews Error:", error.message);
      return NextResponse.json({ error: "Yorumlar alınamadı." }, { status: 500 });
    }

    if (!reviews || reviews.length === 0) {
       return NextResponse.json({ reviews: [] });
    }

    // Kullanıcı isimlerini almak için 'users' tablosundan veri çekelim
    const userIds = reviews.map(r => r.user_id);
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('id, first_name, last_name')
      .in('id', userIds);

    const usersMap = new Map();
    if (users) {
      users.forEach(u => usersMap.set(u.id, u));
    }

    const formattedReviews = reviews.map(r => ({
      ...r,
      user_name: usersMap.get(r.user_id)?.first_name || 'İsimsiz',
      last_name: usersMap.get(r.user_id)?.last_name || 'Kullanıcı'
    }));

    return NextResponse.json({ reviews: formattedReviews });
  } catch (err) {
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}

// Yorum Ekle (POST)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { user_id, rating, comment } = body;

    if (!user_id || !rating || !comment) {
      return NextResponse.json({ error: "Eksik bilgi gönderildi." }, { status: 400 });
    }

    // Kullanıcının lisansı var mı kontrol et
    const { data: licenses, error: licenseError } = await supabase
      .from('licenses')
      .select('*')
      .eq('user_id', user_id)
      .eq('status', 'active');

    if (licenseError || !licenses || licenses.length === 0) {
      return NextResponse.json({ error: "Sadece Premium lisans sahipleri yorum yapabilir." }, { status: 403 });
    }

    // Yorum ekle
    const { data, error } = await supabase
      .from('reviews')
      .insert({
        user_id,
        rating,
        comment
      })
      .select()
      .single();

    if (error) {
      console.error("Insert Review Error:", error.message);
      return NextResponse.json({ error: "Yorum kaydedilemedi." }, { status: 500 });
    }

    return NextResponse.json({ success: true, review: data });
  } catch (err) {
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
