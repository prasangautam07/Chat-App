import React, { useState, useEffect } from 'react'
import  image  from '../assets/react.svg'
import { isUserOnline, onUserStatusChange } from '../services/socketService'


export const UserCard = ({ user, onClick, isSelected }) => {
  const [isOnline, setIsOnline] = useState(false);
  console.log(user)

  useEffect(() => {
    // Check initial online status
    setIsOnline(isUserOnline(user._id));

    // Subscribe to status changes
    const unsubscribe = onUserStatusChange((data) => {
      if (data.userId === user._id) {
        setIsOnline(data.isOnline);
      }
    });

    return unsubscribe;
  }, [user._id]);

  return (
    <div
      onClick={() => onClick && onClick(user)}
      className={`flex p-3 w-full rounded-lg items-center cursor-pointer transition-colors ${isSelected ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
    >
        <div className='p-2 rounded-full flex items-center relative'><img src={user?.avatar || image} alt=""  className=' items-center w-14 h-12 rounded-full object-cover'/>
          <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}></div>
        </div>
        <div className='w-full'>
            <div className='flex justify-between gap-5 w-full'>
                <p className='font-semibold'>{user.fullname}</p>
                <p className='text-gray-600 text-sm'>10:34 AM</p>
            </div>
            <p className='text-gray-600 text-sm ml-2'>{ 'last message| No messages yet'}</p>
        </div>
    </div>
  )
}
