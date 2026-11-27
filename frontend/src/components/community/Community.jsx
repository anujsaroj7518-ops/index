import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import Footer from '../Footer';
import CreatePostCard from './CreatePostCard';
import PostCard from './PostCard';
import { Button } from '../ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { 
    MessageSquare, 
    Search, 
    Sparkles, 
    Briefcase, 
    Users, 
    User, 
    ShieldCheck, 
    CheckCircle2, 
    TrendingUp,
    Loader2 
} from 'lucide-react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { COMMUNITY_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';

const Community = () => {
    const { user } = useSelector(store => store.auth);
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');

    const fetchPosts = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`${COMMUNITY_API_END_POINT}/posts`, {
                params: {
                    category: selectedCategory !== 'all' ? selectedCategory : undefined,
                    search: searchQuery || undefined
                }
            });
            if (res.data.success) {
                setPosts(res.data.posts || []);
            }
        } catch (error) {
            console.error("Error fetching community posts:", error);
            toast.error("Failed to fetch community feed");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, [selectedCategory]);

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        fetchPosts();
    };

    const handlePostDeleted = (deletedId) => {
        setPosts(posts.filter(p => p._id !== deletedId));
    };

    const filterTabs = [
        { id: 'all', label: 'All Updates', icon: Sparkles },
        { id: 'hiring', label: 'Hiring Posts', icon: Briefcase },
        { id: 'referral', label: 'Referral Posts', icon: Users },
        { id: 'jobseeker', label: 'Job Seekers', icon: User },
    ];

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                
                {/* Community Header Banner */}
                <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-purple-950/10 mb-8">
                    <div className="relative max-w-2xl space-y-2">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-200">
                            <MessageSquare className="h-3.5 w-3.5" />
                            <span>INDEX Professional Network</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                            Community Feed & Opportunities
                        </h1>
                        <p className="text-purple-100 text-xs sm:text-sm leading-relaxed max-w-xl">
                            Share job opportunities, ask for referrals, announce hiring needs, and build authentic connections with verified professionals.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    
                    {/* Left Sidebar: User profile snapshot */}
                    <div className="hidden lg:block lg:col-span-1 space-y-5">
                        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs text-center">
                            <Avatar className="h-16 w-16 mx-auto mb-3 border-2 border-purple-100 shadow-xs">
                                <AvatarImage src={user?.profile?.profilePhoto} />
                                <AvatarFallback className="bg-purple-100 text-[#6A38C2] font-black">
                                    {user?.fullname?.slice(0, 2)?.toUpperCase() || "US"}
                                </AvatarFallback>
                            </Avatar>

                            <h3 className="font-bold text-sm text-slate-900">
                                {user?.fullname || "Guest Professional"}
                            </h3>
                            <p className="text-xs text-slate-500 mt-0.5">
                                {user?.profile?.designation || (user ? "INDEX Member" : "Explore community")}
                            </p>

                            {user && (
                                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-around text-xs">
                                    <div>
                                        <span className="block font-bold text-slate-900">{user?.profile?.skills?.length || 0}</span>
                                        <span className="text-[10px] text-slate-400">Skills</span>
                                    </div>
                                    <div className="h-6 w-[1px] bg-slate-100"></div>
                                    <div>
                                        <span className="block font-bold text-[#6A38C2]">{user?.role === 'student' ? 'Seeker' : user?.role || 'Member'}</span>
                                        <span className="text-[10px] text-slate-400">Status</span>
                                    </div>
                                </div>
                            )}

                            {!user ? (
                                <Link to="/login" className="block mt-4">
                                    <Button size="sm" className="w-full bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs rounded-xl">
                                        Log in
                                    </Button>
                                </Link>
                            ) : (
                                <Link to="/profile" className="block mt-4">
                                    <Button size="sm" variant="outline" className="w-full text-xs rounded-xl border-slate-200 text-slate-700">
                                        View Profile
                                    </Button>
                                </Link>
                            )}
                        </div>

                        {/* Quick Guidelines Card */}
                        <div className="bg-purple-50/50 rounded-3xl border border-purple-100/70 p-5 space-y-2 text-xs">
                            <span className="font-bold text-[#6A38C2] flex items-center gap-1.5">
                                <ShieldCheck className="h-4 w-4" /> Community Guidelines
                            </span>
                            <p className="text-slate-600 leading-relaxed text-[11px]">
                                • Be respectful and constructive. <br />
                                • Tag roles and company names accurately. <br />
                                • Do not spam duplicate hiring requests.
                            </p>
                        </div>
                    </div>

                    {/* Main Middle Feed */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Create Post */}
                        <CreatePostCard onPostCreated={fetchPosts} />

                        {/* Filter Tabs Bar */}
                        <div className="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200/90 shadow-xs">
                            {filterTabs.map((tab) => {
                                const Icon = tab.icon;
                                const isActive = selectedCategory === tab.id;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setSelectedCategory(tab.id)}
                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                            isActive
                                                ? "bg-[#6A38C2] text-white shadow-xs"
                                                : "text-slate-600 hover:bg-slate-50"
                                        }`}
                                    >
                                        <Icon className="h-3.5 w-3.5" />
                                        <span>{tab.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Search in Feed */}
                        <form onSubmit={handleSearchSubmit} className="relative">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search community discussions..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-10 pr-20 py-2.5 bg-white rounded-2xl text-xs border border-slate-200 outline-none focus:border-[#6A38C2] shadow-xs"
                            />
                            <button
                                type="submit"
                                className="absolute right-2 top-1/2 -translate-y-1/2 px-3 py-1 bg-purple-50 text-[#6A38C2] hover:bg-purple-100 font-semibold rounded-lg text-xs"
                            >
                                Search
                            </button>
                        </form>

                        {/* Posts List */}
                        {loading ? (
                            <div className="py-16 text-center">
                                <Loader2 className="h-8 w-8 text-[#6A38C2] animate-spin mx-auto mb-3" />
                                <p className="text-xs text-slate-500">Loading community updates...</p>
                            </div>
                        ) : posts.length === 0 ? (
                            <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-12 text-center shadow-xs">
                                <MessageSquare className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                                <h3 className="font-bold text-slate-800 text-sm">No Posts in this Category</h3>
                                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                                    Be the first one to share an opportunity, ask for advice, or post a referral.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {posts.map((post) => (
                                    <PostCard
                                        key={post._id}
                                        post={post}
                                        onPostDeleted={handlePostDeleted}
                                    />
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Sidebar: Referral & AI Assistant Spotlight */}
                    <div className="hidden lg:block lg:col-span-1 space-y-5">
                        {/* Referral Marketplace Widget */}
                        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 shadow-xs space-y-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#6A38C2] flex items-center gap-1.5">
                                <Users className="h-4 w-4" /> Referral Spotlight
                            </span>
                            <h4 className="font-bold text-sm text-slate-900 leading-snug">
                                Need an Employee Referral?
                            </h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Explore employees working at Google, Microsoft, Amazon and more willing to refer candidates.
                            </p>
                            <Link to="/referrals" className="block pt-1">
                                <Button size="sm" className="w-full bg-purple-50 hover:bg-purple-100 text-[#6A38C2] font-semibold text-xs rounded-xl h-8">
                                    Browse Referrals →
                                </Button>
                            </Link>
                        </div>

                        {/* AI Cold Outreach Widget */}
                        <div className="bg-gradient-to-br from-purple-50 via-indigo-50/50 to-white rounded-3xl border border-purple-200/70 p-5 shadow-xs space-y-3">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#6A38C2] flex items-center gap-1.5">
                                <Sparkles className="h-4 w-4" /> AI Cold Outreach
                            </span>
                            <h4 className="font-bold text-sm text-slate-900 leading-snug">
                                Contact Recruiters Like a Pro
                            </h4>
                            <p className="text-xs text-slate-500 leading-relaxed">
                                Generate personalized referral request and outreach emails in 5 seconds.
                            </p>
                            <Link to="/cold-email" className="block pt-1">
                                <Button size="sm" className="w-full bg-[#6A38C2] hover:bg-[#582cb0] text-white font-semibold text-xs rounded-xl h-8">
                                    Try AI Email Tool
                                </Button>
                            </Link>
                        </div>
                    </div>

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Community;
