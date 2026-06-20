import React, { use, useEffect } from 'react'
import { useAppContext } from '../context/AppContext';

const Loading = () => {
  const {navigate} = useAppContext()
  const{fetchUser} = useAppContext()

  useEffect(()=>{
    const timeOut = setTimeout(()=>{
      fetchUser()
      navigate('/')
    },8000)
    return()=>clearTimeout(timeOut)
  },[])
  return (
    <div className='bg-linear-to-b from-[#531B81] to-[#29184B] backdrop-opacity-60 flex items-center justify-center h-screen w-screen text-white text-2xl'>
      <div className="w-10 h-10 rounded-full border-3 border-white border-t-transparent animate-spin"></div>
        
    </div>
  )
}

export default Loading