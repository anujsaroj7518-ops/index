import { CommunityPost } from "../models/community.models.js";

// Create community post
export const createPost = async (req, res) => {
    try {
        const { category, content, company, jobTitle, mediaUrl } = req.body;
        const authorId = req.id;

        if (!content || !content.trim()) {
            return res.status(400).json({
                message: "Post content cannot be empty.",
                success: false
            });
        }

        const validCategories = ["hiring", "referral", "jobseeker", "general"];
        const selectedCategory = validCategories.includes(category) ? category : "general";

        const post = await CommunityPost.create({
            author: authorId,
            category: selectedCategory,
            content: content.trim(),
            company: company || "",
            jobTitle: jobTitle || "",
            mediaUrl: mediaUrl || ""
        });

        const populatedPost = await CommunityPost.findById(post._id).populate({
            path: "author",
            select: "fullname email profile role isVerified verificationBadge"
        });

        return res.status(201).json({
            message: "Post published to community.",
            post: populatedPost,
            success: true
        });
    } catch (error) {
        console.error("Error creating community post:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Get all community posts with filters
export const getAllPosts = async (req, res) => {
    try {
        const { category, search } = req.query;
        const query = {};

        if (category && category !== "all") {
            query.category = category;
        }

        if (search) {
            query.$or = [
                { content: { $regex: search, $options: "i" } },
                { company: { $regex: search, $options: "i" } },
                { jobTitle: { $regex: search, $options: "i" } }
            ];
        }

        const posts = await CommunityPost.find(query)
            .populate({
                path: "author",
                select: "fullname email profile role isVerified verificationBadge"
            })
            .populate({
                path: "comments.user",
                select: "fullname profile"
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            posts,
            success: true
        });
    } catch (error) {
        console.error("Error getting community posts:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Toggle like / unlike post
export const toggleLikePost = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.id;

        const post = await CommunityPost.findById(id);
        if (!post) {
            return res.status(404).json({ message: "Post not found.", success: false });
        }

        const isLiked = post.likes.includes(userId);
        if (isLiked) {
            post.likes = post.likes.filter((likedId) => likedId.toString() !== userId);
        } else {
            post.likes.push(userId);
        }

        await post.save();

        return res.status(200).json({
            message: isLiked ? "Post unliked." : "Post liked.",
            likesCount: post.likes.length,
            isLiked: !isLiked,
            success: true
        });
    } catch (error) {
        console.error("Error toggling like:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Add comment to post
export const addComment = async (req, res) => {
    try {
        const { id } = req.params;
        const { text } = req.body;
        const userId = req.id;

        if (!text || !text.trim()) {
            return res.status(400).json({ message: "Comment text is required.", success: false });
        }

        const post = await CommunityPost.findById(id);
        if (!post) {
            return res.status(404).json({ message: "Post not found.", success: false });
        }

        post.comments.push({
            user: userId,
            text: text.trim(),
            createdAt: new Date()
        });

        await post.save();

        const updatedPost = await CommunityPost.findById(id)
            .populate({
                path: "author",
                select: "fullname email profile role isVerified verificationBadge"
            })
            .populate({
                path: "comments.user",
                select: "fullname profile"
            });

        return res.status(200).json({
            message: "Comment added.",
            post: updatedPost,
            success: true
        });
    } catch (error) {
        console.error("Error adding comment:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Toggle save / bookmark post
export const toggleSavePost = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.id;

        const post = await CommunityPost.findById(id);
        if (!post) {
            return res.status(404).json({ message: "Post not found.", success: false });
        }

        const isSaved = post.savedBy.includes(userId);
        if (isSaved) {
            post.savedBy = post.savedBy.filter((uid) => uid.toString() !== userId);
        } else {
            post.savedBy.push(userId);
        }

        await post.save();

        return res.status(200).json({
            message: isSaved ? "Removed from bookmarks." : "Post bookmarked.",
            isSaved: !isSaved,
            success: true
        });
    } catch (error) {
        console.error("Error toggling bookmark:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Delete post (author only)
export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.id;

        const post = await CommunityPost.findOne({ _id: id, author: userId });
        if (!post) {
            return res.status(404).json({ message: "Post not found or unauthorized.", success: false });
        }

        await CommunityPost.findByIdAndDelete(id);

        return res.status(200).json({
            message: "Post deleted successfully.",
            success: true
        });
    } catch (error) {
        console.error("Error deleting post:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};
