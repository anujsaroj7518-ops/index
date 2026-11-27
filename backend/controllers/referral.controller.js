import { ReferralPost, ReferralRequest } from "../models/referral.models.js";
import { User } from "../models/user.models.js";

// Create referral post (by employee/professional)
export const createReferralPost = async (req, res) => {
    try {
        const { company, jobRole, experienceRequired, availablePositions, eligibility, description, linkedinUrl } = req.body;
        const employeeId = req.id;

        if (!company || !jobRole || !description) {
            return res.status(400).json({
                message: "Company, job role, and description are required.",
                success: false
            });
        }

        const referralPost = await ReferralPost.create({
            employee: employeeId,
            company,
            jobRole,
            experienceRequired: experienceRequired || "Any",
            availablePositions: availablePositions ? Number(availablePositions) : 1,
            eligibility: eligibility || "",
            description,
            linkedinUrl: linkedinUrl || ""
        });

        // Also update user's current company if not already set
        await User.findByIdAndUpdate(employeeId, {
            $set: {
                "profile.currentCompany": company,
                "profile.designation": jobRole
            }
        });

        return res.status(201).json({
            message: "Referral opportunity posted successfully.",
            referralPost,
            success: true
        });
    } catch (error) {
        console.error("Error creating referral post:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Get all referral posts with filters
export const getAllReferralPosts = async (req, res) => {
    try {
        const { keyword, company, role } = req.query;
        const query = { status: "active" };

        if (keyword) {
            query.$or = [
                { company: { $regex: keyword, $options: "i" } },
                { jobRole: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } }
            ];
        }
        if (company) {
            query.company = { $regex: company, $options: "i" };
        }
        if (role) {
            query.jobRole = { $regex: role, $options: "i" };
        }

        const referralPosts = await ReferralPost.find(query)
            .populate({
                path: "employee",
                select: "fullname email profile role isVerified verificationBadge"
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            referralPosts,
            success: true
        });
    } catch (error) {
        console.error("Error getting referral posts:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Get referral posts created by logged in user
export const getMyReferralPosts = async (req, res) => {
    try {
        const employeeId = req.id;
        const referralPosts = await ReferralPost.find({ employee: employeeId })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            referralPosts,
            success: true
        });
    } catch (error) {
        console.error("Error getting user referral posts:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Update status (active/closed) or delete referral post
export const toggleReferralPostStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const employeeId = req.id;

        const post = await ReferralPost.findOne({ _id: id, employee: employeeId });
        if (!post) {
            return res.status(404).json({ message: "Referral post not found or unauthorized.", success: false });
        }

        post.status = post.status === "active" ? "closed" : "active";
        await post.save();

        return res.status(200).json({
            message: `Referral post marked as ${post.status}.`,
            post,
            success: true
        });
    } catch (error) {
        console.error("Error toggling referral post:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Delete referral post
export const deleteReferralPost = async (req, res) => {
    try {
        const { id } = req.params;
        const employeeId = req.id;

        const post = await ReferralPost.findOneAndDelete({ _id: id, employee: employeeId });
        if (!post) {
            return res.status(404).json({ message: "Post not found or unauthorized.", success: false });
        }

        return res.status(200).json({
            message: "Referral post deleted.",
            success: true
        });
    } catch (error) {
        console.error("Error deleting referral post:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Candidate requests referral
export const requestReferral = async (req, res) => {
    try {
        const candidateId = req.id;
        const { referralPostId, personalizedMessage, resumeUrl, portfolioUrl } = req.body;

        if (!referralPostId || !personalizedMessage) {
            return res.status(400).json({
                message: "Referral post ID and personalized message are required.",
                success: false
            });
        }

        const post = await ReferralPost.findById(referralPostId);
        if (!post) {
            return res.status(404).json({ message: "Referral opportunity not found.", success: false });
        }

        if (post.employee.toString() === candidateId) {
            return res.status(400).json({
                message: "You cannot request a referral on your own post.",
                success: false
            });
        }

        const existingRequest = await ReferralRequest.findOne({
            referralPost: referralPostId,
            candidate: candidateId
        });

        if (existingRequest) {
            return res.status(400).json({
                message: "You have already requested a referral for this position.",
                success: false
            });
        }

        // Get candidate details for resume if not passed
        const candidate = await User.findById(candidateId);
        const finalResumeUrl = resumeUrl || candidate?.profile?.resume || "";

        const referralRequest = await ReferralRequest.create({
            referralPost: referralPostId,
            candidate: candidateId,
            employee: post.employee,
            jobRole: post.jobRole,
            company: post.company,
            resumeUrl: finalResumeUrl,
            portfolioUrl: portfolioUrl || candidate?.profile?.linkedin || "",
            personalizedMessage
        });

        return res.status(201).json({
            message: "Referral request submitted successfully.",
            referralRequest,
            success: true
        });
    } catch (error) {
        console.error("Error requesting referral:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Get requests sent by the logged-in candidate
export const getMySentRequests = async (req, res) => {
    try {
        const candidateId = req.id;
        const requests = await ReferralRequest.find({ candidate: candidateId })
            .populate({
                path: "employee",
                select: "fullname email profile isVerified verificationBadge"
            })
            .populate("referralPost")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            requests,
            success: true
        });
    } catch (error) {
        console.error("Error getting sent requests:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Get incoming requests received by the employee
export const getIncomingRequests = async (req, res) => {
    try {
        const employeeId = req.id;
        const requests = await ReferralRequest.find({ employee: employeeId })
            .populate({
                path: "candidate",
                select: "fullname email phoneNumber profile"
            })
            .populate("referralPost")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            requests,
            success: true
        });
    } catch (error) {
        console.error("Error getting incoming requests:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Update request status (accepted / rejected)
export const updateRequestStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status, employeeNote } = req.body;
        const employeeId = req.id;

        if (!["accepted", "rejected"].includes(status)) {
            return res.status(400).json({ message: "Status must be accepted or rejected.", success: false });
        }

        const request = await ReferralRequest.findOne({ _id: id, employee: employeeId });
        if (!request) {
            return res.status(404).json({ message: "Referral request not found or unauthorized.", success: false });
        }

        request.status = status;
        if (employeeNote) request.employeeNote = employeeNote;
        await request.save();

        return res.status(200).json({
            message: `Referral request ${status}.`,
            request,
            success: true
        });
    } catch (error) {
        console.error("Error updating referral request:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};
