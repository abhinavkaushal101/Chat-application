import React from 'react'
import { Search } from 'lucide-react';
const ChatSearchBar = () => {
  return (
    <div className='w-full py-2'>
        <div className='flex w-[90%] mx-auto px-3 py-1 rounded-xl bg-gray-100 justify-center items-center'>
            <input className='w-full border-none outline-none bg-transparent py-2 px-2 ' type="text" placeholder='Search or start a new chat'  />
            <button className='cursor-pointer'> <Search /></button>
        </div>
    </div>
  )
}

export default ChatSearchBar