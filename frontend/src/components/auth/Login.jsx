import React, { useEffect, useState } from 'react';
import Navbar from '../shared/Navbar';
import { Label } from '../ui/label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { RadioGroup } from '../ui/radio-group';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from 'sonner';
import { useDispatch, useSelector } from 'react-redux';
import { setLoading, setUser } from '@/redux/authSlice';
import { Loader2, ArrowRight, ShieldCheck } from "lucide-react";

const Login = () => {
    const [input, setInput] = useState({
        email: "",
        password: "",
        role: "student",
    });
    const { loading, user } = useSelector(store => store.auth);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        if (!input.role) {
            toast.error("Please select your role");
            return;
        }

        try {
            dispatch(setLoading(true));
            const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
                headers: {
                    "Content-Type": "application/json"
                },
                withCredentials: true,
            });
            if (res.data.success) {
                dispatch(setUser(res.data.user));
                localStorage.setItem("token", res.data.token || "session");
                navigate("/");
                toast.success(res.data.message || `Welcome back, ${res.data.user.fullname}!`);
            }
        } catch (error) {
            console.log(error.response?.data);
            toast.error(error.response?.data?.message || "Invalid credentials. Please try again.");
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
                <div className="w-full max-w-md bg-white border border-slate-200/80 rounded-2xl shadow-xl shadow-slate-200/40 p-8 sm:p-10">
                    
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="inline-flex h-11 w-11 rounded-xl bg-purple-100 text-[#6A38C2] items-center justify-center mb-3">
                            <span className="font-black text-xl">IX</span>
                        </div>
                        <h1 className="font-extrabold text-2xl text-slate-900 tracking-tight">Welcome to INDEX</h1>
                        <p className="text-sm text-slate-500 mt-1">
                            Your next opportunity is one connection away.
                        </p>
                    </div>

                    <form onSubmit={submitHandler} className="space-y-4">
                        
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
                                placeholder="name@company.com"
                                required
                                className="h-11 rounded-xl border-slate-200 focus:border-[#6A38C2] focus:ring-[#6A38C2]"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                                    Password
                                </Label>
                            </div>
                            <Input
                                type="password"
                                value={input.password}
                                name="password"
                                onChange={changeEventHandler}
                                placeholder="••••••••"
                                required
                                className="h-11 rounded-xl border-slate-200 focus:border-[#6A38C2] focus:ring-[#6A38C2]"
                            />
                        </div>

                        {/* Role Selector */}
                        <div className="pt-2">
                            <Label className="text-xs font-semibold uppercase tracking-wider text-slate-600 block mb-2">
                                I am logging in as:
                            </Label>
                            <div className="grid grid-cols-3 gap-2">
                                {[
                                    { id: "student", label: "Job Seeker" },
                                    { id: "employee", label: "Employee" },
                                    { id: "recruiter", label: "Recruiter" }
                                ].map((roleOption) => (
                                    <label
                                        key={roleOption.id}
                                        className={`flex flex-col items-center justify-center p-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-all ${
                                            input.role === roleOption.id
                                                ? "border-[#6A38C2] bg-purple-50 text-[#6A38C2] shadow-xs"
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
                                        <span>{roleOption.label}</span>
                                    </label>
                                ))}
                            </div>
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
                                    <span>Authenticating...</span>
                                </>
                            ) : (
                                <>
                                    <span>Sign in to INDEX</span>
                                    <ArrowRight className="h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </form>

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-500">
                            Don't have an account yet?{" "}
                            <Link to="/signup" className="font-semibold text-[#6A38C2] hover:underline">
                                Create an account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
