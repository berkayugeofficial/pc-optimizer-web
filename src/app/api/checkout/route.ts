import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    // Şimdilik demo/simülasyon amacıyla ödeme başarılı (success) rotasına yönlendiren bir Mock URL dönüyoruz.
    const mockCheckoutUrl = `/success`;
    return NextResponse.json({ url: mockCheckoutUrl });
  } catch (error) {
    return NextResponse.json({ error: 'Ödeme başlatılamadı' }, { status: 500 });
  }
}
