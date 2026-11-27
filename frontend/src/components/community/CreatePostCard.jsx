import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { COMMUNITY_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';
import { Briefcase, Users, User, Send, Loader2, Sparkles, Building2 } from 'lucide-react';

const CreatePostCard = ({ onPostCreated }) => {
    const { user } = useSelector(store => store.auth);
    const [content, setContent] = useState('');
    const [category, setCategory] = useState('hiring');
    const [company, setCompany] = useState(user?.profile?.currentCompany || '');
    const [jobTitle, setJobTitle] = useState(user?.profile?.designation || '');
    const [showExtra, setShowExtra] = useState(false);
    const [loading, setLoading] = useState(false);

    const categories = [
        { id: 'hiring', label: 'Hiring Post', icon: Briefcase, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
        { id: 'referral', label: 'Referral Post', icon: Users, color: 'text-[#6A38C2] bg-purple-50 border-purple-200' },
        { id: 'jobseeker', label: 'Job Seeker', icon: User, color: 'text-blue-700 bg-blue-50 border-blue-200' },
        { id: 'general', label: 'General', icon: Sparkles, color: 'text-slate-700 bg-slate-50 border-slate-200' },
    ];

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!user) {
            toast.error("Please login to post in the community.");
            return;
        }

        if (!content.trim()) {
            toast.error("Please write something to share.");
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(
                `${COMMUNITY_API_END_POINT}/post/create`,
                {
                    content,
                    category,
                    company,
                    jobTitle
                },
                { withCredentials: true }
            );

            if (res.data.success) {
                toast.success("Post shared with the INDEX community!");
                setContent('');
                setShowExtra(false);
                if (onPostCreated) onPostCreated();
            }
        } catch (error) {
            console.error("Create post error:", error);
            toast.error(error.response?.data?.message || "Failed to publish post.");
        } finally {
            setLoading(false);
        }
    };

    if (!user) {
        return (
            <div className="bg-white rounded-3xl border border-slate-200/90 p-6 text-center shadow-xs">
                <Sparkles className="h-8 w-8 text-[#6A38C2] mx-auto mb-2" />
                <h3 className="font-bold text-slate-800 text-sm">Join the INDEX Professional Network</h3>
                <p className="text-xs text-slate-500 mt-1 mb-4">
                    Sign in to publish hiring announcements, offer referrals, or connect with recruiters.
                </p>
                <a href="#/login">
                    <Button className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl px-5 h-9">
                        Sign In to Post
                    </Button>
                </a>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs">
            <div className="flex items-start gap-3 mb-4">
                <Avatar className="h-10 w-10 border border-purple-100 shrink-0">
                    <AvatarImage src={user?.profile?.profilePhoto} alt={user?.fullname} />
                    <AvatarFallback className="bg-purple-100 text-[#6A38C2] font-bold text-xs">
                        {user?.fullname?.slice(0, 2)?.toUpperCase() || "US"}
                    </AvatarFallback>
                </Avatar>

                <div className="flex-1">
                    <textarea
                        rows={showExtra ? 3 : 2}
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        onFocus={() => setShowExtra(true)}
                        placeholder={`Share an opportunity, referral slot, or job search update, ${user?.fullname?.split(" ")[0]}...`}
                        className="w-full text-xs sm:text-sm p-3 bg-slate-50/80 rounded-2xl border border-slate-200 outline-none focus:border-[#6A38C2] focus:bg-white resize-none transition-all leading-relaxed"
                    />
                </div>
            </div>

            {/* Category selection */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="text-[11px] font-semibold text-slate-400 mr-1">Category:</span>
                {categories.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = category === cat.id;
                    return (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => {
                                setCategory(cat.id);
                                setShowExtra(true);
                            }}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                isSelected 
                                    ? cat.color + " shadow-xs ring-1 ring-purple-300" 
                                    : "border-slate-200 text-slate-500 hover:bg-slate-50"
                            }`}
                        >
                            <Icon className="h-3 w-3" />
                            <span>{cat.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Extra company/role tags if expanded */}
            {showExtra && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 p-3 bg-purple-50/40 rounded-2xl border border-purple-100/60">
                    <div>
                        <input
                            type="text"
                            placeholder="Company (e.g. Microsoft, Startup)"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="w-full text-xs px-3 py-2 bg-white rounded-xl border border-slate-200 outline-none focus:border-[#6A38C2]"
                        />
                    </div>
                    <div>
                        <input
                            type="text"
                            placeholder="Target Role (e.g. MERN Developer)"
                            value={jobTitle}
                            onChange={(e) => setJobTitle(e.target.value)}
                            className="w-full text-xs px-3 py-2 bg-white rounded-xl border border-slate-200 outline-none focus:border-[#6A38C2]"
                        />
                    </div>
                </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-400">
                    Reach verified professionals across INDEX
                </span>

                <Button
                    onClick={handleSubmit}
                    disabled={loading || !content.trim()}
                    className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl h-9 px-5 gap-1.5 shadow-sm shadow-purple-500/20"
                >
                    {loading ? (
                        <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            <span>Publishing...</span>
                        </>
                    ) : (
                        <>
                            <Send className="h-3.5 w-3.5" />
                            <span>Publish Post</span>
                        </>
                    )}
                </Button>
            </div>
        </div>
    );
};

export default CreatePostCard;
