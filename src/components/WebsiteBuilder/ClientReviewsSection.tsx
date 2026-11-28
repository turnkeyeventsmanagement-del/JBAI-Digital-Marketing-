import React, { useState, useEffect } from 'react';
import { fetchApprovedReviews, submitReview, ReviewRecord, FirestoreClientRecord } from '../../lib/clientsStore';
import { Star, Send, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';

interface ClientReviewsSectionProps {
  client: FirestoreClientRecord;
}

export const ClientReviewsSection: React.FC<ClientReviewsSectionProps> = ({ client }) => {
  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [authorName, setAuthorName] = useState('');
  const [reviewText, setReviewText] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (client.id) {
      loadReviews(client.id);
    }
  }, [client.id]);

  const loadReviews = async (clientId: string) => {
    try {
      const data = await fetchApprovedReviews(clientId);
      setReviews(data);
    } catch (err) {
      console.error('Failed to load reviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!authorName.trim() || !reviewText.trim()) {
      setErrorMsg('Please enter your name and review text.');
      return;
    }

    if (reviewText.length > 600) {
      setErrorMsg('Review text cannot exceed 600 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await submitReview(client.id, {
        rating,
        authorName,
        reviewText,
        phone: phone.trim() ? phone : undefined
      });
      setSuccessMsg('Review submitted successfully! It will appear publicly after admin moderation.');
      setAuthorName('');
      setReviewText('');
      setPhone('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit review.');
    } finally {
      setSubmitting(false);
    }
  };

  const avgRating = client.ratingCount && client.ratingCount > 0 ? (client.ratingSum! / client.ratingCount).toFixed(1) : null;

  return (
    <div className="rounded-3xl bg-[#0A1128] border border-slate-800 p-8 space-y-6 shadow-xl text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-amber-400 uppercase tracking-wider">Customer Reviews</h2>
          <p className="text-xs text-slate-400 mt-0.5">Real feedback from verified clients. Reviews are moderated.</p>
        </div>
        {avgRating && client.ratingCount && client.ratingCount > 0 && (
          <div className="flex items-center gap-2 bg-[#070B19] px-4 py-2 rounded-2xl border border-slate-800">
            <div className="flex items-center text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-4 h-4 ${i < Math.round(Number(avgRating)) ? 'fill-amber-400' : 'text-slate-600'}`} />
              ))}
            </div>
            <span className="text-white font-bold text-sm">{avgRating}</span>
            <span className="text-slate-400 text-xs">({client.ratingCount} review{client.ratingCount > 1 ? 's' : ''})</span>
          </div>
        )}
      </div>

      {/* Approved Reviews List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-xs text-slate-400">Loading reviews...</div>
        ) : reviews.length === 0 ? (
          <div className="text-xs text-slate-400 italic">No approved reviews yet. Be the first to write a review below!</div>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-4 rounded-2xl bg-[#070B19] border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-xs">{rev.authorName}</span>
                    {rev.source && (
                      <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-bold border border-blue-500/30">
                        Via {rev.source}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < rev.rating ? 'fill-amber-400' : 'text-slate-600'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{rev.reviewText}</p>
                <span className="text-[10px] text-slate-500 block font-mono">
                  {new Date(rev.createdAt).toLocaleDateString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Write a Review Form */}
      <div className="pt-6 border-t border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white">Write a Review</h3>
        <p className="text-xs text-slate-400">Reviews are moderated. Limit one review per phone number per business.</p>

        {successMsg && (
          <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmitReview} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Rating (1 to 5 Stars)</label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((num) => (
                <button
                  type="button"
                  key={num}
                  onClick={() => setRating(num)}
                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                    rating >= num ? 'bg-amber-400/20 border-amber-400 text-amber-300' : 'bg-slate-900 border-slate-700 text-slate-500'
                  }`}
                >
                  <Star className={`w-4 h-4 ${rating >= num ? 'fill-amber-400' : ''}`} />
                </button>
              ))}
              <span className="font-bold text-amber-400 ml-2">{rating} / 5 Stars</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Your Name *</label>
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
              />
            </div>
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Phone (Optional, Kept Private)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))}
                placeholder="9876543210"
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-slate-300 font-semibold">Review Text (Up to 600 chars) *</label>
              <span className={`text-[10px] font-mono ${reviewText.length > 600 ? 'text-rose-400' : 'text-slate-500'}`}>
                {reviewText.length}/600
              </span>
            </div>
            <textarea
              required
              rows={3}
              maxLength={600}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Share your experience with this business..."
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-60 shadow-md"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{submitting ? 'Submitting Review...' : 'Submit Review'}</span>
          </button>
        </form>
      </div>
    </div>
  );
};
