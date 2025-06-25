import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { motion } from "motion/react"


const Result = () => {
  
    const [image, setImage] = useState(assets.resultimg)
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [loading, setLoading] = useState(false)
    const [input, setInput] = useState('')

    const onSubmitHandler = async (e) => {
  e.preventDefault();
  if (!input.trim()) return;

  console.log("User input prompt:", input);
  setLoading(true);
  setIsImageLoaded(false);

  const formData = new FormData();
  formData.append("prompt", input);

  try {
    const response = await fetch("http://localhost:8080/api/image/generate", {
      method: "POST",
      body: formData,
    });

    console.log("Response status:", response.status, "Success:", response.ok);

    if (!response.ok) throw new Error("Image generation failed");

    const blob = await response.blob();
    console.log("Image blob:", blob);

    const imageUrl = URL.createObjectURL(blob);
    console.log("Image URL:", imageUrl);

    setImage(imageUrl);
    setIsImageLoaded(true);
  } catch (error) {
    console.error("Error generating image:", error);
    alert("Something went wrong while generating the image.");
  } finally {
    setLoading(false);
  }
};


    return (
    <motion.form 
    initial={{ opacity: 0.2, y: 100 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    onSubmit={onSubmitHandler} className='flex flex-col min-h-[90vh] justify-center items-center'>
        <div>
            <div className='relative'>
                <img className='max-w-sm rounded' src={image} alt="" />
                <span className={`absolute bottom-0 left-0 h-1 bg-blue-500 ${loading? 'w-full transition-al duration-[10s]':'w-0'}`}></span>
            </div>
            <p className={!loading? 'hidden':''}>Loading...</p>
        </div>

        {!isImageLoaded &&
        <div className='flex w-full max-w-xl bg-neutral-500 text-white text-sm p-0.5 mt-10 rounded-full'>
           <input onChange={e=>setInput(e.target.value)} value={input} type="text" placeholder='Describe what you want to generate' className='flex-1 bg-transparent outline-none ml-8
           max-sm:w-20 text-white'/> 
           <button type='submit' className='bg-zinc-900 px-10 sm:px-16 py-3 rounded-full cursor-pointer'>Generate</button>
        </div>
        }

        {isImageLoaded &&

        <div className='flex gap-2 flex-wrap justify-center text-white text-sm p-0.5 mt-10 rounded-full'>
            <p className='bg-transparent border border-zinc-900 text-black px-8 py-3 rounded-full cursor-pointer' onClick={()=>{setIsImageLoaded(false); setInput('');}}>Generate Another</p>
            <a href={image} download className='bg-zinc-900 px-10 py-3 rounded-full cursor-pointer'>Download</a>
        </div>
        }
    </motion.form>
  )
}

export default Result