import React from 'react'
import  image  from '../assets/react.svg'
import { useUser } from '../UserContext';

export const ProfileCard = () => {
    const { user } = useUser();
  return (
    <div className=' p-3 pt-6 text-black'>
        <div className='flex gap-3'>
            <div className='p-2 rounded-full flex items-center'><img src={image} alt=""  className=' items-center'/></div>
            <div>
                <h1 className='text-xl font-semibold'>{user?.fullname} </h1>
                <p className='text-gray-600'>@{user?.username}</p>
            </div>
        </div>
    </div>
  )
}
