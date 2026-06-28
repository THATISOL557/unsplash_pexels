import React from "react";
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';
import { useForm } from 'react-hook-form';

const SearchBar = () => {

    const {register, handleSubmit, reset} = useForm();
    const dispatch = useDispatch();
    
    const submitHandler = (data) => {
        dispatch(setQuery(data.name));
        console.log(data.name);
        reset();
    }
  return (
    <>
        <div className=''>
            <form onSubmit={handleSubmit(submitHandler)} className='bg-(--c2) flex gap-2 justify-center p-4 '>
                <input  {...register('name')}
                required className='px-4 py-2 w-190 rounded-xl outline-none border border-neutral-100' 
                type="text"  
                placeholder='Search for photos and videos'/>
                <button className='text-white bg-red-600 px-3 py-2 rounded-xl hover:cursor-pointer active:scale-95'>
                    Search
                </button>
            </form>
        </div>
    </>
    
  )
}

export default SearchBar