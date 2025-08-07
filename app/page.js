import Image from "./assets/Image.png";
import Frame from "./assets/Frame1.png";
import Ellipse2 from "./assets/Ellipse 2.png";
import image3 from "./assets/image3.png";
import cardicons from "./assets/cardicons.png";
import check_small from "./assets/check_small.png";
import Vector from "./assets/Vector.png";
import Crypto from "./assets/crypto.png";
import Language from "./assets/Language.png";
import Blockchain from "./assets/blockchain.png";
import Global from "./assets/Global.png";
import pic from "./assets/pic.png"
import { LogoBox } from "./LogoBox";
import { CoreOfferings } from "./Co-Offerings/CoreOfferings";

 
export default function Home() {
  return (
    <div className="bg-[#000000] w-full font-sans text-[#ffffff] z-1 relative text-sm font-thin  text-[12px]">
      {/* navbar */}
      <img src={Ellipse2.src} className=" z-10 absolute " />
      <nav className="flex justify-between items-center max-h-[80px] z-10 p-5">
        <div>
          <img src={Image.src} className="w-[105px]" />
        </div>
        {/* list */}
        <ul className="  flex gap-6  ">
          <li>Home</li>
          <li>Services</li>
          <li>Industries</li>
          <li>Our Work</li>
          <li>Platform</li>
          <li>About Us</li>
        </ul>
        <button className="px-4 bg-gradient-to-r from-[#0093E5]  to-[#290093] py-2  text-[12px] rounded-3xl sm:flex-col ">Lets Connect</button>

      </nav>
      {/* Hero 1 */}
      <section className="  mt-[50px]  h-[350px]  w-[90%] font-inter mx-auto flex justify-between ">
        {/* left div */}
        <div className="flex flex-col jusify-between gap-[30px] w-[40%] justify-start ">

          <p className="text-2xl font-bold leading-10">Engineering the Future with, <span className="text-[18B9FA]">Software, Blockchain & AI</span></p>
          <p className="leading-5">Bitorio Tech is a full-stack technology company delivering blockchain development, AI/ML automation, and custom software development services to startups, scaleups, and enterprises. Whether you're
            building a decentralized exchange (DEX), launching a token, or
            scaling a cloud-native SaaS product, we provide secure,
            scalable, and SEO-optimized digital solutions.</p>
          <div className="flex gap-[30px]">
            <button className="px-4 bg-gradient-to-r from-[#0093E5]  to-[#290093] py-2 font-inter text-[12px] rounded-3xl ">Get in Touch</button>
            <button className="px-4 bg-gradient-to-r from-[#0093E5]  to-[#290093] py-2 font-inter text-[12px] rounded-3xl ">Book a Demo</button>
          </div>

        </div>
        {/* right div */}
        <div className="w-[40%] ">
          <img src={Frame.src} />
        </div>


      </section>

      {/* buttons */}
      <div className=" w-[50%] ml-[50px] flex gap-[20px] flex-wrap flex-row">
        <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Fintech & DeFi</button>
        <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Healthcare</button>
        <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Saas & Enterprise</button>
        <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Gaming & Metaverse</button>
        <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Supply Chain & Logistics</button>
        <button className=" p-3 text-white bg-[#101010] stroke-2 rounded-full border-[1px] border-[#343434]">Ecommerce</button>

      </div>

      {/* Icons */}
      {/* <div className=" flex  w-[90%] mx-auto">
        <img className=" w-[180px] " src={image3.src} />
        <img src={image3.src} />
        <img src={image3.src} />
        <img src={image3.src} />
        <img src={image3.src} />
        <img src={image3.src} />
      </div> */}
         <LogoBox />

      {/* Our Core Offering */}
      <CoreOfferings />
      <section className="w-10/11 mx-auto grid lg:grid-cols-2 sm:grid-cols-1 gap-4 mt-[30px] p-8">
        {/* left div */}
        <div className="flex flex-wrap gap-[30px]  w-[90%]">
          {/* card */}
          <div className="flex p-6 justify-center items-center flex-col gap-[30px] border-[2px] border-[#1A1C29]">
            <img src={cardicons.src} className="" />
            <p>Token Development</p>
          </div>
          <div className="flex p-6 justify-center items-center flex-col gap-[30px] border-[2px] border-[#343434]">
            <img src={cardicons.src} className="" />
            <p>Token Development</p>
          </div>
          <div className="flex p-6 justify-center items-center flex-col gap-[30px] border-[2px] border-[#343434]">
            <img src={cardicons.src} className="" />
            <p>Token Development</p>
          </div>
          <div className="flex p-6 justify-center items-center flex-col gap-[30px] border-[2px] border-[#343434]">
            <img src={cardicons.src} className="" />
            <p>Token Development</p>
          </div>

        </div>
        {/* right div */}
        <div className="flex flex-col gap-[30px]  ">
          <p className=" text-3xl text-[#18B9FA] font-bold">Our Core Offering</p>
          <p>Our End-to-End Product Engineering Services:</p>

          <div className="flex gap-[40px] flex-wrap mt-[50px]">
            <div className="flex gap-2 items-center">
              <img src={check_small.src} className="text-blue-500" />
              <p>Blockchain & Web3 Development</p>
            </div>

            <div className="flex gap-2 items-center">
              <img src={check_small.src} className="text-blue-500" />
              <p>Blockchain & Web3 Development</p>
            </div>

            <div className="flex gap-2 items-center">
              <img src={check_small.src} className="text-blue-500" />
              <p>Blockchain & Web3 Development</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src={check_small.src} className="text-blue-500" />
              <p>Blockchain & Web3 Development</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src={check_small.src} className="text-blue-500" />
              <p>Blockchain & Web3 Development</p>
            </div>
            <div className="flex gap-2 items-center">
              <img src={check_small.src} className="text-blue-500" />
              <p>Blockchain & Web3 Development</p>
            </div >
            <div className=" mt-[30px]">
              <button className="px-4 bg-gradient-to-r from-[#0093E5]  to-[#290093] py-2 font-inter text-[12px] rounded-3xl sm:flex-col ">Lets Connect</button>
            </div>
          </div>
        </div>



      </section>

      {/* Key Benefits for Your Business */}
      <div className=" w-7/11 flex flex-wrap gap-[20px] mx-auto mt-[30px] p-4 justify-center items-center md:flex-col lg:flex-row">
        <p className="text-center text-[#4CD2FF] font-bold text-3xl">Key Benefits for Your Business</p>

        <div className=" w-[325px]  ">
          {/* card */}
          <div className="flex gap-4 rounded-xl bg-[#1E1E1E] p-2 justify-center items-center">
            <img src={Vector.src} />
            <div className=" flex flex-col ">
              <p>Compliance Assurance</p>
              <p>Adheres to India’s AML & CTF standards</p>
            </div>

          </div>
        </div>

        <div className=" w-[325px] ">
          {/* card */}
          <div className="flex gap-4 rounded-xl bg-[#1E1E1E] p-2 items-center">
            <img src={Vector.src} />
            <div className=" flex flex-col ">
              <p>Compliance Assurance</p>
              <p>Adheres to India’s AML & CTF standards</p>
            </div>

          </div>
        </div>
        <div className=" w-[325px] ">
          {/* card */}
          <div className="flex gap-4 rounded-xl bg-[#1E1E1E] p-2 items-center">
            <img src={Vector.src} />
            <div className=" flex flex-col ">
              <p>Compliance Assurance</p>
              <p>Adheres to India’s AML & CTF standards</p>
            </div>

          </div>
        </div>
        <div className=" w-[325px] ">
          {/* card */}
          <div className="flex gap-4 rounded-xl bg-[#1E1E1E] p-2 items-center">
            <img src={Vector.src} />
            <div className=" flex flex-col ">
              <p>Compliance Assurance</p>
              <p>Adheres to India’s AML & CTF standards</p>
            </div>

          </div>
        </div>
      </div>
      {/*  Our Tech Stack */}
      <div className="mx-auto w-10/11 p-3 ">
        <p className="text-3xl text-center font-bold mt-[40px] leading-1.2 letter-spacing-[30px] text-[#4CD2FF]">Our Tech Stack</p>
        <p className="text-[#A4A7AE]  text-center mt-[30px] mb-[30px]">Discover the powerful features that make our platform stand out</p>
        <div className=" grid lg:grid-cols-2 gap-[30px]   p-4 justify-center sm:grid-cols-1 ">
          {/* left upper */}
          <div className=" p-3 flex flex-col  gap-[20px]  border-2 border-[#212429] rounded-xl">
            <p className="font-bold text-xl">Ready to go services</p>
            <p className=" text-[#A6A7AD]"> Streamlining solutions for swift success</p>
            {/* buttons */}
            <div className="flex flex-wrap gap-[20px] ">
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Crypto</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Design</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Blockchain</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>AI & ML</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>NFT</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Web3</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Metaverse</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Token</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Gaming</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Decentalized</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>DevOps</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Saas & Enterprises</p>
              </buttons>

            </div>
          </div>
          {/* right upper */}
          <div className="border-2 border-[#212429]  rounded-xl  flex items-center justify-center  ">
            <img src={Language.src} className="" />

          </div>


        </div>
        {/* lower div */}

        <div className="grid grid-cols-3 gap-[10px]">
          <div className="p-2 flex flex-col  gap-[10px] border-2 border-[#212429]  rounded-xl ">
            <p className="font-bold text-xl">Ready to go services</p>
            <p className=" text-[#A6A7AD]"> Streamlining solutions for swift success</p>
            {/* lower 3 divs */}
            <div className="flex flex-wrap gap-[20px] ">
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Crypto</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Design</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Blockchain</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>AI & ML</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>NFT</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Web3</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Metaverse</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Token</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Gaming</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Decentalized</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>DevOps</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Saas & Enterprises</p>
              </buttons>

            </div>
          </div>
          <div className=" p-3 flex flex-col  gap-[20px]  border-2 border-[#212429] rounded-xl">
            <p className="font-bold text-xl">Ready to go services</p>
            <p className=" text-[#A6A7AD]"> Streamlining solutions for swift success</p>
            <img src={Blockchain.src} />

          </div>

          <div className="p-3 flex flex-col  gap-[20px] border-2 border-[#212429]   rounded-xl">
            <p className="font-bold text-xl">Ready to go services</p>
            <p className=" text-[#A6A7AD]"> Streamlining solutions for swift success</p>
            {/* buttons */}
            <div className="flex flex-wrap gap-[20px] ">
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Crypto</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Design</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Blockchain</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>AI & ML</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>NFT</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Web3</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Metaverse</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Token</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Gaming</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Decentalized</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>DevOps</p>
              </buttons>
              <buttons className="flex gap-[15px] bg-[#09070A] border-2 border-[#241A29] p-2 rounded-lg items-center">
                <img src={Crypto.src} />
                <p>Saas & Enterprises</p>
              </buttons>

            </div>
          </div>
        </div>




      </div>
      <div className="mx-auto w-9/11 mt-[50px]">
        {/* Our Project Portfolio */}
        <div className="grid grid-cols-4 gap-[20px]">
          <div className="col-span-2  space-y-2.5">
            <p className="text-2xl font-semibold text-white tracking-wide">Our Project Portfolio</p>
            <p className=" text-white">Blockchain & Crypto Platforms</p>
            <p className=" text-white">. Built by Bitorio. Built for the Future.</p>

            <button className="bg-[#446AD3] mt-[30px] rounded-2xl p-2 px-4">Explore All</button>
          </div>
          <div className=" space-y-8 border-2 border-[#bdb0b034]  rounded-xl p-4">

            <button className="bg-[#446AD3] rounded-2xl p-2 px-4">Block Fund</button>
            <p className="font-thinbold text-[18px] text-white">Crypto Fund Incubator</p>
            <p className="text-[#979797] ">View Project</p>

          </div>
          <div className=" space-y-8 border-2 border-[#bdb0b034]  rounded-xl p-4">

            <button className="bg-[#446AD3] rounded-2xl p-2 px-4">Block Fund</button>
            <p className="font-thinbold text-[18px] text-white">Crypto Fund Incubator</p>
            <p className="text-[#979797] ">View Project</p>

          </div>
          <div className=" space-y-8 border-2 border-[#bdb0b034]  rounded-xl p-4">

            <button className="bg-[#446AD3] rounded-2xl p-2 px-4">Block Fund</button>
            <p className="font-thinbold text-[18px] text-white">Crypto Fund Incubator</p>
            <p className="text-[#979797] ">View Project</p>

          </div>
          <div className=" space-y-8 border-2 border-[#bdb0b034]  rounded-xl p-4">

            <button className="bg-[#446AD3] rounded-2xl p-2 px-4">Block Fund</button>
            <p className="font-thinbold text-[18px] text-white">Crypto Fund Incubator</p>
            <p className="text-[#979797] ">View Project</p>

          </div>
          <div className=" space-y-8 border-2 border-[#bdb0b034]  rounded-xl p-4">

            <button className="bg-[#446AD3] rounded-2xl p-2 px-4">Block Fund</button>
            <p className="font-thinbold text-[18px] text-white">Crypto Fund Incubator</p>
            <p className="text-[#979797] ">View Project</p>

          </div>
          <div className=" space-y-8 border-2 border-[#bdb0b034]  rounded-xl p-4">

            <button className="bg-[#446AD3] rounded-2xl p-2 px-4">Block Fund</button>
            <p className="font-thinbold text-[18px] text-white">Crypto Fund Incubator</p>
            <p className="text-[#979797] ">View Project</p>

          </div>
        </div>
      </div>
      {/* Global Compliances */}
      <div className=" lg:flex-row sm:flex-col justify-around mx-auto w-9/11 flex  mt-[50px]   ">

        {/* left div */}
        <div className="flex flex-col gap-[30px] w-[50%] justify-start  p-4 ">
          <p className="text-3xl font-bold text-[#E2E2E2] ">Global Compliances at the Core</p>
          <p className="text-[#E2E2E2] text-[16px] leading-1.2 tracking-wider">Our platform is built with robust compliance frameworks to meet global regulatory standards. We strictly adhere to India’s FIU guidelines, UAE’s VARA regulations, US FinCEN requirements, and the European Union’s GDPR for data privacy. This ensures secure, lawful operations across jurisdictions while protecting user data and maintaining the highest levels of integrity and transparency.</p>

          <p className="text-[18px] ">Read More</p>
        </div>
        {/* right div */}
        <div className="flex flex-col gap-[20px] w-[50%] items-center p-3" >
          <div className="flex flex-row gap-[20px]">
            <div className="flex flex-col gap-[10px] justify-center items-center bg-[#0B0F15] p-4 px-[28px] rounded-2xl">

              <img src={Global.src} className="w-16" />
              <p>FinCEN</p>
              <div>(US)</div>
            </div>
            <div className="flex flex-col gap-[10px] justify-center items-center bg-[#0B0F15] p-4 px-[28px] rounded-2xl">

              <img src={Global.src} className="w-16" />
              <p>FinCEN</p>
              <div>(US)</div>
            </div>
          </div>
          <div className="flex flex-row gap-[20px]">
            <div className="flex flex-col gap-[10px] justify-center items-center bg-[#0B0F15] p-4 px-[28px] rounded-2xl">

              <img src={Global.src} className="w-16" />
              <p>FinCEN</p>
              <div>(US)</div>
            </div>
            <div className="flex flex-col gap-[10px] justify-center items-center bg-[#0B0F15] p-4 px-[28px] rounded-2xl">

              <img src={Global.src} className="w-16" />
              <p>FinCEN</p>
              <div>(US)</div>
            </div>
          </div>
        </div>

      </div>
      {/* Our Client */}
      <div className="mx-auto w-9/11 flex flex-col items-center mt-[40px]">
        <div className="text-[#18B9FA] text-2xl font-bold">Our Clients</div>
        {/* 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-[30px]">
          {/* Each Card */}
          <div className="flex flex-col gap-8  rounded-2xl border-[#188CFF] border-1 p-3 w-[240px] h-[190px]">
            {/* pic and name */}
            <div className="flex gap-9 items-center ">
              <img src={pic.src} className="w-[42px]" />
              <div className="flex flex-col">
                <p className="text-[18px] text-[#377DFF]">Angel One</p>
                <p className="text-[#ffffff]">Creative Manager</p>
              </div>

            </div>
            {/* Discription */}
            <div className="w-[80%]">There are many variations passages of Lorem Ipsum majority some by words which don't look .  </div>
          </div>
          {/* Each Card */}
          <div className="flex flex-col gap-8  rounded-2xl border-[#188CFF] border-1 p-3 w-[240px] h-[190px]">
            {/* pic and name */}
            <div className="flex gap-9 items-center ">
              <img src={pic.src} className="w-[42px]" />
              <div className="flex flex-col">
                <p className="text-[18px] text-[#377DFF]">Angel One</p>
                <p className="text-[#ffffff]">Creative Manager</p>
              </div>

            </div>
            {/* Discription */}
            <div className="w-[80%]">There are many variations passages of Lorem Ipsum majority some by words which don't look .  </div>
          </div>
          {/* Each Card */}
          <div className="flex flex-col gap-8  rounded-2xl border-[#188CFF] border-1 p-3 w-[240px] h-[190px]">
            {/* pic and name */}
            <div className="flex gap-9 items-center ">
              <img src={pic.src} className="w-[42px]" />
              <div className="flex flex-col">
                <p className="text-[18px] text-[#377DFF]">Angel One</p>
                <p className="text-[#ffffff]">Creative Manager</p>
              </div>

            </div>
            {/* Discription */}
            <div className="w-[80%]">There are many variations passages of Lorem Ipsum majority some by words which don't look .  </div>
          </div>

        </div>


      </div>








      <section class="bg-black py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-5xl mx-auto bg-gradient-to-br from-[#08102a] to-[#071b3b] rounded-xl shadow-xl p-8 md:flex md:space-x-10">

          {/* <!-- Contact Information --> */}
          <div class="md:w-1/2 text-white space-y-6 mb-8 md:mb-0">
            <h2 class="text-2xl font-bold">Contact Information</h2>
            <p class="text-gray-300">Any question or remarks? Just write us a message!</p>

            <div class="space-y-4">
              <div class="flex items-center space-x-3">
                <svg class="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 5.25C3 4.00736 4.00736 3 5.25 3H18.75C19.9926 3 21 4.00736 21 5.25V18.75C21 19.9926 19.9926 21 18.75 21H5.25C4.00736 21 3 19.9926 3 18.75V5.25ZM5.25 4.5C4.83579 4.5 4.5 4.83579 4.5 5.25V6.43934L12 11.4393L19.5 6.43934V5.25C19.5 4.83579 19.1642 4.5 18.75 4.5H5.25ZM19.5 8.06066L12.5303 12.8107C12.2121 13.0287 11.7879 13.0287 11.4697 12.8107L4.5 8.06066V18.75C4.5 19.1642 4.83579 19.5 5.25 19.5H18.75C19.1642 19.5 19.5 19.1642 19.5 18.75V8.06066Z" />
                </svg>
                <span>(+971) 585892425</span>
              </div>
              <div class="flex items-center space-x-3">
                <svg class="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 4H3v16h18V4zM5 6h14v12H5V6zm7 1a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
                </svg>
                <span>marketing@bitoriotech.com</span>
              </div>
              <div class="flex items-center space-x-3">
                <svg class="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13401 2 5 5.13401 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13401 15.866 2 12 2ZM12 11.5C10.6193 11.5 9.5 10.3807 9.5 9C9.5 7.61929 10.6193 6.5 12 6.5C13.3807 6.5 14.5 7.61929 14.5 9C14.5 10.3807 13.3807 11.5 12 11.5Z" />
                </svg>
                <span>Mumbai | Dubai | Gurugram</span>
              </div>
            </div>

            {/* <!-- Social Icons --> */}
            <div class="flex space-x-4 pt-4">
              <a href="#" class="text-gray-400 hover:text-white">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.46 6c-.77.34-1.6.56-2.46.66a4.26 4.26 0 001.88-2.36 8.6 8.6 0 01-2.71 1.03A4.23 4.23 0 0016.1 4c-2.34 0-4.23 1.9-4.23 4.23 0 .33.04.65.1.96A12 12 0 013 5.15a4.22 4.22 0 001.31 5.64 4.17 4.17 0 01-1.92-.53v.05c0 2.07 1.47 3.8 3.42 4.18a4.26 4.26 0 01-1.9.07 4.23 4.23 0 003.95 2.94A8.5 8.5 0 012 19.54a12 12 0 006.29 1.84c7.55 0 11.68-6.26 11.68-11.69 0-.18 0-.35-.01-.53A8.42 8.42 0 0022.46 6z" />
                </svg>
              </a>
              <a href="#" class="text-gray-400 hover:text-white">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.4 2.85 8.15 6.8 9.49.5.09.68-.21.68-.48 0-.24-.01-.87-.01-1.71-2.77.6-3.36-1.34-3.36-1.34-.45-1.15-1.1-1.46-1.1-1.46-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.36 1.08 2.93.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.93 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.26.1-2.63 0 0 .84-.27 2.75 1.03a9.56 9.56 0 015 0c1.9-1.3 2.74-1.03 2.74-1.03.55 1.37.2 2.38.1 2.63.64.7 1.03 1.59 1.03 2.68 0 3.83-2.35 4.67-4.58 4.92.36.31.68.93.68 1.87 0 1.35-.01 2.44-.01 2.77 0 .27.18.58.69.48A10 10 0 0022 12c0-5.5-4.46-9.96-9.96-9.96z" />
                </svg>
              </a>
              <a href="#" class="text-gray-400 hover:text-white"></a>
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"></svg>
              <path d="M12 2.0"></path>

            </div>
          </div>
        </div>
      </section>
    </div>



















  );
}
