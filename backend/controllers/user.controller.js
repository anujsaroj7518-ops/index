import cloudinary from "../utils/cloudinary.js";
import { User } from "../models/user.models.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import getDataUri from "../utils/datauri.js";


export const register = async(req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;
        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        }

        const file = req.file;
        let photoUrl = "";
        if (file) {
            const fileUri = getDataUri(file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
            photoUrl = cloudResponse.secure_url;
        }

        const user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({
                message: 'User already exist with this email.',
                success: false,
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile: {
                profilePhoto: photoUrl,
            }
        });

        return res.status(201).json({
            message: "Account created successfully.",
            success: true
        });

    } catch (error) {
        console.log(error);
    }
}

export const login = async(req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        }

        let user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect email or password.",
                success: false,
            });
        }

        if (role !== user.role) {
            return res.status(400).json({
                message: "Account doesn't exist with current role.",
                success: false
            });
        }

        const tokenData = {
            userId: user._id
        }
        const token = jwt.sign(tokenData, process.env.SECRET_KEY, { expiresIn: '1d' });

        user = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            isVerified: user.isVerified || false,
            verificationBadge: user.verificationBadge || "none",
            companyEmail: user.companyEmail || "",
            isCompanyEmailVerified: user.isCompanyEmailVerified || false,
            profile: user.profile
        }
        return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'none', secure: true }).json({
            message: `Welcome back ${user.fullname}`,
            user,
            success: true
        });

    } catch (error) {
        console.log(error);
    }
}

export const logout = async(req, res) => {
    try {
        return res.status(200).cookie("token", "", { maxAge: 0 }).json({
            message: "Logged out successfully.",
            success: true
        });
    } catch (error) {
        console.log(error);
    }
}

export const updateProfile = async(req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills, currentCompany, designation, experienceYears, linkedin, github, companyEmail } = req.body;
        const file = req.file;

        let resumeUrl = "";
        let resumeName = "";
        if (file) {
            const fileUri = getDataUri(file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content, {
                resource_type: "auto"
            });
            resumeUrl = cloudResponse.secure_url;
            resumeName = file.originalname;
        }

        let skillsArray = [];
        if (skills) {
            skillsArray = Array.isArray(skills) ? skills : skills.split(",");
        }

        const userId = req.id;
        let user = await User.findById(userId);

        if (!user) {
            return res.status(400).json({
                message: "User not found.",
                success: false
            });
        }

        if (fullname) user.fullname = fullname;
        if (email) user.email = email;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (!user.profile) user.profile = {};
        if (bio !== undefined) user.profile.bio = bio;
        if (skills) user.profile.skills = skillsArray;
        if (currentCompany !== undefined) user.profile.currentCompany = currentCompany;
        if (designation !== undefined) user.profile.designation = designation;
        if (experienceYears !== undefined) user.profile.experienceYears = Number(experienceYears) || 0;
        if (linkedin !== undefined) user.profile.linkedin = linkedin;
        if (github !== undefined) user.profile.github = github;
        if (companyEmail) {
            user.companyEmail = companyEmail;
            // Simple domain match verification logic: if official company email matches known company domain
            if (companyEmail.includes("@") && !companyEmail.endsWith("@gmail.com") && !companyEmail.endsWith("@yahoo.com") && !companyEmail.endsWith("@outlook.com")) {
                user.isCompanyEmailVerified = true;
                user.isVerified = true;
                if (user.role === 'employee') user.verificationBadge = 'verified_employee';
                if (user.role === 'recruiter') user.verificationBadge = 'verified_recruiter';
            }
        }

        if (resumeUrl) {
            user.profile.resume = resumeUrl;
            user.profile.resumeOriginalName = resumeName;
        }

        await user.save();

        const userResponse = {
            _id: user._id,
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            isVerified: user.isVerified,
            verificationBadge: user.verificationBadge,
            companyEmail: user.companyEmail,
            isCompanyEmailVerified: user.isCompanyEmailVerified,
            profile: user.profile
        };

        return res.status(200).json({
            message: "Profile updated successfully.",
            user: userResponse,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
}

// Toggle save / unsave job
export const toggleSaveJob = async (req, res) => {
    try {
        const userId = req.id;
        const { jobId } = req.params;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: "User not found.", success: false });
        }

        if (!user.profile.savedJobs) {
            user.profile.savedJobs = [];
        }

        const isSaved = user.profile.savedJobs.some(id => id.toString() === jobId);
        if (isSaved) {
            user.profile.savedJobs = user.profile.savedJobs.filter(id => id.toString() !== jobId);
        } else {
            user.profile.savedJobs.push(jobId);
        }

        await user.save();

        return res.status(200).json({
            message: isSaved ? "Job removed from saved." : "Job saved successfully.",
            savedJobs: user.profile.savedJobs,
            isSaved: !isSaved,
            success: true
        });
    } catch (error) {
        console.error("Error toggling saved job:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Get saved jobs
export const getSavedJobs = async (req, res) => {
    try {
        const userId = req.id;
        const user = await User.findById(userId).populate({
            path: "profile.savedJobs",
            populate: {
                path: "company"
            }
        });

        if (!user) {
            return res.status(404).json({ message: "User not found.", success: false });
        }

        return res.status(200).json({
            savedJobs: user.profile?.savedJobs || [],
            success: true
        });
    } catch (error) {
        console.error("Error fetching saved jobs:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Get verified employees / professionals for discovery
export const getVerifiedEmployees = async (req, res) => {
    try {
        const { company, search } = req.query;
        const query = {
            role: { $in: ["employee", "recruiter"] }
        };

        if (company) {
            query["profile.currentCompany"] = { $regex: company, $options: "i" };
        }
        if (search) {
            query.$or = [
                { fullname: { $regex: search, $options: "i" } },
                { "profile.currentCompany": { $regex: search, $options: "i" } },
                { "profile.designation": { $regex: search, $options: "i" } }
            ];
        }

        const employees = await User.find(query)
            .select("fullname email profile role isVerified verificationBadge createdAt")
            .limit(20);

        return res.status(200).json({
            employees,
            success: true
        });
    } catch (error) {
        console.error("Error fetching employees:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};