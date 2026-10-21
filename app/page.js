import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
   <div className="text-center min-h-screen overflow-hidden">
    <div className="text-center flex flex-row justify-center items-center gap-5">
      <h1 className="text-4xl font-bold  items-center">Buy Me A Chai</h1>
      <span className="">
        <img
          src="/chai.gif"
          alt="Chai Image"
          width={100}
          height={50}
        />
      </span>
      
      </div>
      <p className="py-3.5 ">Fund your favorite content creators and get a cup of chai in return!</p>
    <div className="flex justify-center gap-5">
   <button className=" inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
<span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
Start Now
</span>
</button>
<button className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-heading rounded-lg group bg-gradient-to-br from-purple-600 to-blue-500 group-hover:from-purple-600 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800">
<span className=" relative px-4 py-2.5 transition-all ease-in duration-75 bg-neutral-primary-soft rounded-base group-hover:bg-transparent group-hover:dark:bg-transparent leading-5">
Read More
</span>
</button>
    </div>
    <div className="mt-20 ">
       <div className="bg-white h-1 opacity-10 min-w-screen"></div>
      <div className="text-white flex flex-row container mx-auto my-10 items-center justify-items-center">
  <h2 className="text-3xl text-center m-10 font-bold">Your Fans can buy you a Chai</h2>
  <div className="text-center flex flex-row justify-center items-center gap-5">
    <div className="item space-y-3 flex flex-col items-center justify-center">
      <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/man.gif" alt="" />
      <p className="font-bold text-center">Fans want to help</p>
      <p className="text-center">Your fans are available to support you</p>
      <Link href="/dashboard">Test Dashboard</Link>
    </div>
    <div className="item space-y-3 flex flex-col items-center justify-center">
      <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/coin.gif" alt="" />
      <p className="font-bold text-center">Fans want to contribute</p>
      <p className="text-center">Your fans are willing to contribute financially</p>
    </div>
    <div className="item space-y-3 flex flex-col items-center justify-center">
      <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/group.gif" alt="" />
      <p className="font-bold text-center">Fans want to collaborate</p>
      <p className="text-center">Your fans are ready to collaborate with you</p>
    </div>
  </div>
</div>
      <div className="bg-white h-1 opacity-10 min-w-screen">
      </div>
      <div className="m-20 ">
        <h1 className="text-3xl font-bold">Learn More About Us</h1>
       <div className="flex justify-center mt-10">
  <div className="w-screen max-w-3xl ml-30 aspect-video justify-content-center items-center ">
<iframe width="600" height="400" src="https://www.youtube.com/embed/XZrckLYqdys?si=uoaxYOmuCk4dmH02" title="YouTube video player"  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
  </div>
</div>
      </div>
    </div>
</div>
  );
}
