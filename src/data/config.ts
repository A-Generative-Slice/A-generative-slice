export const companyContacts = {
    name: 'A Generative Slice',
    founder: 'Mohammed Hussain',
    founderRole: 'Founder & AI Systems Director',
    msmeUdyam: 'UDYAM-TN-02-0471493',
    emails: {
        zoho: 'smdhussain@agenerativeslice.com',
        primary: 'smdhussain@agenerativeslice.com'
    },
    phones: {
        primary: '+91 78128 91494',
        telHref: 'tel:+917812891494'
    },
    whatsappUrl: 'https://wa.me/917812891494',
    whatsappAuditUrl:
        'https://wa.me/917812891494?text=' +
        encodeURIComponent(
            "Hi A Generative Slice! I'd like to book a free Business AI Audit to see how your dedicated AI Wing can help our company."
        ),
    googlePlaceId: 'ChIJe2hSqp1nUjoRsJ4PWE7ZEBs',
    mapsUrl: 'https://www.google.com/maps/place/?q=place_id:ChIJe2hSqp1nUjoRsJ4PWE7ZEBs',
    googleReviewUrl: 'https://g.page/r/CbCeD1hO2RAbECE/review',
    address: {
        line1: 'No: 144, Valluvar Kottam High Rd',
        area: 'Nungambakkam, Chennai',
        stateZip: 'Tamil Nadu 600034',
        full: 'No: 144, Valluvar Kottam High Rd, Nungambakkam, Chennai, Tamil Nadu 600034, India',
        hours: 'Monday to Friday, 9:00 AM to 7:00 PM IST'
    },
    socials: {
        instagram: 'https://www.instagram.com/a_generative_slice/',
        linkedin: 'https://www.linkedin.com/company/107795425',
        github: 'https://github.com/A-Generative-Slice',
        x: 'https://x.com/smdhussain06'
    }
};

export const buildWhatsAppFallbackUrl = (summary: string) =>
    `${companyContacts.whatsappUrl}?text=${encodeURIComponent(summary)}`;

const appsScriptUrl = (import.meta.env.VITE_APPS_SCRIPT_URL || '').trim();

export const formConfig = {
    /**
     * Active lead submission provider.
     * Automatically uses 'google_apps_script' when VITE_APPS_SCRIPT_URL is configured
     * (free Zoho Mail forwarding + PDF attachments + Google Sheet/Drive backup).
     * Options: 'google_apps_script' | 'web3forms' | 'supabase' | 'zoho_crm' | 'formspree' | 'emailjs'
     */
    provider: (appsScriptUrl ? 'google_apps_script' : 'web3forms') as
        | 'google_apps_script'
        | 'supabase'
        | 'zoho_crm'
        | 'formspree'
        | 'web3forms'
        | 'emailjs',

    businessEmail: companyContacts.emails.primary,
    founderEmail: companyContacts.emails.primary,
    mediaEmail: companyContacts.emails.primary,

    appsScriptUrl,
    formspreeId: import.meta.env.VITE_FORMSPREE_ID || 'xdkogvnp',
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || '562ef4ca-1ebd-4356-9173-fce4e646cc42',

    emailjs: {
        serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
        templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
        publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''
    }
};
