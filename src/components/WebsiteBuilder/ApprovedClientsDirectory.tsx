import React, { useEffect, useState } from 'react';
import { fetchApprovedClients, FirestoreClientRecord } from '../../lib/clientsStore';
import { Share2, Copy, Check, MessageCircle, ExternalLink, Building2, MapPin, Sparkles, Star } from 'lucide-react';

interface ApprovedClientsDirectoryProps {
  onSelectClientSlug: (slug: string) => void;
}

export const ApprovedClientsDirectory: React.FC<ApprovedClientsDirectoryProps> = ({ onSelectClientSlug }) => {
  const [clients, setClients] = useState<FirestoreClientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const data = await fetchApprovedClients();
      setClients(data);
    } catch (err) {
      console.error('Failed to load approved clients:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopyLink = (client: FirestoreClientRecord) => {
    const url = `https://jb-digital-marketing.ai.studio/?client=${client.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedId(client.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getPriceDisplay = (client: FirestoreClientRecord) => {
    if (!client.price || client.price.trim() === '') return null;
    const cleanPrice = client.price.trim().replace(/^₹/, '');
    if (!cleanPrice) return null;
    return `From ₹${cleanPrice}`;
  };

  if (loading) {
    return (
      <div className="py-8 text-center text-slate-400 text-xs">
        Loading approved business directory...
      </div>
    );
  }

  if (clients.length === 0) {
    return (
      <div className="py-10 px-6 text-center rounded-3xl bg-[#0A1128] border border-slate-800 space-y-2">
        <Sparkles className="w-8 h-8 text-amber-400 mx-auto" />
        <h3 className="text-sm font-bold text-white">No Approved Client Pages Yet</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Submitted websites will appear here once reviewed and approved by the admin.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-left">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-lg font-black text-white flex items-center gap-2">
          <Building2 className="w-5 h-5 text-amber-400" />
          Approved Business Directory ({clients.length})
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Explore successfully launched and verified client websites in Gurugram & Pan India.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {clients.map((client) => {
          const clientUrl = `https://jb-digital-marketing.ai.studio/?client=${client.slug}`;
          const coverPhoto = client.uploadedImages && client.uploadedImages.length > 0 ? client.uploadedImages[0].url : null;
          const priceBadge = getPriceDisplay(client);

          return (
            <div 
              key={client.id}
              className="rounded-3xl bg-[#0A1128] border border-slate-800 p-6 space-y-4 shadow-xl hover:border-amber-500/40 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                
                {/* Cover Photo or Placeholder */}
                {coverPhoto ? (
                  <div className="h-44 rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
                    <img src={coverPhoto} alt={client.businessName} className="w-full h-full object-cover" />
                  </div>
                ) : (
                  <div className="h-44 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-slate-700" />
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                    {client.businessCategory || 'Professional Service'}
                  </span>
                  {priceBadge && (
                    <span className="px-3 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
                      {priceBadge}
                    </span>
                  )}
                </div>

                <h4 className="text-lg font-black text-white">{client.businessName}</h4>

                {/* Star rating and review count only if real approved reviews exist */}
                {client.ratingCount && client.ratingCount > 0 ? (
                  <div className="flex items-center gap-1.5 text-xs text-amber-300 font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{(client.ratingSum! / client.ratingCount).toFixed(1)}</span>
                    <span className="text-slate-400 font-normal">({client.ratingCount} review{client.ratingCount > 1 ? 's' : ''})</span>
                  </div>
                ) : null}

                <p className="text-xs text-slate-300 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  <span>{client.location || 'Gurugram, Haryana'}</span>
                </p>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {client.aboutBusiness}
                </p>
              </div>

              {/* Share & Visit Actions */}
              <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectClientSlug(client.slug)}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>View Page</span>
                </button>

                <div className="flex items-center gap-1.5">
                  {/* Copy Link */}
                  <button
                    type="button"
                    onClick={() => handleCopyLink(client)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                    title="Copy Link"
                  >
                    {copiedId === client.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>

                  {/* Share on WhatsApp */}
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(`Check out ${client.businessName} - ${clientUrl}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-[#25D366] hover:bg-[#20ba5a] text-white text-xs flex items-center gap-1 transition-colors shadow-md"
                    title="Share on WhatsApp"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-white" />
                  </a>

                  {/* Native Share */}
                  {typeof navigator !== 'undefined' && (navigator as any).share && (
                    <button
                      type="button"
                      onClick={() => {
                        (navigator as any).share({
                          title: client.businessName,
                          text: `Check out ${client.businessName}`,
                          url: clientUrl
                        }).catch(() => {});
                      }}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs flex items-center gap-1 transition-colors cursor-pointer"
                      title="Native Share"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
