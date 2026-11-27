import React, { useEffect } from 'react';
import Navbar from './shared/Navbar';
import HeroSection from './HeroSection';
import CategoryCarousel from './CategoryCarousel';
import LatestJobs from './LatestJobs';
import FeaturedReferralsSection from './home/FeaturedReferralsSection';
import LatestCommunityPostsSection from './home/LatestCommunityPostsSection';
import TopCompaniesSection from './home/TopCompaniesSection';
import HowIndexWorksSection from './home/HowIndexWorksSection';
import CallToActionSection from './home/CallToActionSection';
import Footer from './Footer';
import useGetAllJobs from '@/hooks/useGetAllJobs';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    useGetAllJobs();
    const { user } = useSelector(store => store.auth);
    const navigate = useNavigate();

    useEffect(() => {
        // If recruiter, they can still view home or browse, or visit admin portal via navbar
    }, []);

    return (
        <div className="min-h-screen bg-white text-slate-900 flex flex-col justify-between">
            <Navbar />
            
            <main>
                {/* 1. Hero Section with Search, Role, Location, Call-to-actions */}
                <HeroSection />

                {/* 2. Popular Job Categories */}
                <CategoryCarousel />

                {/* 3. Latest Job Openings */}
                <LatestJobs />

                {/* 4. Employees Offering Referrals (CORE USP) */}
                <FeaturedReferralsSection />

                {/* 5. Latest Community & Hiring Posts */}
                <LatestCommunityPostsSection />

                {/* 6. Explore Top Companies */}
                <TopCompaniesSection />

                {/* 7. How INDEX Works (The complete flow) */}
                <HowIndexWorksSection />

                {/* 8. Call To Action Section */}
                <CallToActionSection />
            </main>

            <Footer />
        </div>
    );
};

export default Home;
