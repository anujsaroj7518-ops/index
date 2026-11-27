import React, { useEffect } from 'react';
import Navbar from './shared/Navbar';
import Job from './Job';
import Footer from './Footer';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import useGetAllJobs from '@/hooks/useGetAllJobs';
import { Briefcase, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Browse = () => {
    useGetAllJobs();
    const { allJobs, searchedQuery } = useSelector(store => store.job);
    const dispatch = useDispatch();

    useEffect(() => {
        return () => {
            dispatch(setSearchedQuery(""));
        };
    }, [dispatch]);

    const displayJobs = searchedQuery
        ? allJobs.filter(job => 
            job?.title?.toLowerCase().includes(searchedQuery.toLowerCase()) ||
            job?.description?.toLowerCase().includes(searchedQuery.toLowerCase()) ||
            job?.location?.toLowerCase().includes(searchedQuery.toLowerCase()) ||
            job?.company?.name?.toLowerCase().includes(searchedQuery.toLowerCase())
          )
        : allJobs;

    return (
        <div className="min-h-screen bg-slate-50/50 flex flex-col justify-between">
            <Navbar />
            
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
                <div className="flex items-center justify-between gap-4 mb-8">
                    <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A38C2] mb-1">
                            <Briefcase className="h-3.5 w-3.5" />
                            <span>Catalog Results</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                            {searchedQuery ? `Results for "${searchedQuery}"` : "All Available Positions"}
                            <span className="text-sm font-semibold text-slate-500 ml-3">({displayJobs.length})</span>
                        </h1>
                    </div>

                    <Link to="/jobs" className="text-xs font-semibold text-[#6A38C2] hover:underline flex items-center gap-1">
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>Filter in Jobs view</span>
                    </Link>
                </div>

                {displayJobs.length === 0 ? (
                    <div className="bg-white border border-dashed border-slate-200 rounded-3xl p-12 text-center shadow-xs">
                        <Briefcase className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                        <h3 className="font-bold text-slate-800 text-base">No Matching Openings Found</h3>
                        <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                            Try searching with broader terms or check the community for unlisted referral posts.
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {displayJobs.map((job) => (
                            <Job key={job._id} job={job} />
                        ))}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
};

export default Browse;
