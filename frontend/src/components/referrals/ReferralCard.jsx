import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
    Building2, 
    CheckCircle2, 
    Users, 
    Sparkles, 
    Send, 
    Briefcase, 
    GraduationCap,
    ExternalLink,
    Mail
} from 'lucide-react';

const LinkedinIcon = (props) => (
    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
    </svg>
);
import { Link } from 'react-router-dom';

const ReferralCard = ({ referral, onRequestClick, onColdEmailClick }) => {
    const employee = referral?.employee;
    const employeeEmail = employee?.email || `${employee?.fullname?.replace(/\s+/g, '.').toLowerCase()}@${referral.company?.toLowerCase().replace(/\s+/g, '')}.com`;

    return (
        <div className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs hover:shadow-lg hover:border-purple-300 transition-all duration-200 flex flex-col justify-between h-full">
            <div>
                {/* Employee Info Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-2xl bg-purple-100 text-[#6A38C2] flex items-center justify-center font-bold text-base shrink-0 overflow-hidden shadow-xs">
                            {employee?.profile?.profilePhoto ? (
                                <img src={employee.profile.profilePhoto} alt={employee.fullname} className="h-full w-full object-cover" />
                            ) : (
                                <span>{employee?.fullname?.slice(0, 2)?.toUpperCase() || "EM"}</span>
                            )}
                        </div>
                        <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                                <h3 className="font-bold text-sm text-slate-900 truncate">
                                    {employee?.fullname || "Verified Employee"}
                                </h3>
                                {(employee?.isVerified || employee?.isCompanyEmailVerified) && (
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500 fill-emerald-100 shrink-0" title="Verified Employee" />
                                )}
                            </div>
                            <p className="text-xs text-slate-500 truncate">
                                {employee?.profile?.designation || "Professional"} at <span className="font-bold text-slate-800">{referral.company}</span>
                            </p>
                            <span className="text-[11px] text-[#6A38C2] font-mono mt-0.5 block truncate">
                                {employeeEmail}
                            </span>
                        </div>
                    </div>

                    {referral.linkedinUrl && (
                        <a
                            href={referral.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                            title="LinkedIn Profile"
                        >
                            <LinkedinIcon className="h-4 w-4" />
                        </a>
                    )}
                </div>

                {/* Referral Role Snapshot */}
                <div className="bg-gradient-to-br from-purple-50/80 to-slate-50/60 p-4 rounded-2xl border border-purple-100/70 mb-4">
                    <span className="text-[10px] uppercase font-bold text-[#6A38C2] tracking-wider block">
                        Open Referral Position
                    </span>
                    <h4 className="font-extrabold text-sm text-slate-900 mt-0.5">
                        {referral.jobRole}
                    </h4>

                    <div className="flex flex-wrap items-center gap-2 mt-2 pt-2 border-t border-purple-100/50 text-[11px] text-slate-600 font-medium">
                        <span className="flex items-center gap-1">
                            <Briefcase className="h-3 w-3 text-purple-500" />
                            <span>Exp: {referral.experienceRequired || "Any"}</span>
                        </span>
                        <span>•</span>
                        <span className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md">
                            {referral.availablePositions} Slots Available
                        </span>
                    </div>
                </div>

                {/* Eligibility requirements */}
                {referral.eligibility && (
                    <div className="mb-3">
                        <span className="text-[11px] font-semibold text-slate-700 block mb-0.5">Eligibility:</span>
                        <p className="text-xs text-slate-500 line-clamp-2">
                            {referral.eligibility}
                        </p>
                    </div>
                )}

                {/* Note/Description */}
                <div className="text-xs text-slate-600 italic bg-slate-50/70 p-3 rounded-xl border border-slate-100 line-clamp-3 leading-relaxed mb-4">
                    "{referral.description}"
                </div>
            </div>

            {/* Action Bar */}
            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <Link
                    to={`/cold-email?company=${encodeURIComponent(referral.company)}&role=${encodeURIComponent(referral.jobRole)}&recipient=${encodeURIComponent(employee?.fullname || "")}`}
                    className="text-[11px] text-[#6A38C2] hover:underline flex items-center gap-1 font-semibold"
                >
                    <Sparkles className="h-3 w-3" />
                    <span>AI Pitch Draft</span>
                </Link>

                <div className="flex items-center gap-2">
                    {onColdEmailClick && (
                        <Button
                            variant="outline"
                            onClick={() => onColdEmailClick(referral)}
                            className="border-purple-200 text-[#6A38C2] hover:bg-purple-50 text-xs font-semibold rounded-xl h-9 px-3 gap-1"
                            title="Send Cold Email directly via your Email client"
                        >
                            <Mail className="h-3.5 w-3.5" />
                            <span>Cold Email</span>
                        </Button>
                    )}

                    <Button
                        onClick={() => onRequestClick(referral)}
                        className="bg-[#6A38C2] hover:bg-[#582cb0] text-white text-xs font-semibold rounded-xl h-9 px-4 gap-1.5 shadow-sm shadow-purple-500/20"
                    >
                        <Send className="h-3.5 w-3.5" />
                        <span>Request Referral</span>
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ReferralCard;
