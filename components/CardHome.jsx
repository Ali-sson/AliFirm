import React from 'react'


function CardHome({ services, description, Icon}) {
  return (
    <div className='border-2 border-[#E0E0E0] flex flex-col items-center justify-center p-6 m-4 rounded-lg shadow-md
     hover:shadow-lg transition-shadow duration-300 bg-[#FFFFFF]'>
        <div className='flex flex-col'>
        {/* Icon */}
     {Icon && <Icon className="w-10 h-10 text-green-600 mb-4 border-2 border-green-600 rounded-full p-2 mt-4" />}
        <h1 className='text-[20px] font-[DM_Serif_Display] mb-1'>{services}</h1>
        <p className='text-sm text-gray-500 mb-2'>{description}</p>
        </div>
    </div>
  )
}

export default CardHome 