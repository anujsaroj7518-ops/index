import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
    },
    website: {
        type: String
    },
    location: {
        type: String
    },
    industry: {
        type: String,
        default: "Technology"
    },
    careersPage: {
        type: String,
        default: ""
    },
    linkedin: {
        type: String,
        default: ""
    },
    contactEmail: {
        type: String,
        default: ""
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    logo: {
        type: String // URL to company logo
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

export const Company = mongoose.model("Company", companySchema);