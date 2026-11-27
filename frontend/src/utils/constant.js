const BASE_URL = import.meta.env.VITE_BACKEND_URL || (import.meta.env.DEV ? "http://localhost:8000" : "https://job-portal-backend-t8a4.onrender.com");

export const USER_API_END_POINT = `${BASE_URL}/api/v1/user`;
export const JOB_API_END_POINT = `${BASE_URL}/api/v1/job`;
export const APPLICATION_API_END_POINT = `${BASE_URL}/api/v1/application`;
export const COMPANY_API_END_POINT = `${BASE_URL}/api/v1/company`;
export const REFERRAL_API_END_POINT = `${BASE_URL}/api/v1/referral`;
export const COMMUNITY_API_END_POINT = `${BASE_URL}/api/v1/community`;
export const AI_API_END_POINT = `${BASE_URL}/api/v1/ai`;
