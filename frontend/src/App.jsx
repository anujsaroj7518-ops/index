import { createHashRouter, RouterProvider } from 'react-router-dom';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Home from './components/Home';
import Jobs from './components/Jobs';
import Browse from './components/Browse';
import Profile from './components/Profile';
import JobDescription from './components/JobDescription';
import Referrals from './components/referrals/Referrals';
import Community from './components/community/Community';
import CompaniesDirectory from './components/companies/CompaniesDirectory';
import CompanyDetails from './components/companies/CompanyDetails';
import ColdEmailAssistant from './components/ai/ColdEmailAssistant';
import Dashboard from './components/dashboard/Dashboard';
import Companies from './components/admin/Companies';
import CompanyCreate from './components/admin/CompanyCreate';
import CompanySetup from './components/admin/CompanySetup';
import AdminJobs from "./components/admin/AdminJobs";
import PostJob from './components/admin/PostJob';
import { Applicants } from './components/admin/Applicants';
import ProtectedRoute from './components/admin/ProcetedRoute';

const appRouter = createHashRouter([
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/signup',
        element: <Signup />
    },
    {
        path: "/jobs",
        element: <Jobs />
    },
    {
        path: "/description/:id",
        element: <JobDescription />
    },
    {
        path: "/browse",
        element: <Browse />
    },
    {
        path: "/profile",
        element: <Profile />
    },
    {
        path: "/referrals",
        element: <Referrals />
    },
    {
        path: "/community",
        element: <Community />
    },
    {
        path: "/companies",
        element: <CompaniesDirectory />
    },
    {
        path: "/companies/:id",
        element: <CompanyDetails />
    },
    {
        path: "/cold-email",
        element: <ColdEmailAssistant />
    },
    {
        path: "/dashboard",
        element: <Dashboard />
    },
    // Admin / Recruiter routes
    {
        path: "/admin/companies",
        element: <ProtectedRoute><Companies /></ProtectedRoute>
    },
    {
        path: "/admin/companies/create",
        element: <ProtectedRoute><CompanyCreate /></ProtectedRoute>
    },
    {
        path: "/admin/companies/:id",
        element: <ProtectedRoute><CompanySetup /></ProtectedRoute>
    },
    {
        path: "/admin/jobs",
        element: <ProtectedRoute><AdminJobs /></ProtectedRoute>
    },
    {
        path: "/admin/jobs/create",
        element: <ProtectedRoute><PostJob /></ProtectedRoute>
    },
    {
        path: "/admin/jobs/:id/application",
        element: <ProtectedRoute><Applicants /></ProtectedRoute>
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
