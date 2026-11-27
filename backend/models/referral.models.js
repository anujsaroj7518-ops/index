import mongoose from "mongoose";

const referralPostSchema = new mongoose.Schema({
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    company: {
        type: String,
        required: true
    },
    companyRef: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Company"
    },
    jobRole: {
        type: String,
        required: true
    },
    experienceRequired: {
        type: String,
        default: "Any"
    },
    availablePositions: {
        type: Number,
        default: 1
    },
    eligibility: {
        type: String,
        default: ""
    },
    description: {
        type: String,
        required: true
    },
    linkedinUrl: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["active", "closed"],
        default: "active"
    }
}, { timestamps: true });

const referralRequestSchema = new mongoose.Schema({
    referralPost: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ReferralPost",
        required: true
    },
    candidate: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    jobRole: {
        type: String,
        required: true
    },
    company: {
        type: String,
        required: true
    },
    resumeUrl: {
        type: String,
        default: ""
    },
    portfolioUrl: {
        type: String,
        default: ""
    },
    personalizedMessage: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["pending", "accepted", "rejected"],
        default: "pending"
    },
    employeeNote: {
        type: String,
        default: ""
    }
}, { timestamps: true });

export const ReferralPost = mongoose.model("ReferralPost", referralPostSchema);
export const ReferralRequest = mongoose.model("ReferralRequest", referralRequestSchema);
