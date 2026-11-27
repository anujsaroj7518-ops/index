import React, { useState } from 'react';
import Navbar from './shared/Navbar';
import Footer from './Footer';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
    Mail, 
    Phone, 
    Pen, 
    Briefcase, 
    Building2, 
    CheckCircle2, 
    FileText, 
    ExternalLink, 
    Sparkles, 
    ShieldCheck 
} from 'lucide-react';

const LinkedinIcon = (props) => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);

const GithubIcon = (props) => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
);
import AppliedJobTable from './AppliedJobTable';
import UpdateProfileDialog from './UpdateProfileDialog';
import { useSelector } from 'react-redux';
import useGetAppliedJobs from '@/hooks/useGetAppliedJobs';
import { Link } from 'react-router-dom';

const Profile = () => {
    useGetAppliedJobs();
    const [open, setOpen] = useState(false);
    const { user } = useSelector(store => store.auth);

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />

            <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-6">
                
                {/* Profile Card Header */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-6 pb-6 border-b border-slate-100">
                        <div className="flex items-start gap-5">
                            <Avatar className="h-20 w-20 border-2 border-purple-100 shadow-sm shrink-0">
                                <AvatarImage src={user?.profile?.profilePhoto} alt={user?.fullname} />
                                <AvatarFallback className="bg-purple-100 text-[#6A38C2] font-black text-2xl">
                                    {user?.fullname?.slice(0, 2)?.toUpperCase() || "US"}
                                </AvatarFallback>
                            </Avatar>

                            <div>
                                <div className="flex items-center gap-2">
                                    <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                                        {user?.fullname}
                                    </h1>
                                    {(user?.isVerified || user?.isCompanyEmailVerified) && (
                                        <CheckCircle2 className="h-5 w-5 text-emerald-500 fill-emerald-100 shrink-0" title="Verified Member" />
                                    )}
                                </div>

                                <p className="text-xs text-slate-500 mt-0.5">
                                    {user?.profile?.designation || "Candidate"} {user?.profile?.currentCompany && `@ ${user.profile.currentCompany}`}
                                </p>

                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                    <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full bg-purple-100 text-[#6A38C2]">
                                        Role: {user?.role === 'student' ? 'Job Seeker' : user?.role}
                                    </span>
                                    {user?.isVerified && (
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1">
                                            <ShieldCheck className="h-3 w-3" />
                                            <span>Verified Professional</span>
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <Button 
                            onClick={() => setOpen(true)} 
                            variant="outline" 
                            className="rounded-xl border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold gap-1.5 h-9"
                        >
                            <Pen className="h-3.5 w-3.5" />
                            <span>Edit Profile</span>
                        </Button>
                    </div>

                    {/* Bio & Details */}
                    <div className="py-5 space-y-4 text-xs">
                        {user?.profile?.bio && (
                            <div>
                                <span className="font-bold uppercase tracking-wider text-[10px] text-slate-400 block mb-1">About</span>
                                <p className="text-slate-700 leading-relaxed max-w-2xl">{user?.profile?.bio}</p>
                            </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
                            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center gap-2.5">
                                <Mail className="h-4 w-4 text-slate-400" />
                                <div className="min-w-0">
                                    <span className="text-[10px] text-slate-400 block">Email</span>
                                    <span className="font-semibold text-slate-800 truncate block">{user?.email}</span>
                                </div>
                            </div>

                            <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 flex items-center gap-2.5">
                                <Phone className="h-4 w-4 text-slate-400" />
                                <div className="min-w-0">
                                    <span className="text-[10px] text-slate-400 block">Phone</span>
                                    <span className="font-semibold text-slate-800 truncate block">{user?.phoneNumber || "Not set"}</span>
                                </div>
                            </div>

                            {user?.profile?.linkedin && (
                                <a 
                                    href={user.profile.linkedin.startsWith("http") ? user.profile.linkedin : `https://${user.profile.linkedin}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-slate-50 hover:bg-purple-50 p-3 rounded-2xl border border-slate-100 flex items-center gap-2.5 transition-colors"
                                >
                                    <LinkedinIcon className="h-4 w-4 text-blue-600" />
                                    <div className="min-w-0">
                                        <span className="text-[10px] text-slate-400 block">LinkedIn</span>
                                        <span className="font-semibold text-slate-800 truncate block">View Profile</span>
                                    </div>
                                </a>
                            )}

                            {user?.profile?.github && (
                                <a 
                                    href={user.profile.github.startsWith("http") ? user.profile.github : `https://${user.profile.github}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-slate-50 hover:bg-purple-50 p-3 rounded-2xl border border-slate-100 flex items-center gap-2.5 transition-colors"
                                >
                                    <GithubIcon className="h-4 w-4 text-slate-800" />
                                    <div className="min-w-0">
                                        <span className="text-[10px] text-slate-400 block">GitHub / Code</span>
                                        <span className="font-semibold text-slate-800 truncate block">View Repos</span>
                                    </div>
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Skills list */}
                    <div className="pt-4 border-t border-slate-100">
                        <span className="font-bold uppercase tracking-wider text-[10px] text-slate-400 block mb-2">Technical Skills</span>
                        <div className="flex flex-wrap gap-1.5">
                            {!user?.profile?.skills || user?.profile?.skills?.length === 0 ? (
                                <span className="text-xs text-slate-400">No skills added yet. Click 'Edit Profile' to add.</span>
                            ) : (
                                user.profile.skills.map((skill, index) => (
                                    <span key={index} className="px-3 py-1 bg-purple-50 text-[#6A38C2] font-semibold rounded-xl text-xs">
                                        {skill}
                                    </span>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Resume download / view */}
                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                        <div>
                            <span className="font-bold uppercase tracking-wider text-[10px] text-slate-400 block">Resume File</span>
                            <span className="text-xs text-slate-600 font-medium">
                                {user?.profile?.resumeOriginalName || (user?.profile?.resume ? "Uploaded Resume" : "No resume uploaded yet")}
                            </span>
                        </div>

                        {user?.profile?.resume && (
                            <a
                                href={user.profile.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 text-[#6A38C2] hover:bg-purple-100 font-semibold text-xs transition-colors"
                            >
                                <FileText className="h-3.5 w-3.5" />
                                <span>Preview Resume</span>
                                <ExternalLink className="h-3 w-3" />
                            </a>
                        )}
                    </div>
                </div>

                {/* Applied Jobs Section */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-8 shadow-xs">
                    <h2 className="text-base font-extrabold text-slate-900 mb-4">
                        Applied Opportunities
                    </h2>
                    <AppliedJobTable />
                </div>

            </main>

            <UpdateProfileDialog open={open} setOpen={setOpen} />
            <Footer />
        </div>
    );
};

export default Profile;
