import React, { useState } from 'react';
import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, Building2, ShieldCheck } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'sonner';
import { setUser } from '@/redux/authSlice';
import { USER_API_END_POINT } from '@/utils/constant';

const UpdateProfileDialog = ({ open, setOpen }) => {
    const [loading, setLoading] = useState(false);
    const { user } = useSelector(store => store.auth);
    const dispatch = useDispatch();

    const [input, setInput] = useState({
        fullname: user?.fullname || '',
        email: user?.email || '',
        phoneNumber: user?.phoneNumber || '',
        bio: user?.profile?.bio || '',
        skills: user?.profile?.skills?.join(', ') || '',
        currentCompany: user?.profile?.currentCompany || '',
        designation: user?.profile?.designation || '',
        experienceYears: user?.profile?.experienceYears || 0,
        linkedin: user?.profile?.linkedin || '',
        github: user?.profile?.github || '',
        companyEmail: user?.companyEmail || '',
        file: null
    });

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        const file = e.target.files?.[0];
        setInput({ ...input, file });
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("bio", input.bio);
        formData.append("skills", input.skills);
        formData.append("currentCompany", input.currentCompany);
        formData.append("designation", input.designation);
        formData.append("experienceYears", input.experienceYears);
        formData.append("linkedin", input.linkedin);
        formData.append("github", input.github);
        formData.append("companyEmail", input.companyEmail);

        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            setLoading(true);
            const res = await axios.post(
                `${USER_API_END_POINT}/profile/update`,
                formData,
                {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    withCredentials: true
                }
            );
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                toast.success(res.data.message || "Profile updated successfully!");
                setOpen(false);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Failed to update profile.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="sm:max-w-xl bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 max-h-[90vh] overflow-y-auto">
                <DialogHeader className="mb-3">
                    <DialogTitle className="text-xl font-extrabold text-slate-900">
                        Update INDEX Professional Profile
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={submitHandler} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <Label className="font-semibold text-slate-700 block mb-1">Full Name</Label>
                            <Input
                                type="text"
                                name="fullname"
                                value={input.fullname}
                                onChange={changeEventHandler}
                                className="h-9 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                        <div>
                            <Label className="font-semibold text-slate-700 block mb-1">Email</Label>
                            <Input
                                type="email"
                                name="email"
                                value={input.email}
                                onChange={changeEventHandler}
                                className="h-9 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <Label className="font-semibold text-slate-700 block mb-1">Phone Number</Label>
                            <Input
                                type="text"
                                name="phoneNumber"
                                value={input.phoneNumber}
                                onChange={changeEventHandler}
                                className="h-9 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                        <div>
                            <Label className="font-semibold text-slate-700 block mb-1">Years of Experience</Label>
                            <Input
                                type="number"
                                name="experienceYears"
                                value={input.experienceYears}
                                onChange={changeEventHandler}
                                className="h-9 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                    </div>

                    {/* Company & Role */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <Label className="font-semibold text-slate-700 block mb-1">Current Company</Label>
                            <Input
                                type="text"
                                name="currentCompany"
                                value={input.currentCompany}
                                onChange={changeEventHandler}
                                placeholder="e.g. Microsoft, Google"
                                className="h-9 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                        <div>
                            <Label className="font-semibold text-slate-700 block mb-1">Current Designation</Label>
                            <Input
                                type="text"
                                name="designation"
                                value={input.designation}
                                onChange={changeEventHandler}
                                placeholder="e.g. Senior Software Engineer"
                                className="h-9 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                    </div>

                    {/* Official Company Email for Employee Verification */}
                    <div className="bg-purple-50/50 p-3.5 rounded-2xl border border-purple-100">
                        <div className="flex items-center gap-1.5 font-bold text-[#6A38C2] mb-1">
                            <ShieldCheck className="h-4 w-4" />
                            <span>Employee Verification</span>
                        </div>
                        <Label className="text-slate-600 block mb-1 text-[11px]">
                            Official Work Email (e.g. user@microsoft.com)
                        </Label>
                        <Input
                            type="email"
                            name="companyEmail"
                            value={input.companyEmail}
                            onChange={changeEventHandler}
                            placeholder="yourname@companydomain.com"
                            className="h-9 text-xs rounded-xl bg-white border-slate-200"
                        />
                        <p className="text-[10px] text-slate-500 mt-1">
                            Entering your official corporate email verifies your employment badge on INDEX.
                        </p>
                    </div>

                    {/* Bio */}
                    <div>
                        <Label className="font-semibold text-slate-700 block mb-1">Professional Bio</Label>
                        <textarea
                            rows={2}
                            name="bio"
                            value={input.bio}
                            onChange={changeEventHandler}
                            placeholder="Passionate Full Stack Developer focusing on scalable web platforms..."
                            className="w-full text-xs p-2.5 rounded-xl border border-slate-200 outline-none focus:border-[#6A38C2] resize-none"
                        />
                    </div>

                    {/* Skills */}
                    <div>
                        <Label className="font-semibold text-slate-700 block mb-1">Skills (comma separated)</Label>
                        <Input
                            type="text"
                            name="skills"
                            value={input.skills}
                            onChange={changeEventHandler}
                            placeholder="React, Node.js, TypeScript, Next.js, MongoDB"
                            className="h-9 text-xs rounded-xl border-slate-200"
                        />
                    </div>

                    {/* Socials */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <Label className="font-semibold text-slate-700 block mb-1">LinkedIn Profile</Label>
                            <Input
                                type="url"
                                name="linkedin"
                                value={input.linkedin}
                                onChange={changeEventHandler}
                                placeholder="https://linkedin.com/in/username"
                                className="h-9 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                        <div>
                            <Label className="font-semibold text-slate-700 block mb-1">GitHub / Portfolio</Label>
                            <Input
                                type="url"
                                name="github"
                                value={input.github}
                                onChange={changeEventHandler}
                                placeholder="https://github.com/username"
                                className="h-9 text-xs rounded-xl border-slate-200"
                            />
                        </div>
                    </div>

                    {/* Resume Upload */}
                    <div>
                        <Label className="font-semibold text-slate-700 block mb-1">Upload New Resume (PDF / DOC)</Label>
                        <Input
                            type="file"
                            accept=".pdf,application/pdf"
                            onChange={changeFileHandler}
                            className="h-9 text-xs rounded-xl border-slate-200 cursor-pointer"
                        />
                    </div>

                    <DialogFooter className="pt-3">
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl h-10 gap-2 shadow-sm"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Saving Profile...</span>
                                </>
                            ) : (
                                <span>Save Changes</span>
                            )}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default UpdateProfileDialog;
