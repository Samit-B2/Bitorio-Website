import React from 'react';
import { BlockA } from './BlockA';
import { BlockB } from './BlockB';
import { check, development_icon ,development_bg} from '../assets/icons.js';

const coreData = {
  title: 'Our Core Offerings',
  description: 'Our End-to-End Product Engineering Services',
  services: [
    { icon: check.src, title: 'Blockchain & Web3 Development' },
    { icon: check.src, title: 'AI & Machine Learning Solutions' },
    { icon: check.src, title: 'Custom Software & SaaS Development' },
    { icon: check.src, title: 'Custom Token Development' },
    { icon: check.src, title: 'Devops & CI/CD Pipelines' },
    { icon: check.src, title: 'UI/UX for Web & Mobile' },
  ]
};

const blockchainSolutions = [
  { icon: development_icon.src, title: 'DEX/CEX & NFT Platforms' },
  { icon: development_icon.src, title: 'Token Development' },
  { icon: development_icon.src, title: 'DeFi Modules' },
  { icon: development_icon.src, title: 'Private Chains & DAO Tools' }
];

export const CoreOfferings = () => {
  return (
    <section className="w-full px-4 py-12 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className=" mx-auto flex flex-col lg:flex-row gap-10 items-center border border-white">
        <BlockA data={coreData} />
        <BlockB data={blockchainSolutions} bgImg={development_bg.src}/>
      </div>
    </section>
  );
};
