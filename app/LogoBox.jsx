import React from 'react'
import { logoOne } from './assets/icons.js'

export const LogoBox = () => {
  const logoData = [
    {
      id: 1,
      src: logoOne.src,
      alt: 'Logo One',
      title: 'Logo One',
      description: 'This is the first logo in our collection.'
    },
    {
      id: 2,
      src: logoOne.src,
      alt: 'Logo Two',
      title: 'Logo Two',
      description: 'This is the second logo in our collection.'
    },
    {
      id: 3,
      src: logoOne.src,
      alt: 'Logo Two',
      title: 'Logo Two',
      description: 'This is the second logo in our collection.'
    },
    {
      id: 4,
      src: logoOne.src,
      alt: 'Logo Two',
      title: 'Logo Two',
      description: 'This is the second logo in our collection.'
    },
    {
      id: 5,
      src: logoOne.src,
      alt: 'Logo Two',
      title: 'Logo Two',
      description: 'This is the second logo in our collection.'
    }
  ];

  return (
    <div className='flex flex-wrap justify-center items-center o overflow-ellipsis  gap-[56px] w-full'>
      {logoData.map((logo) => (
     <div key={logo.id} className="logo-box">
  <img
    src={logo.src}
    alt={logo.alt}
    className="min-w-[201px] min-h-[60px] object-contain"
  />
</div>

      ))}
    </div>
  );
};
