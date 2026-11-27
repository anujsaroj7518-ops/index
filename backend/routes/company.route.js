import express from "express";
import { singleUpload } from "../middlewares/multer.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import {
    registerCompany,
    getCompany,
    getCompanyById,
    updateCompany,
    getAllCompanies,
    getCompanyDetailsWithJobs
} from "../controllers/company.controller.js";

const router = express.Router();

router.route("/all").get(getAllCompanies);
router.route("/details/:id").get(getCompanyDetailsWithJobs);
router.route("/register").post(isAuthenticated, registerCompany);
router.route("/get").get(isAuthenticated, getCompany);
router.route("/get/:id").get(isAuthenticated, getCompanyById);
router.route("/update/:id").put(isAuthenticated, singleUpload, updateCompany);
export default router;