import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import {
    createReferralPost,
    getAllReferralPosts,
    getMyReferralPosts,
    toggleReferralPostStatus,
    deleteReferralPost,
    requestReferral,
    getMySentRequests,
    getIncomingRequests,
    updateRequestStatus
} from "../controllers/referral.controller.js";

const router = express.Router();

// Referral posts
router.route("/posts").get(getAllReferralPosts);
router.route("/post/create").post(isAuthenticated, createReferralPost);
router.route("/posts/mine").get(isAuthenticated, getMyReferralPosts);
router.route("/post/toggle/:id").patch(isAuthenticated, toggleReferralPostStatus);
router.route("/post/delete/:id").delete(isAuthenticated, deleteReferralPost);

// Referral requests
router.route("/request").post(isAuthenticated, requestReferral);
router.route("/requests/sent").get(isAuthenticated, getMySentRequests);
router.route("/requests/incoming").get(isAuthenticated, getIncomingRequests);
router.route("/request/status/:id").patch(isAuthenticated, updateRequestStatus);

export default router;
