'use client'

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

interface Review {
  id: string;
  user_name: string;
  last_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export default function Reviews() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchReviews = async () => {
    try {
      const res = await fetch('/api/reviews');
      const data = await res.json();
      if (data.reviews) {
        setReviews(data.reviews);
      }
    } catch (error) {
      console.error("Yorumlar çekilirken hata oluştu", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);
    setSubmitError('');

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: user.id,
          rating,
          comment
        })
      });

      const data = await res.json();

      if (!res.ok) {
        setSubmitError(data.error || 'Yorum gönderilirken bir hata oluştu.');
      } else {
        setIsFormOpen(false);
        setComment('');
        setRating(5);
        fetchReviews(); // Yorumları yenile
      }
    } catch (error) {
      setSubmitError('Bağlantı hatası.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (count: number) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} style={{ color: i < count ? '#FFD700' : '#333', fontSize: '1.2rem' }}>
        ★
      </span>
    ));
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : '5.0';

  return (
    <section id="reviews" style={{ padding: '80px 20px', background: '#0a0a0a' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Kullanıcı <span className="text-neon-green">Değerlendirmeleri</span></h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', fontSize: '1.2rem' }}>
            <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{averageRating}</span>
            <div>{renderStars(Math.round(Number(averageRating)))}</div>
            <span style={{ color: '#888' }}>({reviews.length} Değerlendirme)</span>
          </div>

          {user && !isFormOpen && (
            <button 
              onClick={() => setIsFormOpen(true)} 
              className="btn btn-primary" 
              style={{ marginTop: '20px' }}
            >
              Değerlendirme Yap
            </button>
          )}
        </div>

        {isFormOpen && (
          <div style={{ maxWidth: '500px', margin: '0 auto 50px auto', background: '#111', padding: '30px', borderRadius: '15px', border: '1px solid #333' }}>
            <h3 style={{ marginBottom: '20px' }}>Yorumunuzu Yazın</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '10px' }}>Puanınız:</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {[1, 2, 3, 4, 5].map(num => (
                    <span 
                      key={num} 
                      onClick={() => setRating(num)}
                      style={{ 
                        color: num <= rating ? '#FFD700' : '#444', 
                        cursor: 'pointer', 
                        fontSize: '2rem',
                        transition: 'color 0.2s'
                      }}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: '20px' }}>
                <textarea 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Deneyimlerinizi bizimle paylaşın..."
                  required
                  style={{ width: '100%', height: '100px', background: '#222', color: '#fff', border: '1px solid #444', borderRadius: '8px', padding: '10px' }}
                />
              </div>
              {submitError && <div style={{ color: '#ff4444', marginBottom: '15px' }}>{submitError}</div>}
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" disabled={isSubmitting} className="btn btn-primary" style={{ flex: 1 }}>
                  {isSubmitting ? 'Gönderiliyor...' : 'Gönder'}
                </button>
                <button type="button" onClick={() => setIsFormOpen(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                  İptal
                </button>
              </div>
            </form>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {loading ? (
            <p style={{ textAlign: 'center', width: '100%', color: '#888' }}>Yorumlar yükleniyor...</p>
          ) : reviews.length === 0 ? (
            <p style={{ textAlign: 'center', width: '100%', color: '#888' }}>Henüz değerlendirme yapılmamış. İlk değerlendiren siz olun!</p>
          ) : (
            reviews.map(review => (
              <div key={review.id} style={{ background: '#111', padding: '25px', borderRadius: '15px', border: '1px solid #222', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                      {review.user_name} {review.last_name.charAt(0)}.
                      <span style={{ fontSize: '0.8rem', color: '#00ff88', marginLeft: '10px', background: 'rgba(0,255,136,0.1)', padding: '2px 8px', borderRadius: '12px' }}>
                        ✓ Doğrulanmış Satın Alım
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#666', marginTop: '5px' }}>
                      {new Date(review.created_at).toLocaleDateString('tr-TR')}
                    </div>
                  </div>
                  <div>
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p style={{ color: '#ccc', lineHeight: '1.6' }}>"{review.comment}"</p>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
