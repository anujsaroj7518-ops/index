import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { ArrowRight, Sparkles, Users, Briefcase } from 'lucide-react';

const CallToActionSection = () => {
    return (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl bg-gradient-to-r from-[#6A38C2] via-[#743ecf] to-indigo-700 text-white p-8 sm:p-14 overflow-hidden shadow-xl shadow-purple-900/10">
                {/* Background decorative elements */}
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none"></div>

                <div className="relative max-w-3xl mx-auto text-center space-y-6">
                    <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-purple-100">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Ready to Accelerate Your Career?</span>
                    </div>

                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                        Your Next Opportunity Is One Connection Away.
                    </h2>

                    <p className="text-purple-100 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
                        Whether you are a job seeker seeking an internal referral, an employee wanting to help talent enter your team, or a recruiter hiring top developers — INDEX is built for you.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                        <Link to="/signup">
                            <Button className="bg-white text-[#6A38C2] hover:bg-purple-50 font-bold px-6 py-3 rounded-xl shadow-md text-sm gap-2">
                                <span>Get Started for Free</span>
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                        <Link to="/referrals">
                            <Button variant="outline" className="border-white/40 text-white hover:bg-white/10 font-semibold px-6 py-3 rounded-xl text-sm gap-2">
                                <Users className="h-4 w-4" />
                                <span>Offer or Request Referral</span>
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CallToActionSection;
