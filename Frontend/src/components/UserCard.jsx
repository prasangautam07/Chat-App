import React from 'react'
import  image  from '../assets/react.svg'


export const UserCard = ({ user, onClick, isSelected }) => {
  return (
    <div
      onClick={() => onClick && onClick(user)}
      className={`flex p-3 w-full rounded-lg items-center cursor-pointer transition-colors ${isSelected ? 'bg-gray-100' : 'hover:bg-gray-100'}`}
    >
        <div className='p-2 rounded-full flex items-center'><img src={image} alt=""  className=' items-center'/></div>
        <div className='w-full'>
            <div className='flex justify-between gap-5 w-full'>
                <p className='font-semibold'>{user.fullname}</p>
                <p className='text-gray-600 text-sm'>10:34 AM</p>
            </div>
            <p className='text-gray-600 text-sm'>This is my last message</p>
        </div>
    </div>
  )
}
