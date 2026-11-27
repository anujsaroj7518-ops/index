import React, { useState } from 'react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';
import { 
    Heart, 
    MessageSquare, 
    Bookmark, 
    Share2, 
    Trash2, 
    CheckCircle2, 
    Building2, 
    Briefcase,
    Send,
    Loader2
} from 'lucide-react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { COMMUNITY_API_END_POINT } from '@/utils/constant';
import { toast } from 'sonner';

const PostCard = ({ post, onPostDeleted }) => {
    const { user } = useSelector(store => store.auth);

    const isInitiallyLiked = post.likes?.some(id => (typeof id === 'string' ? id : id?._id) === user?._id);
    const isInitiallySaved = post.savedBy?.some(id => (typeof id === 'string' ? id : id?._id) === user?._id);

    const [liked, setLiked] = useState(Boolean(isInitiallyLiked));
    const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
    const [saved, setSaved] = useState(Boolean(isInitiallySaved));
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [comments, setComments] = useState(post.comments || []);
    const [commenting, setCommenting] = useState(false);
    const [deleting, setDeleting] = useState(false);

    const author = post.author;
    const isAuthor = user?._id && (author?._id === user?._id || author === user?._id);

    const handleLike = async () => {
        if (!user) {
            toast.error("Please login to like posts.");
            return;
        }

        try {
            const res = await axios.patch(
                `${COMMUNITY_API_END_POINT}/post/like/${post._id}`,
                {},
                { withCredentials: true }
            );
            if (res.data.success) {
                setLiked(res.data.isLiked);
                setLikesCount(res.data.likesCount);
            }
        } catch (error) {
            console.error("Like error:", error);
        }
    };

    const handleSave = async () => {
        if (!user) {
            toast.error("Please login to bookmark posts.");
            return;
        }

        try {
            const res = await axios.patch(
                `${COMMUNITY_API_END_POINT}/post/save/${post._id}`,
                {},
                { withCredentials: true }
            );
            if (res.data.success) {
                setSaved(res.data.isSaved);
                toast.success(res.data.message);
            }
        } catch (error) {
            console.error("Bookmark error:", error);
        }
    };

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            toast.error("Please login to comment.");
            return;
        }
        if (!commentText.trim()) return;

        try {
            setCommenting(true);
            const res = await axios.post(
                `${COMMUNITY_API_END_POINT}/post/comment/${post._id}`,
                { text: commentText.trim() },
                { withCredentials: true }
            );
            if (res.data.success) {
                setComments(res.data.post.comments || []);
                setCommentText('');
                toast.success("Comment added.");
            }
        } catch (error) {
            console.error("Comment error:", error);
            toast.error("Failed to add comment.");
        } finally {
            setCommenting(false);
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this post?")) return;

        try {
            setDeleting(true);
            const res = await axios.delete(
                `${COMMUNITY_API_END_POINT}/post/delete/${post._id}`,
                { withCredentials: true }
            );
            if (res.data.success) {
                toast.success("Post deleted.");
                if (onPostDeleted) onPostDeleted(post._id);
            }
        } catch (error) {
            console.error("Delete error:", error);
            toast.error(error.response?.data?.message || "Failed to delete post.");
        } finally {
            setDeleting(false);
        }
    };

    const handleShare = () => {
        const url = window.location.href;
        navigator.clipboard.writeText(url);
        toast.success("Post link copied to clipboard!");
    };

    const getCategoryBadge = (cat) => {
        switch (cat) {
            case "hiring":
                return <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">Hiring</span>;
            case "referral":
                return <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-purple-100 text-[#6A38C2]">Referral Offer</span>;
            case "jobseeker":
                return <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-100 text-blue-800">Seeking Opportunity</span>;
            default:
                return <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">Discussion</span>;
        }
    };

    const timeAgo = (dateStr) => {
        if (!dateStr) return "Recently";
        const date = new Date(dateStr);
        const diffMs = new Date() - date;
        const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
        if (diffHours < 1) return "Just now";
        if (diffHours < 24) return `${diffHours}h ago`;
        const diffDays = Math.floor(diffHours / 24);
        return `${diffDays}d ago`;
    };

    return (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-6 shadow-xs hover:border-purple-200 transition-all">
            {/* Header: Author info, category badge, delete option */}
            <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                    <Avatar className="h-11 w-11 border border-purple-100 shrink-0">
                        <AvatarImage src={author?.profile?.profilePhoto} alt={author?.fullname} />
                        <AvatarFallback className="bg-purple-100 text-[#6A38C2] font-bold text-xs">
                            {author?.fullname?.slice(0, 2)?.toUpperCase() || "US"}
                        </AvatarFallback>
                    </Avatar>

                    <div>
                        <div className="flex items-center gap-1.5">
                            <h3 className="font-bold text-sm text-slate-900">
                                {author?.fullname || "INDEX Professional"}
                            </h3>
                            {(author?.isVerified || author?.isCompanyEmailVerified) && (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 fill-emerald-100 shrink-0" title="Verified Member" />
                            )}
                        </div>
                        <p className="text-xs text-slate-500">
                            {author?.profile?.designation || "Member"} {author?.profile?.currentCompany && `@ ${author.profile.currentCompany}`} • {timeAgo(post.createdAt)}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {getCategoryBadge(post.category)}
                    {isAuthor && (
                        <button
                            onClick={handleDelete}
                            disabled={deleting}
                            className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                            title="Delete Post"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Post Tags if available */}
            {(post.company || post.jobTitle) && (
                <div className="flex flex-wrap items-center gap-2 mb-3">
                    {post.company && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-lg">
                            <Building2 className="h-3 w-3 text-[#6A38C2]" />
                            <span>{post.company}</span>
                        </span>
                    )}
                    {post.jobTitle && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-lg">
                            <Briefcase className="h-3 w-3 text-[#6A38C2]" />
                            <span>{post.jobTitle}</span>
                        </span>
                    )}
                </div>
            )}

            {/* Post Body Content */}
            <div className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line mb-4 font-normal">
                {post.content}
            </div>

            {/* Engagement Counts & Actions Bar */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 sm:gap-3">
                    {/* Like button */}
                    <button
                        onClick={handleLike}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                            liked 
                                ? "text-rose-600 bg-rose-50 font-semibold" 
                                : "text-slate-600 hover:bg-slate-50 hover:text-rose-600"
                        }`}
                    >
                        <Heart className={`h-4 w-4 ${liked ? "fill-rose-600" : ""}`} />
                        <span>{likesCount}</span>
                    </button>

                    {/* Comment button */}
                    <button
                        onClick={() => setShowComments(!showComments)}
                        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-[#6A38C2] transition-colors cursor-pointer"
                    >
                        <MessageSquare className="h-4 w-4" />
                        <span>{comments.length} Comments</span>
                    </button>
                </div>

                <div className="flex items-center gap-1">
                    {/* Bookmark */}
                    <button
                        onClick={handleSave}
                        className={`p-1.5 rounded-xl transition-colors cursor-pointer ${
                            saved ? "text-[#6A38C2] bg-purple-50" : "text-slate-400 hover:text-slate-600"
                        }`}
                        title="Bookmark"
                    >
                        <Bookmark className={`h-4 w-4 ${saved ? "fill-[#6A38C2]" : ""}`} />
                    </button>

                    {/* Share */}
                    <button
                        onClick={handleShare}
                        className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
                        title="Share Post"
                    >
                        <Share2 className="h-4 w-4" />
                    </button>
                </div>
            </div>

            {/* Comments Drawer */}
            {showComments && (
                <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                    {/* Comment form */}
                    <form onSubmit={handleCommentSubmit} className="flex items-center gap-2">
                        <input
                            type="text"
                            placeholder="Add your perspective or inquiry..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            className="flex-1 text-xs px-3.5 py-2 bg-slate-50 rounded-xl border border-slate-200 outline-none focus:border-[#6A38C2] focus:bg-white transition-all"
                        />
                        <Button
                            type="submit"
                            size="sm"
                            disabled={commenting || !commentText.trim()}
                            className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs rounded-xl h-8 px-3"
                        >
                            {commenting ? <Loader2 className="h-3 w-3 animate-spin" /> : "Reply"}
                        </Button>
                    </form>

                    {/* Comments list */}
                    {comments.length === 0 ? (
                        <p className="text-[11px] text-slate-400 py-1 text-center">No comments yet. Be the first to reply!</p>
                    ) : (
                        <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                            {comments.map((comm, idx) => (
                                <div key={idx} className="bg-slate-50/80 p-2.5 rounded-2xl border border-slate-100 flex items-start gap-2.5 text-xs">
                                    <Avatar className="h-6 w-6 mt-0.5">
                                        <AvatarImage src={comm.user?.profile?.profilePhoto} />
                                        <AvatarFallback className="text-[10px] bg-purple-100 text-[#6A38C2]">
                                            {comm.user?.fullname?.slice(0, 2)?.toUpperCase() || "US"}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <span className="font-bold text-slate-900 mr-2 text-[11px]">
                                            {comm.user?.fullname || "Member"}
                                        </span>
                                        <p className="text-slate-600 mt-0.5 leading-relaxed">{comm.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PostCard;
