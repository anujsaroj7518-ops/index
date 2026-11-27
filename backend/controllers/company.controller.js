import { Company } from "../models/company.model.js";
import { Job } from "../models/job.models.js";
import { ReferralPost } from "../models/referral.models.js";
import getDataUri from "../utils/datauri.js";
import cloudinary from "../utils/cloudinary.js";

export const registerCompany = async(req, res) => {
    try {
        const { companyName } = req.body;
        if (!companyName) {
            return res.status(400).json({
                message: "Company name is required.",
                success: false
            });
        }
        let company = await Company.findOne({ name: companyName });
        if (company) {
            return res.status(400).json({
                message: "You can't register same company.",
                success: false
            });
        }
        company = await Company.create({
            name: companyName,
            userId: req.id
        });

        return res.status(201).json({
            message: "Company registered successfully.",
            company,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error.",
            success: false
        });
    }
};

export const getCompany = async(req, res) => {
    try {
        const userId = req.id; // logged in user id
        const companies = await Company.find({ userId });
        if (!companies || companies.length === 0) {
            return res.status(404).json({
                message: "Companies not found.",
                success: false
            });
        }
        return res.status(200).json({
            companies,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error.",
            success: false
        });
    }
};

// get company by id
export const getCompanyById = async(req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById(companyId);
        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }
        return res.status(200).json({
            company,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error.",
            success: false
        });
    }
};

export const updateCompany = async(req, res) => {
    try {
        const { name, description, website, location, industry, careersPage, linkedin, contactEmail } = req.body;

        const file = req.file;
        let logo;
        if (file) {
            const fileUri = getDataUri(file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
            logo = cloudResponse.secure_url;
        }

        const updateData = { name, description, website, location };
        if (industry) updateData.industry = industry;
        if (careersPage) updateData.careersPage = careersPage;
        if (linkedin) updateData.linkedin = linkedin;
        if (contactEmail) updateData.contactEmail = contactEmail;
        if (logo) updateData.logo = logo;

        const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }
        return res.status(200).json({
            message: "Company information updated.",
            company,
            success: true
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server error.",
            success: false
        });
    }
};

// Get all public companies with open job counts
export const getAllCompanies = async (req, res) => {
    try {
        const { search, industry } = req.query;
        const query = {};

        if (search) {
            query.$or = [
                { name: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } }
            ];
        }

        if (industry && industry !== "All") {
            query.industry = { $regex: industry, $options: "i" };
        }

        const companies = await Company.find(query).sort({ createdAt: -1 });

        // Augment with job counts
        const augmentedCompanies = await Promise.all(
            companies.map(async (comp) => {
                const jobCount = await Job.countDocuments({ company: comp._id });
                const referralCount = await ReferralPost.countDocuments({
                    $or: [
                        { company: { $regex: comp.name, $options: "i" } },
                        { companyRef: comp._id }
                    ],
                    status: "active"
                });
                return {
                    ...comp.toObject(),
                    openJobsCount: jobCount,
                    activeReferralsCount: referralCount
                };
            })
        );

        return res.status(200).json({
            companies: augmentedCompanies,
            success: true
        });
    } catch (error) {
        console.error("Error getting all companies:", error);
        return res.status(500).json({
            message: "Server error.",
            success: false
        });
    }
};

// Get single company with its jobs and active referrals
export const getCompanyDetailsWithJobs = async (req, res) => {
    try {
        const companyId = req.params.id;
        const company = await Company.findById(companyId);

        if (!company) {
            return res.status(404).json({
                message: "Company not found.",
                success: false
            });
        }

        const jobs = await Job.find({ company: companyId }).sort({ createdAt: -1 });
        const referrals = await ReferralPost.find({
            $or: [
                { company: { $regex: company.name, $options: "i" } },
                { companyRef: companyId }
            ],
            status: "active"
        }).populate({
            path: "employee",
            select: "fullname email profile role isVerified verificationBadge"
        });

        return res.status(200).json({
            company,
            jobs,
            referrals,
            success: true
        });
    } catch (error) {
        console.error("Error getting company details:", error);
        return res.status(500).json({
            message: "Server error.",
            success: false
        });
    }
};