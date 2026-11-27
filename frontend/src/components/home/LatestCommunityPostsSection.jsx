import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowRight, Heart, Share2, Sparkles, Building2, User } from 'lucide-react';
import { Button } from '../ui/button';
import axios from 'axios';
import { COMMUNITY_API_END_POINT } from '@/utils/constant';

const LatestCommunityPostsSection = () => {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await axios.get(`${COMMUNITY_API_END_POINT}/posts`);
                if (res.data.success) {
                    setPosts(res.data.posts || []);
                }
            } catch (err) {
                console.log("Error loading community posts:", err);
            }
        };
        fetchPosts();
    }, []);

    // Filter hiring and referral posts
    const hiringAndReferrals = posts.filter(p => p.category === 'hiring' || p.category === 'referral').slice(0, 3);
    const displayPosts = hiringAndReferrals.length > 0 ? hiringAndReferrals : posts.slice(0, 3);

    if (displayPosts.length === 0) return null;

    return (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A38C2] mb-1.5">
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>Professional Community</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        Latest Hiring & <span className="text-[#6A38C2]">Referral Updates</span>
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Recent discussions and direct recruitment announcements from our community.
                    </p>
                </div>

                <Link to="/community">
                    <Button variant="ghost" className="text-[#6A38C2] hover:text-[#582cb0] hover:bg-purple-50 font-semibold gap-1 text-sm">
                        <span>Join Discussions</span>
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {displayPosts.map((post) => (
                    <div 
                        key={post._id}
                        className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-center justify-between gap-2 mb-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="h-9 w-9 rounded-full bg-purple-100 text-[#6A38C2] flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden">
                                        {post.author?.profile?.profilePhoto ? (
                                            <img src={post.author.profile.profilePhoto} alt={post.author.fullname} className="h-full w-full object-cover" />
                                        ) : (
                                            <span>{post.author?.fullname?.slice(0, 2)?.toUpperCase() || "US"}</span>
                                        )}
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-xs text-slate-900 truncate">
                                            {post.author?.fullname || "INDEX Member"}
                                        </h4>
                                        <p className="text-[11px] text-slate-400">
                                            {post.author?.profile?.designation || "Professional"}
                                        </p>
                                    </div>
                                </div>

                                <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                                    post.category === 'hiring' 
                                        ? "bg-emerald-100 text-emerald-700" 
                                        : post.category === 'referral' 
                                        ? "bg-purple-100 text-[#6A38C2]" 
                                        : "bg-blue-100 text-blue-700"
                                }`}>
                                    {post.category}
                                </span>
                            </div>

                            <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-3">
                                {post.content}
                            </p>

                            {post.company && (
                                <div className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded-md mb-2">
                                    <Building2 className="h-3 w-3 text-purple-600" />
                                    <span>{post.company}</span>
                                </div>
                            )}
                        </div>

                        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                            <div className="flex items-center gap-4">
                                <span className="flex items-center gap-1">
                                    <Heart className="h-3.5 w-3.5 text-rose-500" />
                                    <span>{post.likes?.length || 0}</span>
                                </span>
                                <span className="flex items-center gap-1">
                                    <MessageSquare className="h-3.5 w-3.5" />
                                    <span>{post.comments?.length || 0}</span>
                                </span>
                            </div>
                            <Link to="/community" className="text-xs font-semibold text-[#6A38C2] hover:underline">
                                View Post →
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default LatestCommunityPostsSection;
