/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar, PageRoute } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CreativePage } from './pages/CreativePage';
import { ListYourBusinessPage } from './pages/ListYourBusinessPage';
import { PlansAndPackagesPage } from './pages/PlansAndPackagesPage';
import { BusinessDirectoryPage } from './pages/BusinessDirectoryPage';
import { ContactPage } from './pages/ContactPage';
import { Footer } from './components/Footer';
import { FloatingContactBar } from './components/FloatingContactBar';
import { LeadInquiryForm } from './components/LeadInquiryForm';
import { GeminiChatbot } from './components/GeminiChatbot';
import { AdminDashboardModal } from './components/WebsiteBuilder/AdminDashboardModal';
import { usePageSEO } from './hooks/usePageSEO';
import { resolvePageRouteFromUrl } from './data/seoAutomationEngine';
import { Bot, Sparkles, Shield } from 'lucide-react';

export default function App() {
  // Parse initial route from window hash or pathname across all pages
  const getInitialRoute = (): PageRoute => {
    const hash = window.location.hash.toLowerCase();
    if (hash && hash !== '#/' && hash !== '#') {
      return resolvePageRouteFromUrl(hash);
    }
    return resolvePageRouteFromUrl(window.location.pathname);
  };

  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialRoute);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalPrefillService, setModalPrefillService] = useState<string | undefined>(undefined);
  const [chatOpen, setChatOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  // Automatically inject Gurugram geo-tagging, LocalBusiness schema markup, meta titles, and descriptions across all pages
  usePageSEO(currentPage);

  // Sync route on hashchange and popstate (browser back/forward buttons)
  useEffect(() => {
    const handleRouteSync = () => {
      const route = getInitialRoute();
      setCurrentPage(route);
    };

    window.addEventListener('hashchange', handleRouteSync);
    window.addEventListener('popstate', handleRouteSync);
    return () => {
      window.removeEventListener('hashchange', handleRouteSync);
      window.removeEventListener('popstate', handleRouteSync);
    };
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#/' : `#/${page}`;
    window.location.hash = targetHash;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquiry = (servicePrefill?: string) => {
    setModalPrefillService(servicePrefill);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalPrefillService(undefined);
  };

  return (
    <div className="min-h-screen bg-[#070B19] text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-black">
      
      {/* Navigation Header */}
      <Navbar
        currentPage={currentPage}
        onNavigate={navigateTo}
        onOpenInquiry={handleOpenInquiry}
        onOpenChat={() => setChatOpen(true)}
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Main Page Router */}
      <main className="flex-1 pb-8">
        {currentPage === 'home' && (
          <HomePage
            onOpenInquiry={handleOpenInquiry}
            onNavigate={(p) => navigateTo(p as PageRoute)}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onOpenInquiry={handleOpenInquiry}
            onNavigate={(p) => navigateTo(p as PageRoute)}
          />
        )}

        {currentPage === 'creative' && (
          <CreativePage
            onOpenInquiry={handleOpenInquiry}
            onNavigate={(p) => navigateTo(p as PageRoute)}
          />
        )}

        {currentPage === 'builder' && (
          <ListYourBusinessPage
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'plans' && (
          <PlansAndPackagesPage
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'directory' && (
          <BusinessDirectoryPage
            onNavigate={navigateTo}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onOpenInquiry={handleOpenInquiry}
            onNavigate={(p) => navigateTo(p as PageRoute)}
          />
        )}
      </main>

      {/* Shared Footer with Admin Button */}
      <Footer 
        onNavigate={navigateTo} 
        onOpenAdmin={() => setAdminModalOpen(true)}
      />

      {/* Floating Gemini AI Launcher Button (Above bottom bar) */}
      <button
        onClick={() => setChatOpen(true)}
        className="fixed bottom-20 right-4 sm:right-6 z-40 group flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold shadow-xl shadow-amber-500/25 border border-amber-300 hover:scale-105 active:scale-95 transition-all duration-200"
        title="Open JB AI Growth Advisor (Google Search & Maps Grounded)"
        aria-label="Open JB AI Assistant"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-900 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-slate-950"></span>
        </span>
        <div className="flex items-center gap-1.5">
          <Bot className="w-5 h-5 text-slate-950" />
          <span className="text-xs uppercase tracking-wider font-extrabold hidden sm:inline">
            JB AI Advisor
          </span>
        </div>
        <span className="hidden md:inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/20 text-[10px] text-slate-900 font-semibold">
          <Sparkles className="w-2.5 h-2.5" />
          Search & Maps
        </span>
      </button>

      {/* Persistent Floating Quick Contact Bar on all Pages */}
      <FloatingContactBar 
        onOpenInquiry={() => handleOpenInquiry()} 
        onOpenChat={() => setChatOpen(true)}
      />

      {/* High-Converting Popup Inquiry Modal */}
      {modalOpen && (
        <LeadInquiryForm
          isModal={true}
          onClose={handleCloseModal}
          preselectedService={modalPrefillService}
        />
      )}

      {/* Gemini AI Chatbot Modal with Maps Grounding & Search Grounding */}
      <GeminiChatbot
        isOpen={chatOpen}
        onClose={() => setChatOpen(false)}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* Admin Dashboard Modal */}
      <AdminDashboardModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />

    </div>
  );
}
