import { BUSINESS_INFO } from '../data/servicesData';

export interface DualWhatsAppLeadPayload {
  referenceId?: string;
  source:
    | 'Lead Inquiry Form'
    | 'Creative & Costume Cart Checkout'
    | 'Instant Website Builder'
    | 'Plan / Credit Checkout'
    | '24/7 AI Chatbot Assistant';
  clientName: string;
  clientPhone: string;
  clientWhatsapp?: string;
  companyOrCategory?: string;
  location?: string;
  selectedItems?: string[];
  inquiryType?: string;
  requirements: string;
}

export interface DualWhatsAppAutomationResult {
  referenceId: string;
  timestamp: string;
  ownerPhone: string;
  clientPhoneNormalized: string;
  ownerMessageText: string;
  clientThankYouMessageText: string;
  ownerWhatsAppUrl: string;
  clientThankYouWhatsAppUrl: string;
}

/**
 * Normalizes an Indian or international phone number for wa.me links.
 */
export function normalizeWhatsAppNumber(rawPhone: string): string {
  const digits = (rawPhone || '').replace(/[^0-9]/g, '');
  if (!digits) return BUSINESS_INFO.whatsappRaw;
  if (digits.length === 10) {
    return `91${digits}`;
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return `91${digits.slice(1)}`;
  }
  return digits;
}

/**
 * Generates the two pre-formatted WhatsApp messages & wa.me URLs:
 * 1) Business Owner Lead Alert (sent to Gurvinder Singh Barmi: +91 8287876038)
 * 2) Client 'Thank You' Confirmation Message (sent to the Client's WhatsApp)
 */
export function buildDualWhatsAppMessages(
  payload: DualWhatsAppLeadPayload
): DualWhatsAppAutomationResult {
  const referenceId =
    payload.referenceId || `JB-${Math.floor(100000 + Math.random() * 900000)}`;
  const timestamp = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  });

  const targetClientWa = normalizeWhatsAppNumber(
    payload.clientWhatsapp || payload.clientPhone
  );
  const ownerWa = BUSINESS_INFO.whatsappRaw; // 918287876038

  const itemsList =
    payload.selectedItems && payload.selectedItems.length > 0
      ? payload.selectedItems.map((i) => `• ${i}`).join('\n')
      : '• Custom Consultation / General Inquiry';

  // MESSAGE 1: To Business Owner (Gurvinder Singh Barmi)
  const ownerMessageText =
    `*🚨 NEW PRIORITY LEAD — ${payload.source.toUpperCase()}*\n` +
    `--------------------------------------------\n` +
    `👤 *Client Name:* ${payload.clientName || 'Valued Visitor'}\n` +
    `📞 *Contact Phone:* ${payload.clientPhone}\n` +
    `💬 *Client WhatsApp:* +${targetClientWa}\n` +
    (payload.companyOrCategory
      ? `🏢 *Business / Category:* ${payload.companyOrCategory}\n`
      : '') +
    (payload.location ? `📍 *Location:* ${payload.location}\n` : '') +
    (payload.inquiryType ? `🏷️ *Quote / Inquiry Type:* ${payload.inquiryType}\n` : '') +
    `\n*📋 Selected Services / Products / Admissions:*\n${itemsList}\n\n` +
    `*📝 Client Requirements & Notes:*\n${payload.requirements || 'Please connect for a detailed quote & consultation.'}\n` +
    `--------------------------------------------\n` +
    `🆔 *Ref ID:* ${referenceId}\n` +
    `⏱️ *Submitted:* ${timestamp}`;

  // MESSAGE 2: Professional 'Thank You' Confirmation to Client's WhatsApp
  const clientThankYouMessageText =
    `*🙏 Thank You for Contacting JB Digital Marketing & JBDC!*\n` +
    `--------------------------------------------\n` +
    `Dear *${payload.clientName || 'Valued Client'}*,\n\n` +
    `Thank you for submitting your request via our *${payload.source}*. We have received your details and requirements successfully!\n\n` +
    `*📌 Your Request Summary:*\n` +
    `• *Reference ID:* ${referenceId}\n` +
    `• *Registered Contact:* ${payload.clientPhone}\n` +
    (payload.selectedItems && payload.selectedItems.length > 0
      ? `• *Selected Items:* ${payload.selectedItems.join(', ')}\n`
      : '') +
    `• *Requirement:* ${payload.requirements || 'Custom Strategy & Quotation'}\n` +
    `• *Status:* Priority Review (Response within 15 mins)\n\n` +
    `Our Founder *Gurvinder Singh Barmi* or a senior specialist from our *Sector 67, Gurugram HQ* will reach out to you shortly.\n\n` +
    `📞 *Direct Helpline:* +91 8287876038\n` +
    `📍 *Headquarters:* Sector 67, Gurugram, Haryana - 122102\n` +
    `--------------------------------------------\n` +
    `_Warm Regards,_\n` +
    `*Team JB Digital Marketing (JB AI Digital Market) & Jhankar Beat Dance Company*`;

  const ownerWhatsAppUrl = `https://wa.me/${ownerWa}?text=${encodeURIComponent(
    ownerMessageText
  )}`;
  const clientThankYouWhatsAppUrl = `https://wa.me/${targetClientWa}?text=${encodeURIComponent(
    clientThankYouMessageText
  )}`;

  return {
    referenceId,
    timestamp,
    ownerPhone: BUSINESS_INFO.phone,
    clientPhoneNormalized: `+${targetClientWa}`,
    ownerMessageText,
    clientThankYouMessageText,
    ownerWhatsAppUrl,
    clientThankYouWhatsAppUrl
  };
}

/**
 * Triggers the backend Dual-WhatsApp Automation endpoint and returns the formatted dual messages.
 * Also safely triggers an anchor navigation for the primary WhatsApp dispatch without window.open.
 */
export async function triggerDualWhatsAppAutomation(
  payload: DualWhatsAppLeadPayload,
  autoLaunchOwnerChat: boolean = true
): Promise<DualWhatsAppAutomationResult> {
  const localResult = buildDualWhatsAppMessages(payload);

  try {
    const response = await fetch('/api/whatsapp-lead-automation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        referenceId: localResult.referenceId
      })
    });
    if (response.ok) {
      const serverData = await response.json();
      if (serverData.automation) {
        if (autoLaunchOwnerChat) {
          launchWhatsAppLinkSafely(serverData.automation.ownerWhatsAppUrl);
        }
        return serverData.automation;
      }
    }
  } catch (err) {
    console.warn('Using client-side dual WhatsApp automation fallback:', err);
  }

  if (autoLaunchOwnerChat) {
    launchWhatsAppLinkSafely(localResult.ownerWhatsAppUrl);
  }

  return localResult;
}

/**
 * Opens a WhatsApp URL using a temporary DOM anchor element (avoids window.open constraint).
 */
export function launchWhatsAppLinkSafely(url: string) {
  try {
    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } catch {
    // Ignore if blocked by browser
  }
}
