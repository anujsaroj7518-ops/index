import React from 'react';
import { Search, Building2, Users, SendHorizontal, CheckCircle2 } from 'lucide-react';

const HowIndexWorksSection = () => {
    const steps = [
        {
            num: "01",
            icon: Search,
            title: "Discover Job Openings",
            desc: "Browse verified vacancies matched to your tech stack, experience level, and preferred location."
        },
        {
            num: "02",
            icon: Building2,
            title: "Explore Companies & Insiders",
            desc: "View company profiles and discover verified employees who are open to referring talented candidates."
        },
        {
            num: "03",
            icon: Users,
            title: "Request Warm Referrals",
            desc: "Connect directly with employees offering referral slots and draft pitch-perfect notes using our AI Cold Email tool."
        },
        {
            num: "04",
            icon: CheckCircle2,
            title: "Skip the ATS Queue",
            desc: "Referrals get prioritized interview reviews and up to 4x higher callback rates than cold applications."
        }
    ];

    return (
        <section className="bg-gradient-to-b from-white via-slate-50/50 to-white py-20 border-t border-slate-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#6A38C2] bg-purple-100/70 px-3 py-1 rounded-full">
                        The INDEX Advantage
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
                        How INDEX Works
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 mt-2">
                        Traditional job portals send your resume into an ATS void. INDEX connects you with the actual people who can fast-track your application.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
                    {steps.map((step, idx) => {
                        const Icon = step.icon;
                        return (
                            <div 
                                key={idx}
                                className="relative bg-white rounded-2xl border border-slate-200/90 p-6 shadow-xs hover:shadow-lg hover:border-purple-300 transition-all duration-200 flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="h-12 w-12 rounded-xl bg-purple-50 text-[#6A38C2] flex items-center justify-center font-bold">
                                            <Icon className="h-6 w-6" />
                                        </div>
                                        <span className="text-2xl font-black text-slate-200">
                                            {step.num}
                                        </span>
                                    </div>

                                    <h3 className="font-bold text-base text-slate-900 mb-2">
                                        {step.title}
                                    </h3>

                                    <p className="text-xs text-slate-500 leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>

                                <div className="mt-6 pt-3 border-t border-slate-100 flex items-center gap-1.5 text-xs text-[#6A38C2] font-semibold">
                                    <span>Phase {step.num}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
};

export default HowIndexWorksSection;
