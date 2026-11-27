import React, { lazy, Suspense } from 'react';
import { createHashRouter, RouterProvider } from 'react-router-dom';
import PageLoadingSpinner from './components/shared/PageLoadingSpinner';
import ScrollToTop from './components/shared/ScrollToTop';

// Lazy loaded page components for fast initial load
const Home = lazy(() => import('./components/Home'));
const Login = lazy(() => import('./components/auth/Login'));
const Signup = lazy(() => import('./components/auth/Signup'));
const Jobs = lazy(() => import('./components/Jobs'));
const Browse = lazy(() => import('./components/Browse'));
const Profile = lazy(() => import('./components/Profile'));
const JobDescription = lazy(() => import('./components/JobDescription'));
const Referrals = lazy(() => import('./components/referrals/Referrals'));
const Community = lazy(() => import('./components/community/Community'));
const CompaniesDirectory = lazy(() => import('./components/companies/CompaniesDirectory'));
const CompanyDetails = lazy(() => import('./components/companies/CompanyDetails'));
const ColdEmailAssistant = lazy(() => import('./components/ai/ColdEmailAssistant'));
const Dashboard = lazy(() => import('./components/dashboard/Dashboard'));

// Admin & Recruiter routes
const Companies = lazy(() => import('./components/admin/Companies'));
const CompanyCreate = lazy(() => import('./components/admin/CompanyCreate'));
const CompanySetup = lazy(() => import('./components/admin/CompanySetup'));
const AdminJobs = lazy(() => import('./components/admin/AdminJobs'));
const PostJob = lazy(() => import('./components/admin/PostJob'));
const Applicants = lazy(() => import('./components/admin/Applicants').then(m => ({ default: m.Applicants })));
import ProtectedRoute from './components/admin/ProcetedRoute';

const renderWithSuspense = (Component, isProtected = false) => (
    <>
        <ScrollToTop />
        <Suspense fallback={<PageLoadingSpinner />}>
            {isProtected ? (
                <ProtectedRoute>
                    <Component />
                </ProtectedRoute>
            ) : (
                <Component />
            )}
        </Suspense>
    </>
);

const appRouter = createHashRouter([
    {
        path: '/',
        element: renderWithSuspense(Home)
    },
    {
        path: '/login',
        element: renderWithSuspense(Login)
    },
    {
        path: '/signup',
        element: renderWithSuspense(Signup)
    },
    {
        path: "/jobs",
        element: renderWithSuspense(Jobs)
    },
    {
        path: "/description/:id",
        element: renderWithSuspense(JobDescription)
    },
    {
        path: "/browse",
        element: renderWithSuspense(Browse)
    },
    {
        path: "/profile",
        element: renderWithSuspense(Profile)
    },
    {
        path: "/referrals",
        element: renderWithSuspense(Referrals)
    },
    {
        path: "/community",
        element: renderWithSuspense(Community)
    },
    {
        path: "/companies",
        element: renderWithSuspense(CompaniesDirectory)
    },
    {
        path: "/companies/:id",
        element: renderWithSuspense(CompanyDetails)
    },
    {
        path: "/cold-email",
        element: renderWithSuspense(ColdEmailAssistant)
    },
    {
        path: "/dashboard",
        element: renderWithSuspense(Dashboard)
    },
    // Admin / Recruiter routes
    {
        path: "/admin/companies",
        element: renderWithSuspense(Companies, true)
    },
    {
        path: "/admin/companies/create",
        element: renderWithSuspense(CompanyCreate, true)
    },
    {
        path: "/admin/companies/:id",
        element: renderWithSuspense(CompanySetup, true)
    },
    {
        path: "/admin/jobs",
        element: renderWithSuspense(AdminJobs, true)
    },
    {
        path: "/admin/jobs/create",
        element: renderWithSuspense(PostJob, true)
    },
    {
        path: "/admin/jobs/:id/application",
        element: renderWithSuspense(Applicants, true)
    },
    {
        path: "*",
        element: (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
                <h1 className="text-4xl font-extrabold text-slate-900 mb-2">404</h1>
                <p className="text-slate-500 text-sm mb-6">Page not found.</p>
                <a href="#/" className="px-5 py-2.5 rounded-xl bg-[#6A38C2] text-white font-semibold text-xs">
                    Return to INDEX Home
                </a>
            </div>
        )
    }
]);

function App() {
    return (
        <div>
            <RouterProvider router={appRouter} />
        </div>
    );
}

export default App;
