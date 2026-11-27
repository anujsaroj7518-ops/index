import React, { useEffect, useState } from 'react';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { setSearchedQuery } from '@/redux/jobSlice';
import { Filter, RotateCcw } from 'lucide-react';

const filterData = [
    {
        filterType: "Location",
        array: ["Bangalore", "Delhi NCR", "Hyderabad", "Pune", "Mumbai", "Remote"]
    },
    {
        filterType: "Role / Track",
        array: ["Frontend Developer", "Backend Developer", "FullStack Developer", "DevOps Engineer", "Data Scientist"]
    },
    {
        filterType: "Job Type",
        array: ["Full Time", "Part Time", "Contract", "Internship"]
    }
];

const FilterCard = ({ setFilterValue }) => {
    const [selectedValue, setSelectedValue] = useState('');
    const dispatch = useDispatch();

    const changeHandler = (value) => {
        setSelectedValue(value);
        if (setFilterValue) setFilterValue(value);
    };

    const resetFilters = () => {
        setSelectedValue('');
        if (setFilterValue) setFilterValue('');
        dispatch(setSearchedQuery(''));
    };

    useEffect(() => {
        dispatch(setSearchedQuery(selectedValue));
    }, [selectedValue, dispatch]);

    return (
        <div className="w-full bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                    <Filter className="h-4 w-4 text-[#6A38C2]" />
                    <span>Filter Jobs</span>
                </div>
                {selectedValue && (
                    <button
                        onClick={resetFilters}
                        className="text-xs text-rose-600 hover:text-rose-700 font-medium flex items-center gap-1 cursor-pointer"
                    >
                        <RotateCcw className="h-3 w-3" />
                        <span>Reset</span>
                    </button>
                )}
            </div>

            <RadioGroup value={selectedValue} onValueChange={changeHandler} className="mt-4 space-y-5">
                {filterData.map((data, index) => (
                    <div key={index} className="space-y-2">
                        <h4 className="font-semibold text-xs text-slate-900 uppercase tracking-wider">
                            {data.filterType}
                        </h4>
                        <div className="space-y-1.5 pl-1">
                            {data.array.map((item, idx) => {
                                const itemId = `f-${index}-${idx}`;
                                return (
                                    <div key={itemId} className="flex items-center space-x-2">
                                        <RadioGroupItem value={item} id={itemId} className="text-[#6A38C2] border-slate-300" />
                                        <Label htmlFor={itemId} className="text-xs text-slate-600 cursor-pointer hover:text-slate-900 font-normal">
                                            {item}
                                        </Label>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </RadioGroup>
        </div>
    );
};

export default FilterCard;
