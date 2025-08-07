import React from 'react';

export const BlockB = ({ data, bgImg }) => {
  return (
    <div
      className="flex-1 grid grid-cols-2 gap-4 p-6 rounded-xl bg-black backdrop-blur-md  border-40 border-black bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImg})`,
      }}
    >
      {data.map((item, index) => (
        <div
          key={index}
          className="flex  flex-col items-center justify-center p-4 bg-black/30 rounded-md text-center text-white min-h-[100px] border border-white/40"
        >
          <img src={item.icon} alt={item.title} className="w-20 h-20 mb-2" />
         <p className="text-white text-center font-medium text-[20px] leading-none tracking-tightest font-sans">
  {item.title}
</p>

        </div>
      ))}
    </div>
  );
};

