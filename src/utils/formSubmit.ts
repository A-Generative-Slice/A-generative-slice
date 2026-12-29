import { formConfig } from '../data/config';
import { uploadAttachmentToSupabase, insertProjectInquiry, insertCareerApplication } from './supabaseClient';

export interface LeadFormData {
    fullName?: string;
    name?: string;
    email?: string;
    phone?: string;
    contact?: string;
    company?: string;
    category?: string;
    budget?: string;
    message?: string;
    projectIdea?: string;
    attachment?: File | null;
    formType?: string;
    submittedAt?: string;
    sourceUrl?: string;
    website?: string;
    landline?: string;
    linkedIn?: string;
    instagram?: string;
    [key: string]: unknown;
}

export interface SubmitOptions {
    subject?: string;
    formType?: string;
}

const MAX_APPS_SCRIPT_FILE_BYTES = 10 * 1024 * 1024;

const fileToBase64Payload = (field: string, file: File) =>
    new Promise<{ field: string; filename: string; mimeType: string; base64: string }>((resolve, reject) => {
        if (file.size > MAX_APPS_SCRIPT_FILE_BYTES) {
            reject(new Error(`"${file.name}" exceeds the 10 MB upload limit.`));
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            const result = typeof reader.result === 'string' ? reader.result : '';
            const base64 = result.includes(',') ? result.split(',')[1] : result;
            resolve({
                field,
                filename: file.name,
                mimeType: file.type || 'application/pdf',
                base64
            });
        };
        reader.onerror = () => reject(new Error(`Could not read "${file.name}".`));
        reader.readAsDataURL(file);
    });

export const submitForm = async (
    data: LeadFormData | FormData | Record<string, unknown>,
    options?: SubmitOptions
): Promise<{ success: boolean; error?: string }> => {
    const provider = formConfig.provider;

    try {
        // Master local backup for all form submissions
        try {
            if (typeof window !== 'undefined' && window.localStorage) {
                const existing = JSON.parse(localStorage.getItem('ags_master_leads') || '[]') as unknown[];
                existing.push({
                    data: data instanceof FormData ? 'multipart_form_data' : data,
                    formType: options?.formType || 'Lead Inquiry',
                    subject: options?.subject || 'Client Brief',
                    submittedAt: new Date().toISOString()
                });
                localStorage.setItem('ags_master_leads', JSON.stringify(existing));
            }
        } catch (e) {
            console.warn('Master local backup notice:', e);
        }

        let payload: FormData | Record<string, unknown>;
        const metadata = {
            formType: options?.formType || 'Lead Inquiry',
            subject: options?.subject || 'New Client Brief',
            submittedAt: new Date().toISOString(),
            sourceUrl: typeof window !== 'undefined' ? window.location.href : ''
        };

        if (data instanceof FormData) {
            payload = data;
            if (options?.subject && !payload.has('subject')) payload.append('subject', options.subject);
            if (options?.formType && !payload.has('formType')) payload.append('formType', options.formType);
            payload.append('submittedAt', metadata.submittedAt);
            payload.append('sourceUrl', metadata.sourceUrl);
        } else {
            const hasFile = data.attachment instanceof File;
            if (hasFile) {
                const fd = new FormData();
                Object.entries({ ...data, ...metadata }).forEach(([key, val]) => {
                    if (val instanceof File) {
                        fd.append(key, val, val.name);
                    } else if (val !== null && val !== undefined) {
                        fd.append(key, String(val));
                    }
                });
                payload = fd;
            } else {
                payload = { ...data, ...metadata };
            }
        }

        // 1. Supabase Provider
        if (provider === 'supabase') {
            let fields: Record<string, string> = {};
            let fileAttachment: File | null = null;

            if (data instanceof FormData) {
                data.forEach((val, key) => {
                    if (val instanceof File && val.size > 0) {
                        fileAttachment = val;
                    } else if (typeof val === 'string') {
                        fields[key] = val;
                    }
                });
            } else {
                fields = Object.fromEntries(
                    Object.entries(data)
                        .filter(([, v]) => typeof v === 'string')
                        .map(([k, v]) => [k, v as string])
                );
                if (data.attachment instanceof File) {
                    fileAttachment = data.attachment;
                }
            }

            let attachmentUrl: string | undefined;
            if (fileAttachment) {
                const uploadRes = await uploadAttachmentToSupabase(fileAttachment);
                if (uploadRes.success) {
                    attachmentUrl = uploadRes.url;
                }
            }

            if (options?.formType === 'Career Application') {
                return await insertCareerApplication({
                    name: fields.name || fields.fullName || 'Candidate',
                    email: fields.email || '',
                    phone: fields.phone || fields.contact,
                    role: fields.role || fields.position || fields.post,
                    portfolioUrl: fields.portfolioUrl || fields.portfolio || fields.linkedIn,
                    resumeUrl: attachmentUrl || fields.resumeUrl,
                    notes: fields.message || fields.notes || fields.coverNote
                });
            }

            const fullMessageNotes = [
                fields.message || fields.projectIdea || '',
                fields.website ? `Website: ${fields.website}` : '',
                fields.landline ? `Landline: ${fields.landline}` : '',
                fields.linkedIn ? `LinkedIn: ${fields.linkedIn}` : '',
                fields.instagram ? `Instagram: ${fields.instagram}` : ''
            ]
                .filter(Boolean)
                .join('\n');

            return await insertProjectInquiry({
                name: fields.name || fields.fullName || 'Prospective Client',
                email: fields.email || '',
                phone: fields.phone || fields.contact,
                company: fields.company,
                category: fields.category || options?.formType || 'Dedicated AI Wing',
                budget: fields.budget,
                message: fullMessageNotes,
                attachmentUrl
            });
        }

        // 2. Zoho CRM Provider
        if (provider === 'zoho_crm') {
            const zohoUrl = import.meta.env.VITE_ZOHO_CRM_WEBFORM_URL || 'https://crm.zoho.in/crm/WebToLeadForm';
            let formDataToSend = new FormData();

            if (payload instanceof FormData) {
                formDataToSend = payload;
            } else {
                Object.entries(payload).forEach(([k, v]) => formDataToSend.append(k, String(v)));
            }

            if (import.meta.env.VITE_ZOHO_CRM_XNQSJSIGN) {
                formDataToSend.append('xnQsjsdp', import.meta.env.VITE_ZOHO_CRM_XNQSJSIGN);
            }
            if (import.meta.env.VITE_ZOHO_CRM_XMIND) {
                formDataToSend.append('xmIwtLD', import.meta.env.VITE_ZOHO_CRM_XMIND);
            }

            await fetch(zohoUrl, {
                method: 'POST',
                body: formDataToSend,
                mode: 'no-cors'
            });
            return { success: true };
        }

        // 3. Formspree Provider
        if (provider === 'formspree') {
            const url = `https://formspree.io/f/${formConfig.formspreeId}`;
            let body: BodyInit;
            const headers: HeadersInit = { Accept: 'application/json' };

            if (payload instanceof FormData) {
                body = payload;
            } else {
                body = JSON.stringify(payload);
                headers['Content-Type'] = 'application/json';
            }

            const res = await fetch(url, { method: 'POST', body, headers });
            return {
                success: res.ok,
                error: res.ok ? undefined : 'Form delivery service returned an error.'
            };
        }

        // 4. Web3Forms Provider
        if (provider === 'web3forms') {
            const url = 'https://api.web3forms.com/submit';
            let body: BodyInit;
            const headers: HeadersInit = { Accept: 'application/json' };

            if (payload instanceof FormData) {
                payload.append('access_key', formConfig.web3formsAccessKey);
                if (!payload.has('from_name')) {
                    payload.append('from_name', 'A Generative Slice Inquiries');
                }
                body = payload;
            } else {
                body = JSON.stringify({
                    access_key: formConfig.web3formsAccessKey,
                    from_name: 'A Generative Slice Inquiries',
                    ...payload
                });
                headers['Content-Type'] = 'application/json';
            }

            const res = await fetch(url, { method: 'POST', body, headers });
            const json = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
            const ok = res.ok && json?.success !== false;

            return {
                success: ok,
                error: ok ? undefined : json?.message || 'Form delivery failed. Please message us on WhatsApp.'
            };
        }

        // 5. EmailJS Provider
        if (provider === 'emailjs') {
            const url = 'https://api.emailjs.com/api/v1.0/email/send';
            let templateParams: Record<string, unknown> = {};

            if (payload instanceof FormData) {
                payload.forEach((value, key) => {
                    if (typeof value === 'string') {
                        templateParams[key] = value;
                    } else if (value instanceof File) {
                        templateParams[key] = `[Attached File: ${value.name}]`;
                    }
                });
            } else {
                templateParams = { ...payload };
            }

            const res = await fetch(url, {
                method: 'POST',
                body: JSON.stringify({
                    service_id: formConfig.emailjs.serviceId,
                    template_id: formConfig.emailjs.templateId,
                    user_id: formConfig.emailjs.publicKey,
                    template_params: templateParams
                }),
                headers: { 'Content-Type': 'application/json' }
            });

            return {
                success: res.ok,
                error: res.ok ? undefined : 'Email delivery service returned an error.'
            };
        }

        // 6. Google Apps Script Provider (Free Zoho Mail + PDF Attachments + Sheet/Drive Backup)
        if (provider === 'google_apps_script') {
            if (!formConfig.appsScriptUrl) {
                return { success: false, error: 'Google Apps Script endpoint is not configured.' };
            }

            const fields: Record<string, string> = {};
            const fileEntries: Array<{ field: string; file: File }> = [];

            if (payload instanceof FormData) {
                payload.forEach((value, key) => {
                    if (value instanceof File && value.size > 0) {
                        fileEntries.push({ field: key, file: value });
                    } else if (typeof value === 'string') {
                        fields[key] = value;
                    }
                });
            } else {
                Object.entries(payload).forEach(([key, value]) => {
                    if (value instanceof File && value.size > 0) {
                        fileEntries.push({ field: key, file: value });
                    } else if (value !== null && value !== undefined) {
                        fields[key] = String(value);
                    }
                });
            }

            const files = await Promise.all(
                fileEntries.map(({ field, file }) => fileToBase64Payload(field, file))
            );

            // Use text/plain to bypass CORS preflight on Google Apps Script web apps
            const res = await fetch(formConfig.appsScriptUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                redirect: 'follow',
                body: JSON.stringify({
                    formType: metadata.formType,
                    subject: metadata.subject,
                    submittedAt: metadata.submittedAt,
                    sourceUrl: metadata.sourceUrl,
                    fields,
                    files
                })
            });

            const json = (await res.json().catch(() => null)) as { success?: boolean; error?: string } | null;
            const ok = res.ok && json?.success === true;

            return {
                success: ok,
                error: ok ? undefined : json?.error || 'Form delivery failed. Please message us on WhatsApp.'
            };
        }

        return { success: false, error: 'Invalid form submission provider configured.' };
    } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Network request failed';
        return { success: false, error: message };
    }
};
