import { Job } from "../models/job.models.js";

// admin post krega job
export const postJob = async(req, res) => {
        try {
            const { title, description, requirements, salary, location, jobType, experience, position, companyId } = req.body;
            const userId = req.id;

            if (!title || !description || !requirements || !salary || !location || !jobType || !experience || !position || !companyId) {
                return res.status(400).json({
                    message: "Something is missing.",
                    success: false
                })
            };
            const job = await Job.create({
                title,
                description,
                requirements: requirements.split(","),
                salary: Number(salary),
                location,
                jobType,
                experienceLevel: experience,
                position,
                company: companyId,
                created_by: userId
            });
            return res.status(201).json({
                message: "New job created successfully.",
                job,
                success: true
            });
        } catch (error) {
            console.log(error);
        }
    }
    //student ke liye 
export const getAllJobs = async(req, res) => {
        try {
            const keyword = req.query.keyword || "";
            const location = req.query.location || "";
            const jobType = req.query.jobType || "";
            const query = {};

            if (keyword) {
                query.$or = [
                    { title: { $regex: keyword, $options: "i" } },
                    { description: { $regex: keyword, $options: "i" } },
                ];
            }

            if (location) {
                query.location = { $regex: location, $options: "i" };
            }

            if (jobType && jobType !== "All") {
                query.jobType = { $regex: jobType, $options: "i" };
            }

            const jobs = await Job.find(query).populate({
                path: "company"
            }).sort({ createdAt: -1 });

            return res.status(200).json({
                jobs: jobs || [],
                success: true
            });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Server error.", success: false });
        }
    }
    //student
export const getJobById = async(req, res) => {
        try {
            const jobId = req.params.id;
            const job = await Job.findById(jobId).populate({
                path: "company"
            }).populate({
                path: "applications"
            });
            if (!job) {
                return res.status(404).json({
                    message: "Job not found.",
                    success: false
                })
            };
            return res.status(200).json({ job, success: true });
        } catch (error) {
            console.log(error);
            return res.status(500).json({ message: "Server error.", success: false });
        }
    }
    //admin kitne job create kra hai abhi tak
export const getAdminJobs = async(req, res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path: 'company'
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            jobs: jobs || [],
            success: true
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
}

// Update job
export const updateJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const adminId = req.id;
        const { title, description, requirements, salary, location, jobType, experience, position } = req.body;

        const updateData = {};
        if (title) updateData.title = title;
        if (description) updateData.description = description;
        if (requirements) updateData.requirements = Array.isArray(requirements) ? requirements : requirements.split(",");
        if (salary) updateData.salary = Number(salary);
        if (location) updateData.location = location;
        if (jobType) updateData.jobType = jobType;
        if (experience) updateData.experienceLevel = experience;
        if (position) updateData.position = position;

        const job = await Job.findOneAndUpdate(
            { _id: jobId, created_by: adminId },
            updateData,
            { new: true }
        );

        if (!job) {
            return res.status(404).json({ message: "Job not found or unauthorized.", success: false });
        }

        return res.status(200).json({
            message: "Job updated successfully.",
            job,
            success: true
        });
    } catch (error) {
        console.error("Error updating job:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};

// Delete job
export const deleteJob = async (req, res) => {
    try {
        const jobId = req.params.id;
        const adminId = req.id;

        const job = await Job.findOneAndDelete({ _id: jobId, created_by: adminId });
        if (!job) {
            return res.status(404).json({ message: "Job not found or unauthorized.", success: false });
        }

        return res.status(200).json({
            message: "Job deleted successfully.",
            success: true
        });
    } catch (error) {
        console.error("Error deleting job:", error);
        return res.status(500).json({ message: "Server error.", success: false });
    }
};