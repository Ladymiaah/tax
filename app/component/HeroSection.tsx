import Image from "next/image";

export default function HeroSection() {
    return(
        <div className="">
            <div className="flex items-center  flex-col md:flex-row  p-6 md:px-20 md:py-6">
{/* text section */}

<div className="">
    <h3 className="text-[#898989] text-sm ">TAX LAWYERS</h3>
    <h1 className="text-[#1f1f1f] mt-5 font-black  text-5xl md:text-7xl ">
    Guiding You <br/> Through 
    <span className="text-[#029258] ">Tax</span>
    <br/> Complexity
    </h1>
    <p className="mt-3 text-[#979797] px-2 text-sm md:text-lg font-sans  ">
        We simplify tax complexities with tailored strategies, <br/>
    resolving issues and ensuring compliances for local <br/>
    and international needs</p>

    <button className="bg-[#03925b] border border-[#dff5ef] text-[#c6efdc] font-sans mt-5 text-lg rounded-full px-5 py-3 ">
        Start Consultation
    </button>

    <div className="mt-10 md:mt-24 text-[#9c9c9c] font-sans text-lg space-x-6 ">
        <button className="border border-[#9c9c9c]  px-4 py-2 rounded-full mb-2 ">
            International Taxation
        </button>
        <button className="border border-[#9c9c9c]  px-4 py-2 rounded-full mb-2 ">
          Tax Disputes
        </button>
        <button className="border border-[#9c9c9c]  px-4 py-2 rounded-full ">
          Tax Planning
        </button>
        <button className="border border-[#9c9c9c]  px-4 py-2 rounded-full ">
          Tax Compliance
        </button>
        <button className="border border-[#9c9c9c]  px-4 py-2 rounded-full ">
          Consultations
        </button>
    </div>
</div>

{/* image section */}

<div>
    <Image src="/hero-img.png" alt="hero" width={1000} height={500} />
</div>
            </div>
        </div>
    )
}