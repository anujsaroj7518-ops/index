import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, ArrowRight, MapPin, Briefcase } from 'lucide-react';
import { Button } from '../ui/button';
import axios from 'axios';
import { COMPANY_API_END_POINT } from '@/utils/constant';

const TopCompaniesSection = () => {
    const [companies, setCompanies] = useState([]);

    useEffect(() => {
        const fetchCompanies = async () => {
            try {
                const res = await axios.get(`${COMPANY_API_END_POINT}/all`);
                if (res.data.success) {
                    setCompanies(res.data.companies || []);
                }
            } catch (err) {
                console.log("Error loading companies:", err);
            }
        };
        fetchCompanies();
    }, []);

    // Fallback company representations if DB is currently fresh
    const defaultDisplay = [
        { name: "Google", industry: "Technology & Cloud", location: "Bangalore / Mountain View", openJobsCount: "12+" },
        { name: "Microsoft", industry: "Software & AI", location: "Hyderabad / Redmond", openJobsCount: "8+" },
        { name: "Amazon", industry: "E-Commerce & AWS", location: "Bangalore / Seattle", openJobsCount: "15+" },
        { name: "Atlassian", industry: "Collaboration Software", location: "Bengaluru / Sydney", openJobsCount: "6+" }
    ];

    const displayList = companies.length > 0 ? companies.slice(0, 4) : defaultDisplay;

    return (
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A38C2] mb-1.5">
                        <Building2 className="h-3.5 w-3.5" />
                        <span>Employer Discovery</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        Explore Top <span className="text-[#6A38C2]">Companies</span>
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Discover cultures, open jobs, and employees ready to connect.
                    </p>
                </div>

                <Link to="/companies">
                    <Button variant="ghost" className="text-[#6A38C2] hover:text-[#582cb0] hover:bg-purple-50 font-semibold gap-1 text-sm">
                        <span>View Company Directory</span>
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {displayList.map((company, index) => (
                    <Link
                        key={company._id || index}
                        to={company._id ? `/companies/${company._id}` : "/companies"}
                        className="group bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-lg hover:border-purple-300 transition-all duration-200 flex flex-col justify-between"
                    >
                        <div>
                            <div className="h-12 w-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-[#6A38C2] font-black text-lg mb-4 group-hover:scale-105 transition-transform overflow-hidden">
                                {company.logo ? (
                                    <img src={company.logo} alt={company.name} loading="lazy" decoding="async" className="h-full w-full object-contain p-1" />
                                ) : (
                                    <span>{company.name?.slice(0, 2)?.toUpperCase()}</span>
                                )}
                            </div>

                            <h3 className="font-bold text-base text-slate-900 group-hover:text-[#6A38C2] transition-colors">
                                {company.name}
                            </h3>
                            <span className="text-xs text-slate-400 block mt-0.5">
                                {company.industry || "Technology"}
                            </span>

                            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-3">
                                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                <span className="truncate">{company.location || "Multiple Locations"}</span>
                            </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                            <span className="font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md">
                                {company.openJobsCount || "Explore"} Openings
                            </span>
                            <span className="text-[#6A38C2] group-hover:translate-x-0.5 transition-transform">
                                Explore →
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default TopCompaniesSection;
