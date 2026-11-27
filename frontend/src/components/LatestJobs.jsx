import React from 'react';
import LatestJobCards from './LatestJobCards';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Button } from './ui/button';

const LatestJobs = () => {
    const { allJobs } = useSelector(store => store.job);

    return (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6A38C2] mb-1.5">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>Curated Opportunities</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                        Latest & Top <span className="text-[#6A38C2]">Job Openings</span>
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">
                        Explore verified openings across top engineering and tech teams.
                    </p>
                </div>

                <Link to="/jobs">
                    <Button variant="ghost" className="text-[#6A38C2] hover:text-[#582cb0] hover:bg-purple-50 font-semibold gap-1 text-sm">
                        <span>Browse All Jobs</span>
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </Link>
            </div>

            {(!allJobs || allJobs.length === 0) ? (
                <div className="text-center py-12 px-4 border border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                    <Briefcase className="h-10 w-10 text-slate-300 mx-auto mb-3" />
                    <h3 className="font-semibold text-slate-700 text-sm">No Active Jobs Found</h3>
                    <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto">
                        New roles are posted daily by our partner companies and verified recruiters.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {allJobs.slice(0, 6).map((job, index) => (
                        <LatestJobCards key={job._id || index} job={job} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default LatestJobs;
