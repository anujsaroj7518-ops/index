import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from './ui/badge';
import { Building2, MapPin, Briefcase, ArrowUpRight } from 'lucide-react';

const LatestJobCards = ({ job }) => {
    const navigate = useNavigate();

    return (
        <div 
            onClick={() => navigate(`/description/${job?._id}`)} 
            className="group relative bg-white p-5 rounded-2xl border border-slate-200/90 hover:border-purple-300 shadow-xs hover:shadow-lg hover:shadow-purple-950/5 transition-all duration-200 cursor-pointer flex flex-col justify-between"
        >
            <div>
                {/* Company & Location header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#6A38C2] font-bold text-sm shrink-0 overflow-hidden shadow-2xs">
                            {job?.company?.logo ? (
                                <img 
                                    src={job.company.logo} 
                                    alt={job.company.name} 
                                    className="h-full w-full object-contain p-1"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        if (e.target.nextSibling) e.target.nextSibling.style.display = 'inline';
                                    }}
                                />
                            ) : null}
                            <span style={{ display: job?.company?.logo ? 'none' : 'inline' }} className="font-bold text-xs text-[#6A38C2]">
                                {job?.company?.name?.slice(0, 2)?.toUpperCase() || "CO"}
                            </span>
                        </div>
                        <div>
                            <h4 className="font-semibold text-xs text-slate-700 tracking-tight">
                                {job?.company?.name || "Verified Employer"}
                            </h4>
                            <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                                <MapPin className="h-3 w-3" />
                                <span>{job?.location || "Remote"}</span>
                            </div>
                        </div>
                    </div>

                    <div className="h-7 w-7 rounded-full bg-slate-50 group-hover:bg-purple-50 group-hover:text-[#6A38C2] text-slate-400 flex items-center justify-center transition-colors">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                </div>

                {/* Job Title & Snippet */}
                <h3 className="font-bold text-base text-slate-900 group-hover:text-[#6A38C2] transition-colors line-clamp-1 mb-1.5">
                    {job?.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {job?.description}
                </p>
            </div>

            {/* Badges footer */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-slate-100 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-purple-50 text-[#6A38C2] font-semibold text-[11px]">
                    {job?.position ? `${job.position} Openings` : "Actively Hiring"}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-medium text-[11px]">
                    {job?.jobType || "Full Time"}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-semibold text-[11px]">
                    ₹{job?.salary} LPA
                </span>
            </div>
        </div>
    );
};

export default LatestJobCards;
