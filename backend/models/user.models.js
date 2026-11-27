import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    phoneNumber: {
        type: Number,
        required: true
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['student', 'jobseeker', 'employee', 'recruiter', 'admin'],
        default: 'jobseeker',
        required: true
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verificationBadge: {
        type: String,
        enum: ['none', 'verified_employee', 'verified_recruiter', 'verified_company', 'admin'],
        default: 'none'
    },
    companyEmail: {
        type: String,
        default: ""
    },
    isCompanyEmailVerified: {
        type: Boolean,
        default: false
    },
    profile: {
        bio: { type: String, default: "" },
        skills: [{ type: String }],
        resume: { type: String, default: "" }, // URL to resume file
        resumeOriginalName: { type: String, default: "" },
        company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company' },
        currentCompany: { type: String, default: "" },
        designation: { type: String, default: "" },
        experienceYears: { type: Number, default: 0 },
        linkedin: { type: String, default: "" },
        github: { type: String, default: "" },
        savedJobs: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Job' }],
        profilePhoto: {
            type: String,
            default: ""
        }
    },
}, { timestamps: true });
export const User = mongoose.model('User', userSchema);