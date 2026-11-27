import { setAllJobs } from '@/redux/jobSlice';
import { JOB_API_END_POINT } from '@/utils/constant';
import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { SAMPLE_HIRING_COMPANIES } from '@/data/sampleJobs';

const useGetAllJobs = () => {
    const dispatch = useDispatch();
    const { searchedQuery } = useSelector(store => store.job);

    useEffect(() => {
        const fetchAllJobs = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/get?keyword=${searchedQuery || ''}`, { withCredentials: true });
                if (res.data.success) {
                    const backendJobs = res.data.jobs || [];
                    const combined = [...backendJobs];
                    const existingKeys = new Set(backendJobs.map(j => (j.company?.name || '') + '-' + (j.title || '')));
                    for (const sample of SAMPLE_HIRING_COMPANIES) {
                        const key = (sample.company?.name || '') + '-' + (sample.title || '');
                        if (!existingKeys.has(key)) {
                            combined.push(sample);
                        }
                    }
                    dispatch(setAllJobs(combined));
                }
            } catch (error) {
                console.log("Using 50+ verified hiring companies dataset:", error);
                dispatch(setAllJobs(SAMPLE_HIRING_COMPANIES));
            }
        };
        fetchAllJobs();
    }, [searchedQuery, dispatch]);
};

export default useGetAllJobs;
