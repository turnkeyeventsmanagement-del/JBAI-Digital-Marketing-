import React, { useState, useId, useMemo } from 'react';
import { 
  Rocket, 
  Phone, 
  MessageCircle, 
  Building2, 
  MapPin, 
  Image as ImageIcon, 
  Sparkles, 
  CheckCircle2, 
  ExternalLink, 
  Copy, 
  Check, 
  Upload, 
  X, 
  Loader2,
  Share2,
  ShieldCheck
} from 'lucide-react';
import { createClientSubmission, FirestoreClientRecord } from '../lib/clientsStore';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { triggerDualWhatsAppAutomation, DualWhatsAppAutomationResult } from '../utils/whatsappAutomation';
import { DualWhatsAppDispatchCard } from '../components/DualWhatsAppDispatchCard';
import { ClientReviewsSection } from '../components/WebsiteBuilder/ClientReviewsSection';

interface UploadedImage {
  id: string;
  name: string;
  url: string;
  size: string;
  isLogo: boolean;
}

interface ListYourBusinessPageProps {
  onNavigate: (page: any) => void;
}

export const ListYourBusinessPage: React.FC<ListYourBusinessPageProps> = ({ onNavigate }) => {
  const fileInputId = useId();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    businessName: '',
    businessCategory: '',
    aboutBusiness: '',
    location: 'Sector 67, Gurugram, Haryana',
    pricing: '• Standard Consultation & Service: Inquire Now for Quote\n• Custom Packages available on WhatsApp',
    price: '',
    photosLink: ''
  });

  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([
    {
      id: 'default-logo',
      name: 'brand_logo.png',
      url: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=500&auto=format&fit=crop&q=80',
      size: '240 KB',
      isLogo: true
    }
  ]);

  const [hasRealReviewsAwards, setHasRealReviewsAwards] = useState(false);
  const [isSavingSite, setIsSavingSite] = useState(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [activeSite, setActiveSite] = useState<any | null>(null);
  const [builderDualAutomation, setBuilderDualAutomation] = useState<DualWhatsAppAutomationResult | null>(null);

  // Check URL for client parameter
  const [slugClient, setSlugClient] = useState<FirestoreClientRecord | null>(null);
  const [loadingSlug, setLoadingSlug] = useState(true);

  React.useEffect(() => {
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

  const wordCount = useMemo(() => {
    if (!formData.aboutBusiness.trim()) return 0;
    return formData.aboutBusiness.trim().split(/\s+/).filter(Boolean).length;
  }, [formData.aboutBusiness]);

  const geoMetadata = useMemo(() => {
    const rawLoc = formData.location.trim() || 'Sector 67, Gurugram, Haryana';
    const city = rawLoc.toLowerCase().includes('gurugram') || rawLoc.toLowerCase().includes('gurgaon')
      ? 'Gurugram'
      : rawLoc.split(',')[0].trim();
    const sectorMatch = rawLoc.match(/Sector\s*\d+/i);
    const sector = sectorMatch ? sectorMatch[0] : 'Sector 67';
    return { city, sector, fullAddress: rawLoc };
  }, [formData.location]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const newUploaded: UploadedImage[] = [];
    Array.from(files).forEach((file, index) => {
      const url = URL.createObjectURL(file);
      const sizeKb = Math.round(file.size / 1024);
      newUploaded.push({
        id: `img-${Date.now()}-${index}`,
        name: file.name,
        url,
        size: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${sizeKb} KB`,
        isLogo: uploadedImages.length === 0 && index === 0
      });
    });
    setUploadedImages((prev) => [...prev, ...newUploaded]);
  };

  const handleRemoveImage = (id: string) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleSetAsLogo = (id: string) => {
    setUploadedImages((prev) =>
      prev.map((img) => ({
        ...img,
        isLogo: img.id === id
      }))
    );
  };

  const handleGenerateAndSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSavingSite) return;

    if (!formData.name.trim() || !formData.phone.trim() || !formData.businessName.trim() || !formData.businessCategory.trim()) {
      setSaveSuccessMessage('⚠️ Please fill in all required fields (Full Name, Contact Number, Business Name, Business Category).');
      return;
    }

    setIsSavingSite(true);
    setSaveSuccessMessage(null);

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        businessName: formData.businessName,
        businessCategory: formData.businessCategory,
        aboutBusiness: formData.aboutBusiness || `${formData.businessName} provides professional ${formData.businessCategory} in ${formData.location}.`,
        location: formData.location,
        pricing: formData.pricing,
        price: formData.price.trim(),
        photosLink: formData.photosLink,
        uploadedImages: uploadedImages
      };

      const savedResult = await createClientSubmission(payload);
      if (!savedResult) throw new Error('Failed to submit client');

      const newRecord = {
        id: savedResult.id,
        ...payload,
        status: 'pending',
        createdAt: new Date().toISOString(),
        slug: savedResult.slug,
        credits: 100,
        validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      };

      setActiveSite(newRecord);
      setSubmitted(true);
      setSaveSuccessMessage('Submitted for approval');

      // POST to SHEET_URL
      const SHEET_URL = 'https://script.google.com/macros/s/AKfycbwtRXKvVXvqWNtkA3mcpFyv07RQJQS6BZtwQjb2KkgaDcyBcth28t8aCpjI1JZ5TtKJpw/exec';
      try {
        await fetch(SHEET_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            business: formData.businessName,
            category: formData.businessCategory,
            source: 'Builder form'
          })
        });
      } catch (sheetErr) {
        console.error('Sheet posting error:', sheetErr);
      }

      const dualResult = await triggerDualWhatsAppAutomation(
        {
          source: 'Instant Website Builder',
          clientName: formData.name,
          clientPhone: formData.phone,
          clientWhatsapp: formData.phone,
          companyOrCategory: `${formData.businessName} (${formData.businessCategory})`,
          location: formData.location,
          selectedItems: ['15-Minute Instant Website Submission'],
          inquiryType: 'Submitted for Approval',
          requirements: `New business listing submitted for ${formData.businessName} in ${formData.location}.`
        },
        true
      );
      setBuilderDualAutomation(dualResult);
    } catch (err: any) {
      setSaveSuccessMessage(`⚠️ ${err.message || 'Error saving website'}`);
    } finally {
      setIsSavingSite(false);
    }
  };

  if (loadingSlug) {
    return (
      <div className="py-20 bg-[#070B19] text-center text-slate-400 text-sm">
        Loading page...
      </div>
    );
  }

  if (slugClient) {
    const clientUrl = `https://jb-digital-marketing.ai.studio/?client=${slugClient.slug}`;
    return (
      <div className="py-10 bg-[#070B19] text-left min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 animate-in fade-in duration-300">
          <div className="flex items-center justify-between bg-[#0A1128] p-4 rounded-2xl border border-slate-800">
            <button
              type="button"
              onClick={() => { window.location.href = window.location.pathname; }}
              className="text-xs text-amber-400 hover:text-white font-bold flex items-center gap-1 cursor-pointer"
            >
              ← Back to JB Digital Marketing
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
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-10 animate-in fade-in duration-300">
      
      {/* Short Heading & 3 Simple Steps */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <Rocket className="w-4 h-4 text-amber-400 animate-bounce" />
          <span>Instant Website Creator</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          List Your Business in 15 Minutes
        </h1>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
          Create a mobile-optimized business page with auto local SEO and WhatsApp booking.
        </p>

        {/* 3 Simple Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 max-w-3xl mx-auto text-left">
          <div className="p-4 rounded-2xl bg-[#0A1128] border border-slate-800 space-y-1">
            <span className="text-amber-400 font-mono font-bold text-xs">Step 1</span>
            <h3 className="text-white font-bold text-sm">Fill details</h3>
            <p className="text-slate-400 text-xs">Enter your business name, category, and services.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0A1128] border border-slate-800 space-y-1">
            <span className="text-amber-400 font-mono font-bold text-xs">Step 2</span>
            <h3 className="text-white font-bold text-sm">We review</h3>
            <p className="text-slate-400 text-xs">Our admin verifies your listing for quality assurance.</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#0A1128] border border-slate-800 space-y-1">
            <span className="text-amber-400 font-mono font-bold text-xs">Step 3</span>
            <h3 className="text-white font-bold text-sm">Your page goes live</h3>
            <p className="text-slate-400 text-xs">Published in the public directory with share links.</p>
          </div>
        </div>
      </div>

      {submitted && activeSite ? (
        /* Success Screen */
        <div className="bg-[#0A1128] border-2 border-emerald-500/50 rounded-3xl p-8 sm:p-10 space-y-6 text-center shadow-2xl animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs uppercase font-mono tracking-wider text-emerald-400 font-bold px-3 py-1 rounded-full bg-emerald-500/10">
              Submitted for approval
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {activeSite.businessName}
            </h2>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              Your page has been successfully generated and submitted for admin review. Once approved, it will appear in the public Business Directory.
            </p>
          </div>

          {builderDualAutomation && (
            <div className="max-w-xl mx-auto text-left">
              <DualWhatsAppDispatchCard
                automation={builderDualAutomation}
                clientName={activeSite.name}
                compact={true}
              />
            </div>
          )}

          {/* Preview Card Summary */}
          <div className="bg-[#070B19] border border-slate-800 rounded-2xl p-6 text-left space-y-3 max-w-xl mx-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-xs font-bold text-amber-400 uppercase">{activeSite.businessCategory}</span>
              <span className="text-xs font-mono text-slate-400">📍 {activeSite.location}</span>
            </div>
            <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
              {activeSite.aboutBusiness}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://jb-digital-marketing.ai.studio/?client=${activeSite.slug}`}
                className="px-4 py-2 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>View Full Page Preview</span>
              </a>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setActiveSite(null);
              }}
              className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              Create Another Website
            </button>
            <button
              type="button"
              onClick={() => onNavigate('directory')}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 hover:brightness-105 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/25 flex items-center gap-2 cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>Open Business Directory</span>
            </button>
          </div>
        </div>
      ) : (
        /* Form with One "Generate & Save Website" Button */
        <form onSubmit={handleGenerateAndSave} className="bg-[#0A1128] border border-slate-800 rounded-3xl p-8 sm:p-10 space-y-8 shadow-2xl text-left">
          
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-amber-400" />
              Business & Contact Details
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Enter your business information to generate your instant professional web page.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Full Name <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Gurvinder Singh"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Contact Phone / WhatsApp <span className="text-amber-400">*</span>
              </label>
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 8287876038"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Business / Brand Name <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                placeholder="e.g. Apex Digital Solutions"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                Business Category / Industry <span className="text-amber-400">*</span>
              </label>
              <input
                type="text"
                required
                value={formData.businessCategory}
                onChange={(e) => setFormData({ ...formData, businessCategory: e.target.value })}
                placeholder="e.g. Digital Marketing & Web Agency"
                className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Business Location / City
            </label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="Sector 67, Gurugram, Haryana"
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-300">
                About Business / Services Description ({wordCount} words)
              </label>
            </div>
            <textarea
              rows={5}
              value={formData.aboutBusiness}
              onChange={(e) => setFormData({ ...formData, aboutBusiness: e.target.value })}
              placeholder="Describe your business, services, and offerings..."
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-400 leading-relaxed"
            ></textarea>
          </div>

          {/* Pricing & Services Packages */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Packages & Pricing (Shown on your page)
            </label>
            <textarea
              rows={3}
              value={formData.pricing}
              onChange={(e) => setFormData({ ...formData, pricing: e.target.value })}
              placeholder="• Standard Package: Inquire Now&#10;• Custom Consultation: Get Quote"
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm font-mono focus:outline-none focus:border-amber-400 leading-relaxed"
            ></textarea>
          </div>

          {/* Explicit Starting Price Field */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Explicit Starting Price in ₹ (Optional, e.g. 2500)
            </label>
            <input
              type="text"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="e.g. 2500 (leave blank to hide 'From ₹X' tag on directory)"
              className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-white text-sm font-mono focus:outline-none focus:border-amber-400"
            />
          </div>

          {/* Top-rated Checkbox */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800">
            <input
              type="checkbox"
              id="realReviews"
              checked={hasRealReviewsAwards}
              onChange={(e) => setHasRealReviewsAwards(e.target.checked)}
              className="w-4 h-4 rounded text-amber-500 focus:ring-amber-400 bg-slate-950 border-slate-700 cursor-pointer"
            />
            <label htmlFor="realReviews" className="text-xs text-slate-300 cursor-pointer font-medium">
              I have real reviews/awards, add 'Top-rated'
            </label>
          </div>

          {/* Photo Gallery & Logo Upload */}
          <div className="space-y-4 pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-white">Logo & Photo Gallery Upload</h3>
                <p className="text-xs text-slate-400">Upload business logo and photos from your device.</p>
              </div>
              <label 
                htmlFor={fileInputId}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 font-bold text-xs flex items-center gap-2 cursor-pointer transition-colors"
              >
                <Upload className="w-4 h-4 text-amber-400" />
                <span>Upload Photos</span>
              </label>
              <input
                id={fileInputId}
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>

            {uploadedImages.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {uploadedImages.map((img) => (
                  <div key={img.id} className="relative group rounded-2xl bg-slate-900 border border-slate-800 p-2 space-y-2">
                    <div className="h-28 rounded-xl overflow-hidden bg-slate-950 relative">
                      <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                      {img.isLogo && (
                        <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 text-[9px] font-black uppercase">
                          Logo
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="text-slate-400 truncate max-w-[80px]">{img.name}</span>
                      <div className="flex items-center gap-1">
                        {!img.isLogo && (
                          <button
                            type="button"
                            onClick={() => handleSetAsLogo(img.id)}
                            className="text-amber-400 hover:underline font-bold"
                          >
                            Set Logo
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleRemoveImage(img.id)}
                          className="text-rose-400 hover:text-rose-300 p-1"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {saveSuccessMessage && (
            <div className="p-4 rounded-xl bg-blue-500/15 border border-blue-500/30 text-blue-300 text-xs">
              {saveSuccessMessage}
            </div>
          )}

          {/* One Generate & Save Website Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSavingSite}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 hover:brightness-105 active:scale-[0.99] text-slate-950 font-black text-base shadow-xl shadow-amber-500/25 transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
            >
              {isSavingSite ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Generating & Saving Website...</span>
                </>
              ) : (
                <>
                  <Rocket className="w-5 h-5 text-slate-950" />
                  <span>Generate & Save Website</span>
                </>
              )}
            </button>
          </div>

        </form>
      )}

    </div>
  );
};
