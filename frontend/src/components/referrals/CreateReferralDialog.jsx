import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { REFERRAL_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';
import { PlusCircle, Loader2, Users, Building2, Briefcase } from 'lucide-react';

const CreateReferralDialog = ({ isOpen, onClose, onPostSuccess }) => {
    const { user } = useSelector(store => store.auth);
    const [formData, setFormData] = useState({
        company: user?.profile?.currentCompany || "",
        jobRole: user?.profile?.designation || "",
        experienceRequired: "1-3 Years",
        availablePositions: 1,
        eligibility: "Strong problem solving skills, relevant project experience",
        description: "",
        linkedinUrl: user?.profile?.linkedin || ""
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please log in to post a referral.");
            return;
        }

        if (!formData.company || !formData.jobRole || !formData.description) {
            toast.error("Company, job role, and referral description are required.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(
                `${REFERRAL_API_END_POINT}/post/create`,
                formData,
                { withCredentials: true }
            );

            if (res.data.success) {
                toast.success(res.data.message || "Referral opportunity posted!");
                onClose();
                if (onPostSuccess) onPostSuccess();
            }
        } catch (error) {
            console.error("Create referral post error:", error);
            toast.error(error.response?.data?.message || "Failed to publish referral opportunity.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-slate-200">
                <DialogHeader className="mb-4">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#6A38C2] uppercase tracking-wider mb-1">
                        <Users className="h-3.5 w-3.5" />
                        <span>Referral Marketplace</span>
                    </div>
                    <DialogTitle className="text-xl font-extrabold text-slate-900">
                        Offer an Internal Referral
                    </DialogTitle>
                    <DialogDescription className="text-xs text-slate-500">
                        Help deserving developers enter your company. You can review requests and select whom to refer.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Company */}
                        <div>
                            <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                Company Name <span className="text-rose-500">*</span>
                            </Label>
                            <Input
                                type="text"
                                name="company"
                                value={formData.company}
                                onChange={handleChange}
                                placeholder="Google, Microsoft, Razorpay..."
                                required
                                className="h-10 text-xs rounded-xl border-slate-200"
                            />
                        </div>

                        {/* Job Role */}
                        <div>
                            <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                Job Role / Designation <span className="text-rose-500">*</span>
                            </Label>
                            <Input
                                type="text"
                                name="jobRole"
                                value={formData.jobRole}
                                onChange={handleChange}
                                placeholder="Software Engineer, Frontend Dev..."
                                required
                                className="h-10 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Experience */}
                        <div>
                            <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                Experience Expected
                            </Label>
                            <Input
                                type="text"
                                name="experienceRequired"
                                value={formData.experienceRequired}
                                onChange={handleChange}
                                placeholder="e.g. 0-2 Years, 3+ Years"
                                className="h-10 text-xs rounded-xl border-slate-200"
                            />
                        </div>

                        {/* Available Positions */}
                        <div>
                            <Label className="text-xs font-semibold text-slate-700 block mb-1">
                                Available Referral Slots
                            </Label>
                            <Input
                                type="number"
                                min="1"
                                max="20"
                                name="availablePositions"
                                value={formData.availablePositions}
                                onChange={handleChange}
                                className="h-10 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                    </div>

                    {/* Eligibility */}
                    <div>
                        <Label className="text-xs font-semibold text-slate-700 block mb-1">
                            Eligibility / Prerequisites
                        </Label>
                        <Input
                            type="text"
                            name="eligibility"
                            value={formData.eligibility}
                            onChange={handleChange}
                            placeholder="e.g. Strong React/Node background, 2+ production projects"
                            className="h-10 text-xs rounded-xl border-slate-200"
                        />
                    </div>

                    {/* Description Note */}
                    <div>
                        <Label className="text-xs font-semibold text-slate-700 block mb-1">
                            Short Note to Candidates <span className="text-rose-500">*</span>
                        </Label>
                        <textarea
                            rows={3}
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="I am an engineer on the Payments team. Happy to refer candidate with strong fundamentals..."
                            required
                            className="w-full text-xs p-3 rounded-xl border border-slate-200 outline-none focus:border-[#6A38C2] resize-none leading-relaxed"
                        />
                    </div>

                    {/* LinkedIn */}
                    <div>
                        <Label className="text-xs font-semibold text-slate-700 block mb-1">
                            Your LinkedIn URL (Optional)
                        </Label>
                        <Input
                            type="url"
                            name="linkedinUrl"
                            value={formData.linkedinUrl}
                            onChange={handleChange}
                            placeholder="https://linkedin.com/in/yourname"
                            className="h-10 text-xs rounded-xl border-slate-200"
                        />
                    </div>

                    {/* Actions */}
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
                                    <span>Publishing...</span>
                                </>
                            ) : (
                                <>
                                    <PlusCircle className="h-4 w-4" />
                                    <span>Publish Opportunity</span>
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default CreateReferralDialog;
