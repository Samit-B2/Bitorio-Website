import React from 'react';

export const BlockA = ({ data }) => {
  return (
    <div className="flex-1 text-white">
      <h2 className="text-[48px] leading-[80px] font-bold font-sans text-blue-500 mb-2">
  {data.title}
</h2>

    <p className="text-[18px] leading-[64px] font-normal font-sans text-gray-300 mb-6 leading-2">
  {data.description}
</p>


      <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
        {data.services.map((service, index) => (
          <div key={index} className="flex items-center justify-center space-x-3 ">
            <img src={service.icon} alt={service.title} className="w-8 h-8" />
         <div className='flex flex-col items-start justify-center  w-full h-[36px]'>
  <p className="text-[18px]  text-start font-normal font-sans text-gray-300  ">{service.title}</p>
  </div>


          </div>
        ))}
      </div>

      <button className="mt-6 px-6 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full hover:opacity-90 transition">
        Explore All →
      </button>
    </div>
  );
};
