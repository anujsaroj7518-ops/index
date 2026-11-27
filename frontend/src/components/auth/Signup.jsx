import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from 'sonner';
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2, ArrowRight, Upload, Sparkles } from "lucide-react";

const Signup = () => {
    const [input, setInput] = useState({
        fullname: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "student",
        file: null
    });
    const { loading, user } = useSelector(store => store.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files?.[0] });
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        if (!input.fullname || !input.email || !input.phoneNumber || !input.password) {
            toast.error("Please fill in all required fields.");
            return;
        }

        const formData = new FormData();
        formData.append("fullname", input.fullname);
        formData.append("email", input.email);
        formData.append("phoneNumber", input.phoneNumber);
        formData.append("password", input.password);
        formData.append("role", input.role);
        if (input.file) {
            formData.append("file", input.file);
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                },
                withCredentials: true,
            });
            if (res.data.success) {
                navigate("/login");
                toast.success(res.data.message || "Account created! Please log in.");
            }
        } catch (error) {
            console.log(error);
            toast.error(error.response?.data?.message || "Registration failed. Please try again.");
        } finally {
            dispatch(setLoading(false));
        }
    };

    useEffect(() => {
        if (user) {
            navigate("/");
        }
    }, [user, navigate]);

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />
            <div className="flex-1 flex items-center justify-center px-4 py-12">
                <div className="w-full max-w-lg bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-200/40 p-8 sm:p-10">
                    
                    {/* Header */}
                    <div className="text-center mb-6">
                        <div className="inline-flex h-11 w-11 rounded-xl bg-purple-100 text-[#6A38C2] items-center justify-center mb-3">
                            <span className="font-black text-xl">IX</span>
                        </div>
                        <h1 className="font-extrabold text-2xl text-slate-900 tracking-tight">Join INDEX</h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Connect with verified employees, discover referrals, and launch your career.
                        </p>
                    </div>

                    <form onSubmit={submitHandler} className="space-y-4">
                        
                        {/* Full Name */}
                        <div>
                            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-1.5">
                                Full Name
                            </Label>
                            <Input
                                type="text"
                                value={input.fullname}
                                name="fullname"
                                onChange={changeEventHandler}
                                placeholder="Sarah Connor"
                                required
                                className="h-11 rounded-xl border-slate-200"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-1.5">
                                Work or Personal Email
                            </Label>
                            <Input
                                type="email"
                                value={input.email}
                                name="email"
                                onChange={changeEventHandler}
                                placeholder="sarah@example.com"
                                required
                                className="h-11 rounded-xl border-slate-200"
                            />
                        </div>

                        {/* Phone & Password in 2 cols */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div>
                                <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-1.5">
                                    Phone Number
                                </Label>
                                <Input
                                    type="text"
                                    value={input.phoneNumber}
                                    name="phoneNumber"
                                    onChange={changeEventHandler}
                                    placeholder="9876543210"
                                    required
                                    className="h-11 rounded-xl border-slate-200"
                                />
                            </div>
                            <div>
                                <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-1.5">
                                    Password
                                </Label>
                                <Input
                                    type="password"
                                    value={input.password}
                                    name="password"
                                    onChange={changeEventHandler}
                                    placeholder="••••••••"
                                    required
                                    className="h-11 rounded-xl border-slate-200"
                                />
                            </div>
                        </div>

                        {/* Role Selector */}
                        <div className="pt-2">
                            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-2">
                                Select Your Role:
                            </Label>
                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { id: "student", label: "Job Seeker", desc: "Find jobs & referrals" },
                                    { id: "employee", label: "Employee", desc: "Provide referrals" },
                                    { id: "recruiter", label: "Recruiter", desc: "Post jobs & hire" }
                                ].map((roleOption) => (
                                    <label
                                        key={roleOption.id}
                                        className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center cursor-pointer transition-all ${
                                            input.role === roleOption.id
                                                ? "border-[#6A38C2] bg-purple-50 text-[#6A38C2] ring-1 ring-[#6A38C2]"
                                                : "border-slate-200 text-slate-600 hover:bg-slate-50"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="role"
                                            value={roleOption.id}
                                            checked={input.role === roleOption.id}
                                            onChange={changeEventHandler}
                                            className="sr-only"
                                        />
                                        <span className="text-xs font-bold">{roleOption.label}</span>
                                        <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{roleOption.desc}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Profile Photo */}
                        <div>
                            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-1.5">
                                Profile Photo (Optional)
                            </Label>
                            <label className="flex items-center gap-3 p-2.5 border border-dashed border-slate-300 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
                                <div className="h-8 w-8 rounded-lg bg-purple-50 text-[#6A38C2] flex items-center justify-center shrink-0">
                                    <Upload className="h-4 w-4" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-slate-600 truncate">
                                        {input.file ? input.file.name : "Choose an image file (PNG, JPG)"}
                                    </p>
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={changeFileHandler}
                                    className="sr-only"
                                />
                            </label>
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full h-11 rounded-xl bg-[#6A38C2] hover:bg-[#582cb0] text-white font-semibold shadow-md shadow-purple-500/20 mt-4 gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    <span>Creating account...</span>
                                </>
                            ) : (
                                <>
                                    <span>Create INDEX Account</span>
                                    <ArrowRight className="h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </form>

                    {/* Footer */}
                    <div className="mt-6 pt-4 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-500">
                            Already have an account?{" "}
                            <Link to="/login" className="font-semibold text-[#6A38C2] hover:underline">
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
