import React, { useState, useEffect } from 'react';
import Navbar from '../shared/Navbar';
import Footer from '../Footer';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { 
    Sparkles, 
    Copy, 
    Check, 
    RotateCcw, 
    Mail, 
    ExternalLink, 
    Send, 
    Lightbulb, 
    Building2, 
    User, 
    Briefcase,
    Loader2 
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { AI_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';

const ColdEmailAssistant = () => {
    const { user } = useSelector(store => store.auth);
    const [searchParams] = useSearchParams();

    const [form, setForm] = useState({
        recipientName: searchParams.get('recipient') || '',
        recipientDesignation: 'Engineering Manager',
        companyName: searchParams.get('company') || '',
        targetRole: searchParams.get('role') || 'Full Stack Developer',
        candidateName: user?.fullname || '',
        candidateSkills: user?.profile?.skills?.join(', ') || 'React, Node.js, Express, MongoDB, Tailwind CSS',
        candidateExperience: '2+ years building responsive full-stack applications',
        emailType: 'referral_request', // 'referral_request', 'job_application', 'internship', 'recruiter_outreach', 'follow_up'
        additionalNotes: ''
    });

    const [loading, setLoading] = useState(false);
    const [generatedResult, setGeneratedResult] = useState(null);
    const [editedSubject, setEditedSubject] = useState('');
    const [editedBody, setEditedBody] = useState('');
    const [copied, setCopied] = useState(false);

    const emailTypes = [
        { id: 'referral_request', label: 'Referral Request', desc: 'To employees for internal referrals' },
        { id: 'job_application', label: 'Job Application', desc: 'Direct outreach for open vacancies' },
        { id: 'internship', label: 'Internship Request', desc: 'For students and junior engineers' },
        { id: 'recruiter_outreach', label: 'Recruiter Pitch', desc: 'Direct pitch to talent acquisition' },
        { id: 'follow_up', label: 'Polite Follow-up', desc: 'Gentle check-in after sending an initial note' },
    ];

    const handleFormChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleGenerate = async (e) => {
        if (e) e.preventDefault();

        if (!form.companyName.trim() || !form.targetRole.trim()) {
            toast.error("Please enter both company name and target role.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(`${AI_API_END_POINT}/generate-cold-email`, form);
            if (res.data.success && res.data.result) {
                setGeneratedResult(res.data.result);
                setEditedSubject(res.data.result.subject);
                setEditedBody(res.data.result.body);
                toast.success("Professional email generated!");
            }
        } catch (error) {
            console.error("AI Generation error:", error);
            toast.error(error.response?.data?.message || "Failed to generate email.");
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = () => {
        const fullText = `Subject: ${editedSubject}\n\n${editedBody}`;
        navigator.clipboard.writeText(fullText);
        setCopied(true);
        toast.success("Email copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
    };

    const handleOpenMailClient = () => {
        const mailtoUrl = `mailto:?subject=${encodeURIComponent(editedSubject)}&body=${encodeURIComponent(editedBody)}`;
        window.location.href = mailtoUrl;
    };

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                
                {/* Header Banner */}
                <div className="bg-gradient-to-r from-purple-950 via-indigo-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl shadow-purple-950/10 mb-8">
                    <div className="relative max-w-2xl space-y-3">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-200">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>INDEX AI Career Intelligence</span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                            AI Cold Email & Outreach Assistant
                        </h1>

                        <p className="text-purple-100 text-xs sm:text-sm leading-relaxed max-w-xl">
                            Write high-converting, personalized outreach emails to recruiters and employees. Never stare at a blank screen again.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* Left Form (5 cols) */}
                    <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs">
                        <div className="flex items-center gap-2 mb-6 pb-3 border-b border-slate-100">
                            <Sparkles className="h-4 w-4 text-[#6A38C2]" />
                            <h2 className="font-bold text-sm text-slate-900">Configure Outreach Parameters</h2>
                        </div>

                        <form onSubmit={handleGenerate} className="space-y-4">
                            {/* Email Purpose selector */}
                            <div>
                                <Label className="text-xs font-semibold text-slate-700 block mb-2">
                                    Purpose of Outreach <span className="text-rose-500">*</span>
                                </Label>
                                <div className="space-y-1.5">
                                    {emailTypes.map((type) => (
                                        <label
                                            key={type.id}
                                            className={`flex items-start gap-2.5 p-2.5 rounded-xl border text-xs cursor-pointer transition-all ${
                                                form.emailType === type.id
                                                    ? "border-[#6A38C2] bg-purple-50/70 text-slate-900 ring-1 ring-[#6A38C2]"
                                                    : "border-slate-200 text-slate-600 hover:bg-slate-50"
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="emailType"
                                                value={type.id}
                                                checked={form.emailType === type.id}
                                                onChange={handleFormChange}
                                                className="mt-0.5 text-[#6A38C2]"
                                            />
                                            <div>
                                                <span className="font-bold block text-slate-900">{type.label}</span>
                                                <span className="text-[11px] text-slate-400">{type.desc}</span>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Recipient Details */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                                <div>
                                    <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                        Recipient Name
                                    </Label>
                                    <Input
                                        type="text"
                                        name="recipientName"
                                        value={form.recipientName}
                                        onChange={handleFormChange}
                                        placeholder="e.g. Alex or Hiring Team"
                                        className="h-9 text-xs rounded-xl border-slate-200"
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                        Recipient Title
                                    </Label>
                                    <Input
                                        type="text"
                                        name="recipientDesignation"
                                        value={form.recipientDesignation}
                                        onChange={handleFormChange}
                                        placeholder="Senior Engineer, HR Lead..."
                                        className="h-9 text-xs rounded-xl border-slate-200"
                                    />
                                </div>
                            </div>

                            {/* Company & Role */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                        Target Company <span className="text-rose-500">*</span>
                                    </Label>
                                    <Input
                                        type="text"
                                        name="companyName"
                                        value={form.companyName}
                                        onChange={handleFormChange}
                                        placeholder="e.g. Google, Atlassian"
                                        required
                                        className="h-9 text-xs rounded-xl border-slate-200"
                                    />
                                </div>
                                <div>
                                    <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                        Target Role <span className="text-rose-500">*</span>
                                    </Label>
                                    <Input
                                        type="text"
                                        name="targetRole"
                                        value={form.targetRole}
                                        onChange={handleFormChange}
                                        placeholder="e.g. Full Stack Engineer"
                                        required
                                        className="h-9 text-xs rounded-xl border-slate-200"
                                    />
                                </div>
                            </div>

                            {/* Candidate Skills & Experience */}
                            <div>
                                <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                    Your Highlighted Skills
                                </Label>
                                <Input
                                    type="text"
                                    name="candidateSkills"
                                    value={form.candidateSkills}
                                    onChange={handleFormChange}
                                    placeholder="React, TypeScript, Node.js, MongoDB..."
                                    className="h-9 text-xs rounded-xl border-slate-200"
                                />
                            </div>

                            <div>
                                <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                    Brief Experience Summary
                                </Label>
                                <Input
                                    type="text"
                                    name="candidateExperience"
                                    value={form.candidateExperience}
                                    onChange={handleFormChange}
                                    placeholder="e.g. 2 years experience building web portals..."
                                    className="h-9 text-xs rounded-xl border-slate-200"
                                />
                            </div>

                            {/* Additional Context */}
                            <div>
                                <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                    Additional Context (Optional)
                                </Label>
                                <textarea
                                    rows={2}
                                    name="additionalNotes"
                                    value={form.additionalNotes}
                                    onChange={handleFormChange}
                                    placeholder="e.g. Built an open-source analytics dashboard, saw their recent product release..."
                                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#6A38C2] resize-none"
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#6A38C2] hover:bg-[#582cb0] text-white font-semibold text-xs rounded-xl h-10 gap-2 shadow-md shadow-purple-500/20"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        <span>Synthesizing Email...</span>
                                    </>
                                ) : (
                                    <>
                                        <Sparkles className="h-4 w-4" />
                                        <span>Generate Professional Email</span>
                                    </>
                                )}
                            </Button>
                        </form>
                    </div>

                    {/* Right Output View (7 cols) */}
                    <div className="lg:col-span-7 space-y-6">
                        {!generatedResult && !loading ? (
                            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-12 text-center shadow-xs h-full flex flex-col items-center justify-center min-h-[420px]">
                                <Sparkles className="h-12 w-12 text-purple-400 mb-3" />
                                <h3 className="font-bold text-slate-800 text-base">Your AI Cold Email Will Appear Here</h3>
                                <p className="text-xs text-slate-500 mt-1 max-w-sm">
                                    Fill in the target company and role on the left, then click "Generate Professional Email" to receive high-converting email drafts.
                                </p>
                            </div>
                        ) : loading ? (
                            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-xs h-full flex flex-col items-center justify-center min-h-[420px]">
                                <Loader2 className="h-10 w-10 text-[#6A38C2] animate-spin mb-4" />
                                <h3 className="font-bold text-slate-800 text-sm">Crafting Personalized Cold Outreach...</h3>
                                <p className="text-xs text-slate-500 mt-1">Applying industry response benchmarks and high-open rate formulas.</p>
                            </div>
                        ) : (
                            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
                                
                                {/* Header with Action buttons */}
                                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                                        ✓ Ready to Send
                                    </span>

                                    <div className="flex items-center gap-2">
                                        <Button
                                            size="sm"
                                            variant="outline"
                                            onClick={handleGenerate}
                                            className="text-xs rounded-xl h-8 gap-1.5 border-slate-200 text-slate-700"
                                        >
                                            <RotateCcw className="h-3 w-3" />
                                            <span>Regenerate</span>
                                        </Button>

                                        <Button
                                            size="sm"
                                            onClick={handleCopy}
                                            className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs rounded-xl h-8 gap-1.5 shadow-xs"
                                        >
                                            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                                            <span>{copied ? "Copied!" : "Copy Email"}</span>
                                        </Button>

                                        <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={handleOpenMailClient}
                                            className="text-[#6A38C2] hover:bg-purple-50 text-xs rounded-xl h-8 gap-1"
                                            title="Open Default Mail App"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" />
                                            <span>Open in Mail</span>
                                        </Button>
                                    </div>
                                </div>

                                {/* Subject Line */}
                                <div>
                                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                                        Subject Line (Editable)
                                    </Label>
                                    <Input
                                        type="text"
                                        value={editedSubject}
                                        onChange={(e) => setEditedSubject(e.target.value)}
                                        className="h-10 text-xs sm:text-sm font-semibold rounded-xl border-slate-200 text-slate-900 bg-purple-50/40"
                                    />

                                    {/* Alternate subject suggestions */}
                                    {generatedResult.alternateSubjects && generatedResult.alternateSubjects.length > 0 && (
                                        <div className="mt-2 space-y-1">
                                            <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Alternative suggestions (click to use):</span>
                                            {generatedResult.alternateSubjects.map((alt, idx) => (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => setEditedSubject(alt)}
                                                    className="block w-full text-left text-[11px] text-slate-600 hover:text-[#6A38C2] hover:bg-purple-50 p-1.5 rounded-lg transition-colors truncate"
                                                >
                                                    • {alt}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Email Body */}
                                <div>
                                    <Label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                                        Email Body (Editable)
                                    </Label>
                                    <textarea
                                        rows={12}
                                        value={editedBody}
                                        onChange={(e) => setEditedBody(e.target.value)}
                                        className="w-full text-xs sm:text-sm p-4 bg-slate-50/50 rounded-2xl border border-slate-200 outline-none focus:border-[#6A38C2] focus:bg-white resize-none leading-relaxed font-sans text-slate-800"
                                    />
                                </div>

                                {/* Actionable Tips from AI */}
                                {generatedResult.tips && generatedResult.tips.length > 0 && (
                                    <div className="bg-purple-50/60 p-4 rounded-2xl border border-purple-100 space-y-1.5">
                                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#6A38C2]">
                                            <Lightbulb className="h-4 w-4" />
                                            <span>Outreach Success Tips</span>
                                        </div>
                                        <ul className="text-xs text-slate-600 space-y-1 pl-4 list-disc text-[11px] leading-relaxed">
                                            {generatedResult.tips.map((tip, idx) => (
                                                <li key={idx}>{tip}</li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ColdEmailAssistant;
