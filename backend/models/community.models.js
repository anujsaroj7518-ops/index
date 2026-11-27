import mongoose from "mongoose";

const communityPostSchema = new mongoose.Schema({
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    category: {
        type: String,
        enum: ["hiring", "referral", "jobseeker", "general"],
        default: "general",
        required: true
    },
    content: {
        type: String,
        required: true
    },
    company: {
        type: String,
        default: ""
    },
    jobTitle: {
        type: String,
        default: ""
    },
    mediaUrl: {
        type: String,
        default: ""
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    comments: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },
        text: {
            type: String,
            required: true
        },
        createdAt: {
            type: Date,
            default: Date.now
        }
    }],
    savedBy: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
}, { timestamps: true });

export const CommunityPost = mongoose.model("CommunityPost", communityPostSchema);
