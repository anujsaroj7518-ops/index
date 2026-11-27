import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
import { 
    Mail, 
    Copy, 
    Check, 
    ExternalLink, 
    Sparkles, 
    Building2, 
    User, 
    CheckCircle2 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { createColdEmailMailto } from '@/data/sampleReferrals';

const QuickColdEmailDialog = ({ isOpen, onClose, employee, referral, job }) => {
    const { user } = useSelector(store => store.auth);

    const targetCompany = referral?.company || job?.company?.name || employee?.profile?.currentCompany || "the company";
    const targetRole = referral?.jobRole || job?.title || "Software Engineer";
    const employeeData = employee || referral?.employee;

    const [subject, setSubject] = useState("");
    const [body, setBody] = useState("");
    const [recipientEmail, setRecipientEmail] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        if (employeeData && targetCompany) {
            const emailData = createColdEmailMailto({
                employee: employeeData,
                company: targetCompany,
                jobRole: targetRole,
                candidateName: user?.fullname || "",
                candidateSkills: user?.profile?.skills?.join(", ") || "",
                candidateExperience: user?.profile?.bio || ""
            });

            setRecipientEmail(emailData.recipientEmail);
            setSubject(emailData.subject);
            setEditedBody(emailData.body);
        }
    }, [employeeData, targetCompany, targetRole, user]);

    const [editedBody, setEditedBody] = useState("");

    const handleCopy = () => {
        const fullEmail = `To: ${recipientEmail}\nSubject: ${subject}\n\n${editedBody}`;
        navigator.clipboard.writeText(fullEmail);
        setCopied(true);
        toast.success("Email copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
    };

    const handleLaunchMailApp = () => {
        const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(editedBody)}`;
        
        // Copy to clipboard as backup in case mail client doesn't open
        navigator.clipboard.writeText(`To: ${recipientEmail}\nSubject: ${subject}\n\n${editedBody}`);
        toast.success("Opening your mail app! Email text also copied to clipboard as backup.");
        
        window.location.href = mailtoUrl;
    };

    if (!employeeData) return null;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-slate-200">
                <DialogHeader className="mb-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#6A38C2] uppercase tracking-wider mb-1">
                        <Mail className="h-3.5 w-3.5" />
                        <span>Direct Cold Outreach via Email</span>
                    </div>
                    <DialogTitle className="text-xl font-extrabold text-slate-900">
                        Cold Email to {employeeData.fullname}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Send a polite, high-converting referral cold email directly through your default mail app (Gmail, Outlook, Apple Mail).
                    </DialogDescription>
                </DialogHeader>

                {/* Employee badge preview */}
                <div className="bg-purple-50/60 p-3.5 rounded-2xl border border-purple-100 flex items-center justify-between text-xs mb-3">
                    <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 rounded-full bg-purple-100 text-[#6A38C2] flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
                            {employeeData.profile?.profilePhoto ? (
                                <img src={employeeData.profile.profilePhoto} alt={employeeData.fullname} className="h-full w-full object-cover" />
                            ) : (
                                <span>{employeeData.fullname?.slice(0, 2)?.toUpperCase()}</span>
                            )}
                        </div>
                        <div>
                            <div className="flex items-center gap-1.5 font-bold text-slate-900">
                                <span>{employeeData.fullname}</span>
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-100" />
                            </div>
                            <span className="text-slate-500 text-[11px]">
                                {employeeData.profile?.designation || "Engineer"} at {targetCompany}
                            </span>
                        </div>
                    </div>

                    <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Recipient</span>
                        <span className="font-mono text-slate-700 text-xs font-semibold">{recipientEmail}</span>
                    </div>
                </div>

                <div className="space-y-3.5 text-xs">
                    {/* Subject */}
                    <div>
                        <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                            Email Subject
                        </Label>
                        <Input
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="h-9 text-xs rounded-xl font-semibold border-slate-200 text-slate-800 bg-slate-50/50"
                        />
                    </div>

                    {/* Email Body */}
                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <Label className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                Email Body (Editable)
                            </Label>
                            <Link 
                                to={`/cold-email?company=${encodeURIComponent(targetCompany)}&role=${encodeURIComponent(targetRole)}&recipient=${encodeURIComponent(employeeData.fullname)}`}
                                target="_blank"
                                className="text-[11px] text-[#6A38C2] hover:underline flex items-center gap-1 font-semibold"
                            >
                                <Sparkles className="h-3 w-3" />
                                <span>AI Outreach Assistant</span>
                            </Link>
                        </div>
                        <textarea
                            rows={8}
                            value={editedBody}
                            onChange={(e) => setEditedBody(e.target.value)}
                            className="w-full text-xs p-3 bg-slate-50/50 rounded-2xl border border-slate-200 outline-none focus:border-[#6A38C2] resize-none leading-relaxed font-sans text-slate-800"
                        />
                    </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={handleCopy}
                        className="rounded-xl text-xs h-9 px-3 gap-1.5 border-slate-200 text-slate-700"
                    >
                        {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                        <span>{copied ? "Copied to Clipboard!" : "Copy Email Draft"}</span>
                    </Button>

                    <div className="flex items-center gap-2">
                        <Button 
                            type="button" 
                            variant="ghost" 
                            onClick={onClose} 
                            className="rounded-xl text-xs h-9"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            onClick={handleLaunchMailApp}
                            className="bg-[#6A38C2] hover:bg-[#582cb0] text-white rounded-xl text-xs font-semibold h-9 px-5 gap-1.5 shadow-sm shadow-purple-500/20"
                        >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Open in Mail App</span>
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default QuickColdEmailDialog;
