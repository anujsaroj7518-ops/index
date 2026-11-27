import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { REFERRAL_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';
import { Send, Loader2, Sparkles, Building2, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const RequestReferralDialog = ({ isOpen, onClose, referralPost, onRequestSuccess }) => {
    const { user } = useSelector(store => store.auth);
    const [personalizedMessage, setPersonalizedMessage] = useState("");
    const [portfolioUrl, setPortfolioUrl] = useState(user?.profile?.linkedin || "");
    const [resumeUrl, setResumeUrl] = useState(user?.profile?.resume || "");
    const [loading, setLoading] = useState(false);

    if (!referralPost) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please log in to request a referral.");
            return;
        }

        if (!personalizedMessage.trim()) {
            toast.error("Please provide a personalized note highlighting why you are a fit.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(
                `${REFERRAL_API_END_POINT}/request`,
                {
                    referralPostId: referralPost._id,
                    personalizedMessage,
                    portfolioUrl,
                    resumeUrl
                },
                { withCredentials: true }
            );

            if (res.data.success) {
                toast.success(res.data.message || "Referral request submitted successfully!");
                onClose();
                if (onRequestSuccess) onRequestSuccess();
            }
        } catch (error) {
            console.error("Referral request error:", error);
            toast.error(error.response?.data?.message || "Failed to submit referral request.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-lg bg-white rounded-3xl p-6 sm:p-8 border border-slate-200">
                <DialogHeader className="mb-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#6A38C2] uppercase tracking-wider mb-1">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Referral Request</span>
                    </div>
                    <DialogTitle className="text-xl font-extrabold text-slate-900">
                        Request Referral at {referralPost.company}
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Your request will be sent directly to <strong className="text-slate-700">{referralPost.employee?.fullname || "the employee"}</strong> for review.
                    </DialogDescription>
                </DialogHeader>

                {/* Role snapshot */}
                <div className="bg-purple-50/60 p-3.5 rounded-2xl border border-purple-100 mb-4 text-xs text-slate-700">
                    <p className="font-semibold text-slate-900">{referralPost.jobRole}</p>
                    <p className="text-slate-500 mt-0.5">Exp Requirement: {referralPost.experienceRequired || "Any"} • {referralPost.availablePositions} Slots</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Personalized note */}
                    <div>
                        <div className="flex items-center justify-between mb-1.5">
                            <Label className="text-xs font-semibold text-slate-700">
                                Personalized Pitch to Employee <span className="text-rose-500">*</span>
                            </Label>
                            <Link 
                                to={`/cold-email?company=${encodeURIComponent(referralPost.company)}&role=${encodeURIComponent(referralPost.jobRole)}`}
                                target="_blank"
                                className="text-[11px] text-[#6A38C2] hover:underline flex items-center gap-1 font-medium"
                            >
                                <Sparkles className="h-3 w-3" />
                                <span>Generate with AI</span>
                            </Link>
                        </div>
                        <textarea
                            rows={4}
                            value={personalizedMessage}
                            onChange={(e) => setPersonalizedMessage(e.target.value)}
                            placeholder="Introduce yourself, your key tech skills, and explain why your experience makes you a strong candidate for this role..."
                            required
                            className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-[#6A38C2] resize-none leading-relaxed"
                        />
                    </div>

                    {/* Resume link */}
                    <div>
                        <Label className="text-xs font-semibold text-slate-700 block mb-1">
                            Resume Link / Drive URL
                        </Label>
                        <Input
                            type="url"
                            value={resumeUrl}
                            onChange={(e) => setResumeUrl(e.target.value)}
                            placeholder="https://drive.google.com/your-resume or Cloudinary URL"
                            className="h-10 text-xs rounded-xl border-slate-200"
                        />
                        {user?.profile?.resume && (
                            <p className="text-[11px] text-emerald-600 mt-1">
                                ✓ Pre-filled from your INDEX profile
                            </p>
                        )}
                    </div>

                    {/* Portfolio / LinkedIn */}
                    <div>
                        <Label className="text-xs font-semibold text-slate-700 block mb-1">
                            LinkedIn or GitHub Profile
                        </Label>
                        <Input
                            type="url"
                            value={portfolioUrl}
                            onChange={(e) => setPortfolioUrl(e.target.value)}
                            placeholder="https://linkedin.com/in/username"
                            className="h-10 text-xs rounded-xl border-slate-200"
                        />
                    </div>

                    {/* Submit */}
                    <div className="pt-2 flex items-center justify-end gap-2.5">
                        <Button type="button" variant="outline" onClick={onClose} className="rounded-xl text-xs h-10">
                            Cancel
                        </Button>
                        <Button 
                            type="submit" 
                            disabled={loading}
                            className="bg-[#6A38C2] hover:bg-[#582cb0] text-white rounded-xl text-xs font-semibold h-10 px-5 gap-2 shadow-sm"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Submitting...</span>
                                </>
                            ) : (
                                <>
                                    <Send className="h-4 w-4" />
                                    <span>Submit Request</span>
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default RequestReferralDialog;
