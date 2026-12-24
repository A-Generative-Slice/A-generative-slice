import { useState, useRef } from 'react';
import { Briefcase, Send, Upload, FileText, CheckCircle, AlertTriangle } from 'lucide-react';
import { submitForm } from '../utils/formSubmit';
import { formConfig } from '../data/config';

export const CareersSection = () => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        contact: '',
        courseNiche: '',
        post: '',
        linkedIn: '',
        interestedSectors: [] as string[],
        resumeFile: null as File | null
    });

    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const [dragActive, setDragActive] = useState(false);

    const sectors = [
        'Frontend Development',
        'Backend Development',
        'Full-Stack SaaS',
        'AI Agents & LLM Integration',
        'Social Media & Video Automation',
        'UI/UX Figma Design'
    ];

    const handleSectorChange = (sector: string) => {
        setFormData((prev) => {
            const current = [...prev.interestedSectors];
            const index = current.indexOf(sector);
            if (index > -1) current.splice(index, 1);
            else current.push(sector);
            return { ...prev, interestedSectors: current };
        });
    };

    const handleFileChange = (file: File | null) => {
        if (!file) return;
        if (file.type !== 'application/pdf') {
            setErrorMessage('Only PDF resumes are accepted.');
            return;
        }
        if (file.size > 10 * 1024 * 1024) {
            setErrorMessage('File size must be under 10MB.');
            return;
        }
        setErrorMessage('');
        setFormData((prev) => ({ ...prev, resumeFile: file }));
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
        else if (e.type === 'dragleave') setDragActive(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileChange(e.dataTransfer.files[0]);
        }
    };

    const getMailtoUrl = () => {
        const subject = encodeURIComponent(`Job Application: ${formData.post} - ${formData.name}`);
        const body = encodeURIComponent(
            `Name: ${formData.name}\n` +
                `Email: ${formData.email}\n` +
                `Contact: ${formData.contact}\n` +
                `Course / Niche: ${formData.courseNiche}\n` +
                `Post Applied For: ${formData.post}\n` +
                `LinkedIn Profile: ${formData.linkedIn}\n` +
                `Interested Sectors: ${formData.interestedSectors.join(', ')}\n\n` +
                `Please attach your resume PDF before sending.`
        );
        return `mailto:${formConfig.businessEmail}?subject=${subject}&body=${body}`;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.resumeFile) {
            setErrorMessage('Please upload your resume PDF.');
            return;
        }

        setStatus('sending');
        setErrorMessage('');

        const submitData = new FormData();
        submitData.append('name', formData.name);
        submitData.append('email', formData.email);
        submitData.append('contact', formData.contact);
        submitData.append('courseNiche', formData.courseNiche);
        submitData.append('post', formData.post);
        submitData.append('linkedIn', formData.linkedIn);
        submitData.append('interestedSectors', formData.interestedSectors.join(', '));
        submitData.append('resume', formData.resumeFile);
        submitData.append('subject', `Job Application: ${formData.post} - ${formData.name}`);

        const result = await submitForm(submitData, {
            subject: `Job Application: ${formData.post} - ${formData.name}`,
            formType: 'Career Application'
        });

        if (result.success) {
            setStatus('sent');
            setFormData({
                name: '',
                email: '',
                contact: '',
                courseNiche: '',
                post: '',
                linkedIn: '',
                interestedSectors: [],
                resumeFile: null
            });
        } else {
            setStatus('fallback');
        }
    };

    return (
        <section className="pt-28 pb-24 sm:pt-32 sm:pb-28 px-5 sm:px-8 lg:px-12 bg-[var(--paper)]">
            <div className="max-w-4xl mx-auto">
                <div className="pb-10 mb-12 border-b border-[var(--rule-strong)]">
                    <div className="inline-flex items-center gap-2 font-mono-label text-[11px] uppercase tracking-[0.16em] text-[var(--signal)] mb-4">
                        <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                        Careers · Chennai Studio
                    </div>
                    <h1 className="display-hero font-extrabold text-[var(--ink)] mb-5">
                        Join our embedded{' '}
                        <em className="font-editorial italic font-normal text-[var(--signal)]">
                            AI &amp; Tech Wing
                        </em>{' '}
                        team.
                    </h1>
                    <p className="text-[var(--ink-secondary)] text-base sm:text-lg max-w-2xl">
                        We hire high-agency builders, automators, and creative technologists who want to work on real client companies from day one.
                    </p>
                </div>

                {status === 'sent' ? (
                    <div role="status" className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/30 rounded-3xl p-10 text-center shadow-lg">
                        <CheckCircle className="w-14 h-14 text-emerald-600 mx-auto mb-5" aria-hidden="true" />
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">Application Submitted!</h2>
                        <p className="text-slate-600 dark:text-white/70 mb-6 max-w-md mx-auto text-sm">
                            Thank you for applying. Our team will review your profile and resume PDF and get in touch shortly.
                        </p>
                        <button
                            type="button"
                            onClick={() => setStatus('idle')}
                            className="px-7 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold text-xs uppercase tracking-wider cursor-pointer"
                        >
                            Submit Another Response
                        </button>
                    </div>
                ) : status === 'fallback' ? (
                    <div role="alert" className="bg-orange-50 dark:bg-orange-950/20 border border-orange-500/30 rounded-3xl p-10 text-center shadow-lg">
                        <AlertTriangle className="w-14 h-14 text-[#EA580C] mx-auto mb-5" aria-hidden="true" />
                        <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">Complete Application via Email</h2>
                        <p className="text-slate-600 dark:text-white/70 mb-6 max-w-md mx-auto text-sm">
                            Your details are ready. Click below to open your email app addressed to {formConfig.businessEmail} and attach your resume PDF.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <a
                                href={getMailtoUrl()}
                                className="px-7 py-3.5 bg-[#EA580C] hover:bg-[#C2410C] text-white rounded-xl font-bold text-xs uppercase tracking-widest inline-flex items-center gap-2"
                            >
                                Open Email &amp; Send <Send className="w-4 h-4" aria-hidden="true" />
                            </a>
                            <button
                                type="button"
                                onClick={() => setStatus('idle')}
                                className="px-6 py-3.5 bg-slate-200 dark:bg-white/10 text-slate-900 dark:text-white rounded-xl font-bold text-xs cursor-pointer"
                            >
                                Back to Form
                            </button>
                        </div>
                    </div>
                ) : (
                    <form
                        onSubmit={handleSubmit}
                        className="bg-white dark:bg-[#131313] border border-slate-200 dark:border-white/10 rounded-3xl p-7 sm:p-10 shadow-xl space-y-5"
                    >
                        <h2 className="text-xl font-black text-[#0F172A] dark:text-white">Application Details</h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="career-name" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                    Full Name *
                                </label>
                                <input
                                    id="career-name"
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    placeholder="Your full name"
                                    className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                />
                            </div>
                            <div>
                                <label htmlFor="career-email" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                    Email Address *
                                </label>
                                <input
                                    id="career-email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="career-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                    Contact Number (WhatsApp/Phone) *
                                </label>
                                <input
                                    id="career-phone"
                                    name="contact"
                                    type="tel"
                                    required
                                    autoComplete="tel"
                                    value={formData.contact}
                                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                                    placeholder="+91 98..."
                                    className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                />
                            </div>
                            <div>
                                <label htmlFor="career-course" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                    Course / Specialization *
                                </label>
                                <input
                                    id="career-course"
                                    name="courseNiche"
                                    type="text"
                                    required
                                    value={formData.courseNiche}
                                    onChange={(e) => setFormData({ ...formData, courseNiche: e.target.value })}
                                    placeholder="e.g. AI & Data Science, Full-Stack, Content"
                                    className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="career-role" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                    Role You Wish to Apply For *
                                </label>
                                <input
                                    id="career-role"
                                    name="post"
                                    type="text"
                                    required
                                    value={formData.post}
                                    onChange={(e) => setFormData({ ...formData, post: e.target.value })}
                                    placeholder="e.g. AI Automation Engineer, Content Producer"
                                    className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                />
                            </div>
                            <div>
                                <label htmlFor="career-linkedin" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-1.5">
                                    LinkedIn or Portfolio URL *
                                </label>
                                <input
                                    id="career-linkedin"
                                    name="linkedIn"
                                    type="url"
                                    required
                                    value={formData.linkedIn}
                                    onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                                    placeholder="https://linkedin.com/in/username"
                                    className="w-full rounded-xl bg-[#F8FAFC] dark:bg-[#0a0a0a] border border-slate-300 dark:border-white/15 px-4 py-3.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF5C00]"
                                />
                            </div>
                        </div>

                        <fieldset>
                            <legend className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-2.5">
                                Interested Sectors (Select all that apply)
                            </legend>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {sectors.map((sector) => {
                                    const isChecked = formData.interestedSectors.includes(sector);
                                    return (
                                        <button
                                            type="button"
                                            key={sector}
                                            aria-pressed={isChecked}
                                            onClick={() => handleSectorChange(sector)}
                                            className={`flex items-center gap-3 p-3.5 rounded-xl border text-left text-sm transition-all cursor-pointer ${
                                                isChecked
                                                    ? 'bg-orange-500/10 border-[#FF5C00] text-[#EA580C] dark:text-orange-400 font-bold'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0a0a0a] border-slate-300 dark:border-white/15 text-slate-700 dark:text-white/75'
                                            }`}
                                        >
                                            <span className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${isChecked ? 'bg-[#EA580C] border-[#EA580C] text-white' : 'border-slate-400'}`}>
                                                {isChecked ? '✓' : ''}
                                            </span>
                                            <span>{sector}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </fieldset>

                        <div>
                            <label htmlFor="career-resume" className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-white/70 mb-2">
                                Upload Resume (PDF only) *
                            </label>
                            <div
                                onDragEnter={handleDrag}
                                onDragOver={handleDrag}
                                onDragLeave={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                className={`border-2 border-dashed rounded-2xl p-7 text-center cursor-pointer transition-all flex flex-col items-center justify-center ${
                                    dragActive
                                        ? 'border-[#FF5C00] bg-orange-500/5'
                                        : formData.resumeFile
                                            ? 'border-emerald-500/50 bg-emerald-500/5'
                                            : 'border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#0a0a0a] hover:border-[#FF5C00]'
                                }`}
                            >
                                <input
                                    id="career-resume"
                                    name="resume"
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
                                    className="sr-only"
                                    accept=".pdf"
                                />
                                {formData.resumeFile ? (
                                    <>
                                        <FileText className="w-10 h-10 text-emerald-600 mb-2" aria-hidden="true" />
                                        <p className="text-slate-900 dark:text-white font-bold text-sm">{formData.resumeFile.name}</p>
                                        <p className="text-slate-500 text-xs mt-1">
                                            {(formData.resumeFile.size / (1024 * 1024)).toFixed(2)} MB · Click to replace
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <Upload className="w-10 h-10 text-[#EA580C] mb-2" aria-hidden="true" />
                                        <p className="text-slate-900 dark:text-white font-bold text-sm">Drag &amp; drop your resume PDF here</p>
                                        <p className="text-slate-500 text-xs mt-1">or click to browse (Max 10MB)</p>
                                    </>
                                )}
                            </div>
                            {errorMessage && (
                                <p role="alert" className="text-red-600 text-xs font-semibold mt-2 flex items-center gap-1.5">
                                    <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" /> {errorMessage}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={status === 'sending'}
                            className="w-full py-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all cursor-pointer disabled:opacity-60"
                        >
                            {status === 'sending' ? 'Submitting Application...' : <>Submit Application <Send className="w-4 h-4" aria-hidden="true" /></>}
                        </button>
                    </form>
                )}
            </div>
        </section>
    );
};
