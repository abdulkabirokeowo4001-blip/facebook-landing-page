import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
    <div className='w-[100%]  h-15 flex items-center justify-around border-solid '>
      <div className='w-70 flex gap-2' >
        <i class="fa-brands fa-facebook text-4xl text-blue-600"></i>
        <div className='flex  w-80 bg-gray-200 items-center  gap-1 justify-center rounded-full'>
            <i class="fa-solid fa-magnifying-glass text-1xl"></i>
            <input type="search p"placeholder='Search Facebook'/>
        </div>

      </div>
      <div className=' ml-20 w-[45%] flex gap-2 justify-center'>
       <div className=' w-30 relative inline-block group rounded-md hover:bg-gray-100'>
        <div className='p-2 w-30 justify-center flex rounded-lg hover:  cursor-pointer'>
          <i class="fa-regular fa-house text-2xl " ></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-20 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out ml-5 pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white ' >Home</a>
   
 
        </div>
       </div>
       <div className=' rounded-md w-30 relative inline-block group hover:bg-gray-100 '>
        <div className='p-2 w-30 justify-center flex rounded-lg hover:  cursor-pointer'>
          <i class="fa-solid fa-user-group text-2xl text-gray-500"></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-20 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out ml-5 pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white ' >Friends</a>
   
 
        </div>
       </div>
       <div className=' w-30 relative inline-block group hover:bg-gray-100 rounded-md'>
        <div className='p-2 w-30 justify-center flex rounded-lg hover:  cursor-pointer'>
          <i class="fa-solid fa-clapperboard text-2xl text-gray-400 " ></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-20 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out ml-5 pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white' >Reels</a>
   
 
        </div>
       </div>
       <div className=' w-30 relative inline-block group hover:bg-gray-100 rounded-md' >
        <div className='p-2 w-30 justify-center flex rounded-lg hover:  cursor-pointer'>
          <i class="fa-solid fa-shop text-2xl"></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-20 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out ml-5 pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white px-5' >Marketplace</a>
   
 
        </div>
       </div>
       <div className=' w-30 relative inline-block group hover:bg-gray-100 rounded-md'>
        <div className='p-2 w-30 justify-center flex rounded-lg hover:  cursor-pointer'>
          <i class="fa-solid fa-people-group text-2xl"></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-20 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out ml-5 pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white ' >Groups</a>
   
 
        </div>
       </div>
      
      </div>
      <div className='  w-80 flex gap-5 justify-around'>
        <div className=' w-15 relative inline-block group hover:bg-gray-100 rounded-md'>
        <div className='p-2 w-10 ml-2 justify-center flex rounded-full hover:  cursor-pointer '>
          <i class="fa-solid fa-grip text-2xl"></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-15 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out  pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white ' >Menu</a>
   
 
        </div>
       </div>
        <div className=' w-15 relative inline-block group hover:  cursor-pointer '>
        <div className='p-2 ml-5   justify-center flex rounded-full hover:bg-gray-100 rounded-md'>
          <i class="fa-brands fa-facebook-messenger text-2xl"></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-20 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out  pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white ' >Messenger</a>
   
 
        </div>
       </div>
        <div className=' w-28 relative inline-block group  hover:  cursor-pointer'>
        <div className='p-2 ml-5  flex justify-center items-center rounded-full hover:bg-gray-100 rounded-md '>
       <i class="fa-solid fa-bell text-2xl" ></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-24 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out  pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white ' >Notifications</a>
   
 
        </div>
       </div>
        <div className=' w-15 relative inline-block group hover:bg-gray-100 rounded-md'>
        <div className='p-2 w-10 ml-2 justify-center flex rounded-full hover:  cursor-pointer '>
        <i class="fa-solid fa-user text-2xl" ></i>
        </div>
        <div className=' absolute  flex justify-center bg-blue-500 w-15 rounded-md shadow-lg
        opacity-o scale-1 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 ease-in-out  pointer-events-none group-hover:pointer-events-auto hdidden'>
          <a href="#"className='py-1 text-white' >Profile</a>
   
 
        </div>
       </div>

      </div>
      
    </div>
    {/* body content */}
    <div className='flex bg-gray-100 w-[100%]'>
      <div className='w-[25%] bg-gray-200 pt-5 px-2 h-140 '>
       
        <div className='flex  justify-between items-center p-1 '>
          <h1 className='text-2xl font-bold'>Friends</h1>
          <div className='bg-gray-300 p-2 rounded-full hover:bg-gray-400'>
            <a href="settings.html" target='_blank'><i class="fa-solid fa-gear text-2xl"></i></a>
          </div>
        </div>
        <div>
          <div className='flex justify-between items-center mt-5 p-1  hover:bg-gray-300 rounded-lg'>
            <div className='flex  items-center gap-2'>
             <div className='p-2 bg-blue-700 rounded-full'>
              <i class="fa-solid fa-user-group text-2xl text-white"></i>
             </div>
             <h1 className='font-semibold'>Home</h1>
             </div>
             

          </div>
        </div>
        <div className='flex justify-between items-center mt-5 p-1  hover:bg-gray-300 rounded-lg'>
        <div className='flex items-center gap-2'>
           <div className='p-2 bg-gray-400 rounded-full'>
          <i class="fa-solid fa-user-clock"></i>
         </div>
         <h1 className='font-semibold'>Friend requests</h1>
        </div>
         <a href="#" target='_blank'><i class="fa-solid fa-greater-than font-semibold"></i></a>
        </div>
        <div className='flex justify-between items-center mt-5 p-1  hover:bg-gray-300 rounded-lg'>
        <div className='flex items-center gap-2'>
           <div className='p-2 bg-gray-400 rounded-full'>
          <i class="fa-solid fa-user-plus"></i>
         </div>
         <h1 className='font-semibold'>Suggestions </h1>
        </div>
         <a href="#" target='_blank'><i class="fa-solid fa-greater-than font-semibold"></i></a>
        </div>
        <div className='flex justify-between items-center mt-5 p-1  hover:bg-gray-300 rounded-lg'>
        <div className='flex items-center gap-2'>
           <div className='p-2 bg-gray-400 rounded-full'>
          <i class="fa-solid fa-user-minus"></i>
         </div>
         <h1 className='font-semibold'>All Friends</h1>
        </div>
         <a href="#" target='_blank'><i class="fa-solid fa-greater-than font-semibold"></i></a>
        </div>
        <div className='flex justify-between items-center mt-5 p-1  hover:bg-gray-300 rounded-lg'>
        <div className='flex items-center gap-2'>
           <div className='p-2 bg-gray-400 rounded-full'>
          <i class="fa-solid fa-gift"></i>
         </div>
         <h1 className='font-semibold'>Birthdays</h1>
        </div>
        </div>
        <div className='flex justify-between items-center mt-5 p-1  hover:bg-gray-300 rounded-lg'>
        <div className='flex items-center gap-2'>
           <div className='p-2 bg-gray-400 rounded-full'>
          <i class="fa-solid fa-user-minus"></i>
         </div>
         <h1 className='font-semibold'>Custom lists</h1>
        </div>
         <a href="#" target='_blank'><i class="fa-solid fa-greater-than font-semibold"></i></a>
        </div>
        

      </div>
      {/* news feed section */}
      <div className=''>
        
      </div>
      
    </div>

   </div>
  )
}

export default App
