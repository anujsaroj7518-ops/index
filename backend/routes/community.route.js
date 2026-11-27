import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import {
    createPost,
    getAllPosts,
    toggleLikePost,
    addComment,
    toggleSavePost,
    deletePost
} from "../controllers/community.controller.js";

const router = express.Router();

router.route("/posts").get(getAllPosts);
router.route("/post/create").post(isAuthenticated, createPost);
router.route("/post/like/:id").patch(isAuthenticated, toggleLikePost);
router.route("/post/comment/:id").post(isAuthenticated, addComment);
router.route("/post/save/:id").patch(isAuthenticated, toggleSavePost);
router.route("/post/delete/:id").delete(isAuthenticated, deletePost);

export default router;
