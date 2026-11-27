import React, { useEffect, useState, useRef, useMemo } from 'react';
import Navbar from './shared/Navbar';
import FilterCard from './FilterCard';
import Job from './Job';
import Footer from './Footer';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { 
    Search, 
    Briefcase, 
    Building2, 
    ChevronLeft, 
    ChevronRight, 
    Sparkles, 
    X, 
    CheckCircle2 
} from 'lucide-react';
import { setSearchedQuery } from '@/redux/jobSlice';
import useGetAllJobs from '@/hooks/useGetAllJobs';
import { SAMPLE_HIRING_COMPANIES } from '@/data/sampleJobs';
import { Button } from './ui/button';

const Jobs = () => {
    useGetAllJobs();
    const { allJobs, searchedQuery } = useSelector(store => store.job);
    
    // Fallback to SAMPLE_HIRING_COMPANIES if allJobs is still empty
    const sourceJobs = allJobs && allJobs.length > 0 ? allJobs : SAMPLE_HIRING_COMPANIES;

    const [filterJobs, setFilterJobs] = useState(sourceJobs);
    const [filterValue, setFilterValue] = useState('');
    const [localSearch, setLocalSearch] = useState('');
    const [selectedCompany, setSelectedCompany] = useState('');
    const dispatch = useDispatch();

    const scrollContainerRef = useRef(null);

    // Extract unique companies from sourceJobs for the company logo filter strip
    const uniqueCompanies = useMemo(() => {
        const uniqueCompaniesMap = new Map();
        sourceJobs.forEach(job => {
            if (job.company?.name && !uniqueCompaniesMap.has(job.company.name)) {
                uniqueCompaniesMap.set(job.company.name, {
                    name: job.company.name,
                    logo: job.company.logo,
                    location: job.company.location
                });
            }
        });
        return Array.from(uniqueCompaniesMap.values());
    }, [sourceJobs]);

    useEffect(() => {
        let filtered = sourceJobs;

        // 1. Company filter
        if (selectedCompany) {
            filtered = filtered.filter(job => 
                job?.company?.name?.toLowerCase() === selectedCompany.toLowerCase()
            );
        }

        // 2. Keyword Search
        const activeSearch = (localSearch || searchedQuery || '').toLowerCase().trim();
        if (activeSearch) {
            filtered = filtered.filter((job) =>
                job?.title?.toLowerCase().includes(activeSearch) ||
                job?.description?.toLowerCase().includes(activeSearch) ||
                job?.location?.toLowerCase().includes(activeSearch) ||
                job?.company?.name?.toLowerCase().includes(activeSearch) ||
                job?.requirements?.some(r => r.toLowerCase().includes(activeSearch))
            );
        }

        // 3. Category / Location / JobType filter
        if (filterValue) {
            filtered = filtered.filter((job) =>
                job?.title?.toLowerCase().includes(filterValue.toLowerCase()) ||
                job?.location?.toLowerCase().includes(filterValue.toLowerCase()) ||
                job?.jobType?.toLowerCase().includes(filterValue.toLowerCase())
            );
        }

        setFilterJobs(filtered);
    }, [sourceJobs, searchedQuery, filterValue, localSearch, selectedCompany]);

    const scrollCompanies = (direction) => {
        if (scrollContainerRef.current) {
            const scrollAmount = direction === 'left' ? -350 : 350;
            scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                
                {/* 50+ Hiring Companies Showcase Header */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 mb-8 shadow-xs">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-100">
                        <div>
                            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A38C2] mb-1">
                                <Sparkles className="h-3.5 w-3.5" />
                                <span>50+ Top Tech Companies Actively Hiring</span>
                            </div>
                            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                                Explore Verified Employers on INDEX
                            </h2>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Click any company logo below to filter immediate job openings and referral pathways.
                            </p>
                        </div>

                        {/* Carousel Navigation Buttons */}
                        <div className="flex items-center gap-2 self-end sm:self-auto">
                            <button
                                onClick={() => scrollCompanies('left')}
                                className="h-8 w-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors shadow-2xs"
                                aria-label="Scroll left"
                            >
                                <ChevronLeft className="h-4 w-4" />
                            </button>
                            <button
                                onClick={() => scrollCompanies('right')}
                                className="h-8 w-8 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors shadow-2xs"
                                aria-label="Scroll right"
                            >
                                <ChevronRight className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    {/* Scrollable Company Logo Strip */}
                    <div 
                        ref={scrollContainerRef}
                        className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none scroll-smooth"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {uniqueCompanies.map((comp) => {
                            const isSelected = selectedCompany.toLowerCase() === comp.name.toLowerCase();
                            return (
                                <button
                                    key={comp.name}
                                    onClick={() => setSelectedCompany(isSelected ? '' : comp.name)}
                                    className={`shrink-0 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl border text-xs font-semibold transition-all cursor-pointer ${
                                        isSelected 
                                            ? "border-[#6A38C2] bg-purple-50 text-[#6A38C2] shadow-sm ring-1 ring-[#6A38C2]" 
                                            : "border-slate-200/90 bg-white hover:border-purple-200 hover:bg-slate-50 text-slate-700"
                                    }`}
                                >
                                    <div className="h-6 w-6 rounded-lg bg-white flex items-center justify-center shrink-0 overflow-hidden">
                                        {comp.logo ? (
                                            <img 
                                                src={comp.logo} 
                                                alt={comp.name} 
                                                loading="lazy"
                                                decoding="async"
                                                className="h-full w-full object-contain"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                }}
                                            />
                                        ) : (
                                            <Building2 className="h-4 w-4 text-[#6A38C2]" />
                                        )}
                                    </div>
                                    <span className="truncate">{comp.name}</span>
                                    {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-[#6A38C2]" />}
                                </button>
                            );
                        })}
                    </div>

                    {/* Active Filter Pill */}
                    {selectedCompany && (
                        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs">
                            <span className="text-slate-500">Filtered by company:</span>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-[#6A38C2] font-bold">
                                <span>{selectedCompany}</span>
                                <button 
                                    onClick={() => setSelectedCompany('')}
                                    className="hover:text-purple-900 cursor-pointer"
                                >
                                    <X className="h-3 w-3" />
                                </button>
                            </span>
                            <button
                                onClick={() => setSelectedCompany('')}
                                className="text-slate-400 hover:text-slate-600 text-[11px] underline ml-2"
                            >
                                Clear company filter
                            </button>
                        </div>
                    )}
                </div>

                {/* Search Bar Header */}
                <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 mb-8 shadow-xs">
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="w-full sm:flex-1 relative">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Search by job title, company (Google, Microsoft, Amazon...), tech stack, or city..."
                                value={localSearch}
                                onChange={(e) => {
                                    setLocalSearch(e.target.value);
                                    dispatch(setSearchedQuery(e.target.value));
                                }}
                                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 rounded-xl text-sm border border-slate-200 outline-none focus:border-[#6A38C2] focus:bg-white transition-all"
                            />
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
                            <span className="font-semibold text-slate-800">{filterJobs.length}</span>
                            <span>open positions found</span>
                        </div>
                    </div>
                </div>

                {/* Main Content Layout */}
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Sidebar Filter */}
                    <div className="w-full md:w-64 shrink-0">
                        <FilterCard setFilterValue={setFilterValue} />
                    </div>

                    {/* Job Cards Grid */}
                    <div className="flex-1">
                        {filterJobs.length <= 0 ? (
                            <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-12 text-center shadow-xs">
                                <Briefcase className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                                <h3 className="font-bold text-slate-800 text-base">No Matching Jobs Found</h3>
                                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                                    Try adjusting your search keywords or resetting your active company and track filters.
                                </p>
                                {selectedCompany && (
                                    <Button
                                        onClick={() => setSelectedCompany('')}
                                        className="mt-4 bg-[#6A38C2] text-white text-xs rounded-xl"
                                    >
                                        Show All 50+ Companies
                                    </Button>
                                )}
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-5">
                                {filterJobs.map((job) => (
                                    <motion.div
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.2 }}
                                        key={job?._id}
                                        className="h-full"
                                    >
                                        <Job job={job} />
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Jobs;
