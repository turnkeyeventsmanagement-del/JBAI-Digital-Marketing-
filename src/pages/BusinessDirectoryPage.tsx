import React, { useEffect, useState } from 'react';
import { ApprovedClientsDirectory } from '../components/WebsiteBuilder/ApprovedClientsDirectory';
import { FirestoreClientRecord, fetchApprovedClients } from '../lib/clientsStore';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { MapPin, Phone, MessageCircle, ExternalLink, Building2, Star } from 'lucide-react';
import { ClientReviewsSection } from '../components/WebsiteBuilder/ClientReviewsSection';

interface BusinessDirectoryPageProps {
  onNavigate: (page: any) => void;
}

export const BusinessDirectoryPage: React.FC<BusinessDirectoryPageProps> = ({ onNavigate }) => {
  const [slugClient, setSlugClient] = useState<FirestoreClientRecord | null>(null);
  const [loadingSlug, setLoadingSlug] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const clientSlug = params.get('client');
    if (clientSlug) {
      fetchClientBySlug(clientSlug);
    } else {
      setLoadingSlug(false);
    }
  }, []);

  const fetchClientBySlug = async (slug: string) => {
    try {
      const q = query(collection(db, 'clients'), where('slug', '==', slug));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const docData = snap.docs[0].data() as FirestoreClientRecord;
        setSlugClient({ ...docData, id: snap.docs[0].id });
      }
    } catch (err) {
      console.error('Failed to load client by slug:', err);
    } finally {
      setLoadingSlug(false);
    }
  };

  const handleSelectClientSlug = (slug: string) => {
    window.location.search = `?client=${slug}`;
  };

  if (loadingSlug) {
    return (
      <div className="py-20 bg-[#070B19] text-center text-slate-400 text-sm">
        Loading directory...
      </div>
    );
  }

  if (slugClient) {
    return (
      <div className="py-10 bg-[#070B19] text-left min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 animate-in fade-in duration-300">
          <div className="flex items-center justify-between bg-[#0A1128] p-4 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => { window.location.href = window.location.pathname; }}
              className="text-xs text-amber-400 hover:text-white font-bold flex items-center gap-1 cursor-pointer"
            >
              ← Back to Business Directory
            </button>
            <span className="text-xs text-slate-400">Verified Client Portal</span>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-[#1C2D5A] to-[#0A1128] p-8 text-center border border-amber-500/40 space-y-4 shadow-2xl">
            {slugClient.uploadedImages && slugClient.uploadedImages.length > 0 ? (
              <img
                src={(slugClient.uploadedImages.find((img: any) => img.isLogo) || slugClient.uploadedImages[0]).url}
                alt="Logo"
                className="w-16 h-16 rounded-2xl object-cover mx-auto shadow-lg border-2 border-amber-400"
              />
            ) : null}
            <h1 className="text-3xl sm:text-4xl font-black text-[#FFD700]">{slugClient.businessName}</h1>
            <p className="text-sm text-amber-300 font-bold uppercase tracking-wide">{slugClient.businessCategory}</p>
            <p className="text-xs text-slate-300 flex items-center justify-center gap-1.5">
              <MapPin className="w-4 h-4 text-orange-400" />
              <span>{slugClient.location}</span>
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <a
                href={`https://wa.me/918287876038?text=${encodeURIComponent(`Hi, I want to inquire about ${slugClient.businessName}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-2xl bg-[#25D366] text-white font-bold text-xs flex items-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={`tel:${slugClient.phone.replace(/[^0-9+]/g, '') || '+918287876038'}`}
                className="px-6 py-3 rounded-2xl bg-amber-500 text-slate-950 font-extrabold text-xs flex items-center gap-2 shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-[#0A1128] border border-slate-800 p-8 space-y-4 shadow-xl">
            <h2 className="text-xl font-extrabold text-amber-400 uppercase tracking-wider">About Us</h2>
            <div className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {slugClient.aboutBusiness}
            </div>
          </div>

          <div className="rounded-3xl bg-[#0A1128] border border-slate-800 p-8 space-y-4 shadow-xl">
            <h2 className="text-xl font-extrabold text-amber-400 uppercase tracking-wider">Services & Packages</h2>
            <div className="text-xs sm:text-sm text-slate-200 font-mono whitespace-pre-line bg-[#070B19] p-4 rounded-2xl border border-slate-800">
              {slugClient.pricing}
            </div>
          </div>

          {slugClient.uploadedImages && slugClient.uploadedImages.length > 0 && (
            <div className="rounded-3xl bg-[#0A1128] border border-slate-800 p-8 space-y-4 shadow-xl">
              <h2 className="text-xl font-extrabold text-cyan-400 uppercase tracking-wider">Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {slugClient.uploadedImages.map((img: any, i: number) => (
                  <div key={i} className="h-48 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
                    <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <ClientReviewsSection client={slugClient} />
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <Building2 className="w-4 h-4 text-amber-400" />
          <span>Verified Client Showcase</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          Business Directory
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Explore successfully launched and approved client websites in Gurugram & Pan India. Tapping any card opens that business's full page.
        </p>
      </div>

      <ApprovedClientsDirectory onSelectClientSlug={handleSelectClientSlug} />

    </div>
  );
};
