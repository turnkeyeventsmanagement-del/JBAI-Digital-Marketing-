import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  MapPin, 
  Search, 
  Sparkles, 
  X, 
  Maximize2, 
  Minimize2, 
  Trash2, 
  Copy, 
  Check, 
  ExternalLink, 
  RefreshCw, 
  Phone, 
  MessageCircle,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  Globe2,
  UserCheck,
  HelpCircle,
  Share2,
  CheckCircle2,
  Building,
  Award
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/servicesData';
import { WEBSITE_KNOWLEDGE_BASE } from '../data/websiteKnowledgeBase';
import { SiteLogo } from './SiteLogo';
import {
  DualWhatsAppAutomationResult,
  triggerDualWhatsAppAutomation
} from '../utils/whatsappAutomation';
import { DualWhatsAppDispatchCard } from './DualWhatsAppDispatchCard';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  groundingMetadata?: {
    webSearchQueries?: string[];
    searchChunks?: Array<{ web?: { uri?: string; title?: string } }>;
    groundingChunks?: Array<{ web?: { uri?: string; title?: string }; maps?: { uri?: string; title?: string; placeId?: string } }>;
  };
  modelUsed?: string;
  escalationSummary?: string;
  isEscalated?: boolean;
  dualAutomation?: DualWhatsAppAutomationResult;
  leadClientName?: string;
}

interface GeminiChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenInquiry?: (service?: string) => void;
}

export const GeminiChatbot: React.FC<GeminiChatbotProps> = ({ 
  isOpen, 
  onClose,
  onOpenInquiry 
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: `नमस्ते! Welcome! I am your **24/7 Human-Like AI Assistant** for **JB Digital Marketing & Jhankar Beat Dance Company (Sector 67, Gurugram)**.

I have scanned all **5 pages, services, creative products, costume categories, and academy admissions** to assist you 24/7:
• 🚀 **Services & 15-Min Website Builder** (Local SEO, Smart QR Hub & Netlify CRM)
• 🎨 **Products & Costume Categories** (Canva Pro Flyers, 4K GenAI & Wedding/Stage Costumes)
• 💃 **Dance Academy Admissions** (Kids/Adults Batches, Bollywood, Hip-Hop & Wedding Sangeet)
• 📲 **Instant Dual WhatsApp Lead Capture** (Share your details anytime to receive a 'Thank You' confirmation on your WhatsApp & connect with **Gurvinder Singh Barmi** at **+91 8287876038**)`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modelUsed: 'gemini-3.8-flash'
    }
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<'gemini-3.8-flash' | 'gemini-3.1-flash-lite' | 'gemini-4-argon'>('gemini-3.8-flash');
  const [enableSearch, setEnableSearch] = useState(true);
  const [enableMaps, setEnableMaps] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Lead Escalation Modal State
  const [showEscalationModal, setShowEscalationModal] = useState(false);
  const [escalationForm, setEscalationForm] = useState({
    name: '',
    phone: '',
    category: 'Digital Marketing & Local SEO Services',
    requirement: ''
  });
  const [escalationStatus, setEscalationStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const starterPrompts = [
    { 
      label: '⚡ 15-Min Website Builder', 
      query: 'हमारी वेबसाइट का 15-Minute Instant Website Builder कैसे काम करता है? इसके 1000-words About Us और 100 फ्री क्रेडिट्स के बारे में बताएं।' 
    },
    { 
      label: '💃 Dance Admissions & Batches', 
      query: 'Jhankar Beat Dance Company (Sector 67, Gurugram) में बच्चों और बड़ों के डांस बैच, वेडिंग कोरियोग्राफी और एडमिशन प्रक्रिया बताएं।' 
    },
    { 
      label: '👗 Costumes & Creative Products', 
      query: 'वेबसाइट पर उपलब्ध Bollywood/Wedding Sangeet Costumes, Canva Pro Flyers और GenAI प्रोडक्ट्स का कोटेशन कैसे मिलेगा?' 
    },
    { 
      label: '📈 Local SEO Google 3-Pack', 
      query: 'लोकल बिज़नेस के लिए Sector 67, Gurugram Google 3-Pack रैंकिंग और Schema Markup कैसे काम करता है?' 
    },
    { 
      label: '📲 Share Lead for Quote', 
      query: 'मुझे फाउंडर गुरविंदर सिंह बर्मी जी से कोटेशन और अपने व्हाट्सएप पर कन्फर्मेशन चाहिए।' 
    }
  ];

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [messages, isOpen]);

  // Check if a text has human escalation signals
  const detectEscalationNeed = (query: string, reply: string): boolean => {
    const q = query.toLowerCase();
    const r = reply.toLowerCase();
    const escalationKeywords = [
      'quote', 'inquire', 'admission', 'batch', 'costume', 'hire', 
      'deal', 'talk to founder', 'gurvinder', 'call me', 'phone number', 'contact', 
      'custom requirement', 'enterprise', 'urgent', 'बात करनी है', 'एडमिशन', 'कॉल', 'कोटेशन'
    ];
    return escalationKeywords.some(kw => q.includes(kw) || r.includes('[escalate_to_founder'));
  };

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || isLoading) return;

    const userMsgId = `msg-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      role: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Build conversation history excluding the welcome message
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({
          role: m.role,
          text: m.text
        }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: text,
          history: historyPayload,
          model: selectedModel,
          enableSearch,
          enableMaps
        })
      });

      const data = await res.json();

      let replyText = data.reply || 'I received your request. How else may I assist with your business growth?';
      let escalationDetected = detectEscalationNeed(text, replyText);
      let cleanReply = replyText;

      // Extract explicit escalation tag if generated by AI
      let customEscalationSummary = text;
      const tagMatch = replyText.match(/\[ESCALATE_TO_FOUNDER:\s*(.*?)\]/i);
      if (tagMatch) {
        escalationDetected = true;
        customEscalationSummary = tagMatch[1].trim();
        cleanReply = replyText.replace(/\[ESCALATE_TO_FOUNDER:\s*.*?\]/i, '').trim();
      }

      const botMessage: ChatMessage = {
        id: `reply-${Date.now()}`,
        role: 'model',
        text: cleanReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        groundingMetadata: data.groundingMetadata,
        modelUsed: data.modelUsed || selectedModel,
        isEscalated: escalationDetected,
        escalationSummary: customEscalationSummary
      };

      setMessages((prev) => [...prev, botMessage]);

    } catch (err: any) {
      console.error('Chat error:', err);
      const errorMessage: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        text: `⚠️ **Unable to complete query**: ${err.message || 'Please check server connection'}.
        
You can connect directly with Founder **Gurvinder Singh Barmi** via Call or WhatsApp at **${BUSINESS_INFO.phone}** for immediate assistance in Sector 67, Gurugram.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isEscalated: true,
        escalationSummary: text
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'model',
        text: `Conversation cleared. I am ready to advise on your digital marketing, local SEO, or 15-minute website creation. What would you like to explore?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: selectedModel
      }
    ]);
  };

  // Direct WhatsApp Forwarding Helper
  const createWhatsAppForwardUrl = (summary?: string) => {
    const querySummary = summary || 'I want to discuss digital marketing and custom website solutions with Founder Gurvinder Singh Barmi.';
    const formatted = 
      `*Priority Inquiry via JB AI Growth Advisor*\n` +
      `📌 *Topic / Requirement:* ${querySummary}\n` +
      `📍 *Location:* Sector 67, Gurugram / Pan India\n` +
      `⏱️ *Time:* ${new Date().toLocaleTimeString('en-IN')}\n\n` +
      `_Hello Gurvinder Ji, please advise on the next steps for my business._`;
    return `https://wa.me/${BUSINESS_INFO.whatsappRaw}?text=${encodeURIComponent(formatted)}`;
  };

  // Handle Quick In-Chat Lead & Admission Submission with Dual WhatsApp Automation
  const handleEscalateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!escalationForm.phone && !escalationForm.name) return;

    setEscalationStatus('submitting');
    try {
      const dualResult = await triggerDualWhatsAppAutomation(
        {
          source: '24/7 AI Chatbot Assistant',
          clientName: escalationForm.name,
          clientPhone: escalationForm.phone,
          clientWhatsapp: escalationForm.phone,
          companyOrCategory: escalationForm.category,
          location: 'Sector 67, Gurugram / Pan India',
          selectedItems: [escalationForm.category],
          inquiryType: 'Inquire Now / Get Quote',
          requirements:
            escalationForm.requirement ||
            `24/7 AI Chatbot Inquiry regarding ${escalationForm.category}`
        },
        true
      );

      setEscalationStatus('submitted');

      // Append confirmation with embedded DualWhatsAppDispatchCard in chat
      setMessages((prev) => [
        ...prev,
        {
          id: `esc-confirm-${Date.now()}`,
          role: 'model',
          text: `✅ **Dual WhatsApp Automation Triggered for ${escalationForm.name || 'Valued Client'}!**
          
Your inquiry regarding **${escalationForm.category}** has been logged (Ref: **${dualResult.referenceId}**):
1. **Message 1 (To Business Owner):** Formatted with your name, contact (**${escalationForm.phone}**), and requirements for **Gurvinder Singh Barmi (+91 8287876038)**.
2. **Message 2 ('Thank You' to Client):** Formatted for your WhatsApp (**${dualResult.clientPhoneNormalized}**).`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          dualAutomation: dualResult,
          leadClientName: escalationForm.name || 'Valued Client'
        }
      ]);

      setShowEscalationModal(false);
      setEscalationStatus('idle');
      setEscalationForm({
        name: '',
        phone: '',
        category: 'Digital Marketing & Local SEO Services',
        requirement: ''
      });
    } catch (err) {
      console.error('Lead escalation error:', err);
      setShowEscalationModal(false);
      setEscalationStatus('idle');
    }
  };

  if (!isOpen) return null;

  return (
    <div className={`fixed z-50 transition-all duration-300 flex flex-col shadow-2xl ${
      isExpanded 
        ? 'inset-3 sm:inset-8 bg-[#070B19]/95 backdrop-blur-xl border border-amber-500/40 rounded-3xl' 
        : 'bottom-4 right-4 sm:bottom-6 sm:right-6 w-[95vw] sm:w-[480px] h-[670px] max-h-[88vh] bg-[#0A1024]/95 backdrop-blur-xl border-2 border-amber-500/50 rounded-3xl glow-gold'
    }`}>
      
      {/* Header with SiteLogo */}
      <div className="p-3.5 sm:px-5 py-3 bg-gradient-to-r from-[#0C1536] via-[#101D48] to-[#16173B] border-b border-slate-800 rounded-t-[22px] flex items-center justify-between gap-3 text-left">
        <div className="flex items-center gap-3">
          <div className="relative">
            <SiteLogo className="w-11 h-11" />
            <div className="w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0A1024] absolute -bottom-0.5 -right-0.5 shadow-sm animate-pulse" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-sm sm:text-base text-white tracking-tight">
                JB AI Growth Advisor
              </h3>
              <span className="text-[9px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono">
                HUMAN-LIKE
              </span>
            </div>
            <p className="text-[11px] text-slate-300 flex items-center gap-1.5">
              <span className="text-amber-400 font-medium">Full Website Scanned</span>
              <span>•</span>
              <span className="text-emerald-400 font-medium">Search & Maps Grounded</span>
            </p>
          </div>
        </div>

        {/* Window Controls */}
        <div className="flex items-center gap-1 text-slate-400">
          <button
            type="button"
            onClick={() => setShowEscalationModal(true)}
            className="px-2 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-[11px] font-bold flex items-center gap-1 transition-all"
            title="Handover query to Gurvinder Singh Barmi"
          >
            <UserCheck className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Handover</span>
          </button>

          <button
            type="button"
            onClick={handleClearChat}
            className="p-1.5 rounded-lg hover:text-white hover:bg-slate-800/80 transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 rounded-lg hover:text-white hover:bg-slate-800/80 transition-colors hidden sm:block"
            title={isExpanded ? 'Restore window size' : 'Expand full screen'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:text-white hover:bg-slate-800/80 transition-colors"
            title="Close Assistant"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Model & Grounding Controls Toolbar */}
      <div className="px-3.5 py-1.5 bg-[#070B19] border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-2 text-[11px]">
        {/* Model Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-slate-400 font-medium">Model:</span>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value as any)}
            className="bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-amber-300 font-mono text-[11px] focus:outline-none focus:border-amber-400"
          >
            <option value="gemini-3.8-flash">gemini-3.8-flash (General + Grounding)</option>
            <option value="gemini-3.1-flash-lite">gemini-3.1-flash-lite (Fast Tasks)</option>
            <option value="gemini-4-argon">gemini-4-argon (Complex Reasoning)</option>
          </select>
        </div>

        {/* Grounding Toggles */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setEnableSearch(!enableSearch)}
            className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold flex items-center gap-1 transition-all ${
              enableSearch 
                ? 'bg-blue-500/15 border-blue-500/40 text-blue-300' 
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
            title="Google Search Grounding for live trends"
          >
            <Search className="w-2.5 h-2.5" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setEnableMaps(!enableMaps)}
            className={`px-2 py-0.5 rounded-md border text-[10px] font-semibold flex items-center gap-1 transition-all ${
              enableMaps 
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300' 
                : 'bg-slate-900 border-slate-800 text-slate-500'
            }`}
            title="Google Maps Grounding for Sector 67 Gurugram location"
          >
            <MapPin className="w-2.5 h-2.5" />
            <span>Maps</span>
          </button>
        </div>
      </div>

      {/* Messages Scrollable Thread */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-left">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1.5`}
            >
              <div className="flex items-center gap-2 px-1 text-[10px] text-slate-400">
                {!isUser && (
                  <div className="w-4 h-4 rounded-full overflow-hidden flex-shrink-0">
                    <SiteLogo className="w-4 h-4" />
                  </div>
                )}
                <span className="font-semibold text-slate-300">
                  {isUser ? 'You' : 'JB AI Advisor (Gurugram)'}
                </span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Message Bubble */}
              <div
                className={`group relative max-w-[92%] sm:max-w-[85%] rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm leading-relaxed shadow-md transition-all ${
                  isUser
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-medium rounded-tr-sm'
                    : 'bg-[#0E1738] border border-slate-800 text-slate-100 rounded-tl-sm space-y-3'
                }`}
              >
                <div className="whitespace-pre-line break-words">
                  {msg.text}
                </div>

                {/* Grounding Citations (Google Search / Google Maps) */}
                {!isUser && msg.groundingMetadata && (
                  <div className="pt-2 border-t border-slate-800/80 space-y-1.5 text-[11px]">
                    {msg.groundingMetadata.webSearchQueries && msg.groundingMetadata.webSearchQueries.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1 text-blue-300">
                        <span className="flex items-center gap-1 font-bold text-[10px] text-blue-400">
                          <Search className="w-3 h-3" /> Grounded Search:
                        </span>
                        {msg.groundingMetadata.webSearchQueries.map((q, idx) => (
                          <span key={idx} className="bg-blue-500/10 px-1.5 py-0.5 rounded text-[10px] border border-blue-500/20 font-mono">
                            "{q}"
                          </span>
                        ))}
                      </div>
                    )}

                    {msg.groundingMetadata.searchChunks && msg.groundingMetadata.searchChunks.length > 0 && (
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                          <Globe2 className="w-3 h-3 text-emerald-400" />
                          Verified Grounding Sources:
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {msg.groundingMetadata.searchChunks.slice(0, 3).map((chunk, i) => (
                            chunk.web?.uri ? (
                              <a
                                key={i}
                                href={chunk.web.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] text-emerald-300 bg-emerald-500/10 hover:bg-emerald-500/20 px-2 py-0.5 rounded border border-emerald-500/30 truncate max-w-[200px]"
                              >
                                <span>{chunk.web.title || 'Web Reference'}</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            ) : null
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Embedded Dual WhatsApp Dispatch Card inside Chat Stream */}
                {!isUser && msg.dualAutomation && (
                  <div className="mt-3">
                    <DualWhatsAppDispatchCard
                      automation={msg.dualAutomation}
                      clientName={msg.leadClientName || 'Valued Client'}
                      compact={true}
                    />
                  </div>
                )}

                {/* Interactive Lead Handover Card (Rule 3: Escalation to Gurvinder Singh Barmi) */}
                {!isUser && msg.isEscalated && !msg.dualAutomation && (
                  <div className="mt-2.5 p-3 rounded-xl bg-gradient-to-br from-[#121E47] to-[#0A1024] border border-amber-500/40 text-slate-200 space-y-2.5 shadow-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="relative flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                        </span>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                          24/7 Lead Capture & Dual WhatsApp Handover
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 font-mono">
                        Sector 67, Gurugram
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-300 leading-snug">
                      Share your contact details to trigger <strong>2 pre-formatted WhatsApp messages</strong>: (1) Your lead &amp; requirement to <strong>Gurvinder Singh Barmi</strong>, and (2) A <strong>&apos;Thank You&apos; confirmation</strong> to your WhatsApp!
                    </p>

                    {/* Handover Action Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEscalationForm((prev) => ({
                            ...prev,
                            requirement: msg.escalationSummary || ''
                          }));
                          setShowEscalationModal(true);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all active:scale-95 cursor-pointer"
                      >
                        <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
                        <span>Share Details &amp; Trigger WhatsApp</span>
                      </button>

                      {/* Direct Phone Call */}
                      <a
                        href={`tel:${BUSINESS_INFO.phoneRaw}`}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-900 border border-amber-500/50 hover:bg-slate-800 text-amber-300 font-bold text-xs shadow-md transition-all active:scale-95"
                      >
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        <span>Call: {BUSINESS_INFO.phone}</span>
                      </a>
                    </div>
                  </div>
                )}

                {/* Copy Button */}
                <button
                  type="button"
                  onClick={() => handleCopyMessage(msg.id, msg.text)}
                  className={`absolute bottom-2 right-2 p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity ${
                    isUser ? 'bg-black/20 text-slate-900' : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                  title="Copy text"
                >
                  {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>
          );
        })}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#0E1738] border border-slate-800 text-xs text-slate-300 w-fit">
            <RefreshCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />
            <span>Scanning website data & consulting Gemini...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Website Knowledge Starter Prompts */}
      {messages.length <= 2 && (
        <div className="px-3 py-2 bg-[#070B19]/90 border-t border-slate-800/80 overflow-x-auto">
          <div className="flex gap-1.5 text-left w-max">
            {starterPrompts.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendMessage(p.query)}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-amber-300 text-[11px] font-medium transition-colors cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form Bar */}
      <div className="p-3 sm:p-4 bg-[#0A1024] border-t border-slate-800 rounded-b-[22px]">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask 24/7 about services, products, costumes, or dance admissions..."
            className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-700 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-colors"
          />

          <button
            type="button"
            onClick={() => handleSendMessage()}
            disabled={!inputMessage.trim() || isLoading}
            className="p-3 rounded-xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black disabled:opacity-50 hover:brightness-105 active:scale-95 transition-all shadow-md shadow-amber-500/20 cursor-pointer"
            title="Send Message"
          >
            <Send className="w-4 h-4 fill-slate-950" />
          </button>
        </div>

        {/* Bottom Fast Escalation Shortcut */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2 px-1">
          <span className="flex items-center gap-1 text-[10px] text-slate-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            24/7 Lead &amp; Admission Collector: <strong className="text-slate-200">+91 8287876038</strong>
          </span>

          <button
            type="button"
            onClick={() => setShowEscalationModal(true)}
            className="text-[10px] font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
          >
            <span>Share Details for Instant WhatsApp Quote</span>
            <ArrowRight className="w-2.5 h-2.5" />
          </button>
        </div>
      </div>

      {/* Lead & Admission Collector Modal (In-Chat Popup with Dual WhatsApp Automation) */}
      {showEscalationModal && (
        <div className="absolute inset-0 z-50 bg-[#070B19]/95 backdrop-blur-md rounded-3xl p-5 flex flex-col justify-center animate-fadeIn text-left">
          <div className="bg-[#0C1536] border border-amber-500/40 rounded-2xl p-5 shadow-2xl relative space-y-3.5">
            <button
              onClick={() => setShowEscalationModal(false)}
              className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <UserCheck className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h4 className="font-extrabold text-white text-sm sm:text-base">
                  24/7 Lead, Quote &amp; Admission Collector
                </h4>
                <p className="text-[11px] text-amber-300">
                  Triggers Owner Alert + Client &apos;Thank You&apos; WhatsApp Confirmation
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              अपनी डिटेल्स दर्ज करें। सिस्टम तुरंत 2 व्हाट्सएप मैसेज तैयार करेगा: (1) <strong>गुरविंदर सिंह बर्मी जी</strong> के लिए आपकी लीड, और (2) आपके व्हाट्सएप नंबर के लिए <strong>&apos;Thank You&apos; Confirmation</strong>।
            </p>

            <form onSubmit={handleEscalateSubmit} className="space-y-2.5">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Your Full Name / Student / Business Name *
                </label>
                <input
                  type="text"
                  required
                  value={escalationForm.name}
                  onChange={(e) => setEscalationForm({ ...escalationForm, name: e.target.value })}
                  placeholder="e.g. Rahul Sharma"
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Your WhatsApp Number (For &apos;Thank You&apos; Confirmation) *
                </label>
                <input
                  type="tel"
                  required
                  value={escalationForm.phone}
                  onChange={(e) => setEscalationForm({ ...escalationForm, phone: e.target.value })}
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Select Category (Services / Products / Costumes / Admissions)
                </label>
                <select
                  value={escalationForm.category}
                  onChange={(e) => setEscalationForm({ ...escalationForm, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400"
                >
                  <option value="Digital Marketing & Local SEO Services">Digital Marketing &amp; Local SEO Services</option>
                  <option value="15-Minute Instant Website Builder">15-Minute Instant Website Builder</option>
                  <option value="Canva Pro Flyers, GenAI & Event Costumes">Canva Pro Flyers, GenAI &amp; Event Costumes</option>
                  <option value="Jhankar Beat Dance Academy Admission">Jhankar Beat Dance Academy Admission</option>
                  <option value="Wedding Sangeet Choreography">Wedding Sangeet Choreography</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  Specific Requirement / Batch / Notes
                </label>
                <textarea
                  rows={2}
                  value={escalationForm.requirement}
                  onChange={(e) => setEscalationForm({ ...escalationForm, requirement: e.target.value })}
                  placeholder="e.g., Need quotation for 15-minute website, Wedding Sangeet costumes, or Kids dance batch..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="submit"
                  disabled={escalationStatus === 'submitting'}
                  className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-slate-950" />
                  <span>
                    {escalationStatus === 'submitting'
                      ? 'Triggering Dual WhatsApp...'
                      : 'Trigger Dual WhatsApp Messages'}
                  </span>
                </button>

                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="px-3 py-2.5 rounded-xl bg-slate-900 border border-amber-500/50 text-amber-300 hover:bg-slate-800 font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-400" />
                  <span>Call Direct</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
