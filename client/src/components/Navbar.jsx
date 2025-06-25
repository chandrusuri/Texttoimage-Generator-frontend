import React from 'react'
import {assets} from '../assets/assets'
import { useNavigate } from 'react-router-dom';


const Navbar = () => {
  
    const navigate = useNavigate();

    const handleClick = () => {
        navigate('/');
    };
    const handleButtonClick=()=>{
        navigate('/result');
    }
    
    return (
    <div className='flex  items-center justify-between py-4'>
        <img src={assets.logo} alt="logo" className='w-28 sm:w-32 lg:w-40 cursor-pointer' onClick={handleClick}/>
        <div>
            <div className='flex items-center gap-2 sm:gap-5 '>
                <p className='cursor-pointer' onClick={handleClick}>Home</p>
                <button className='bg-zinc-800 text-white py-2 px-1 sm:px-10 text-sm rounded-full cursor-pointer' onClick={handleButtonClick}>Generate</button>
            </div>
        </div>
    </div>
  )
}

export default Navbar