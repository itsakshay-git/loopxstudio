"use client"
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger)

export default function Services(){
  const services = [
    {title: 'Brand Identity', desc: 'Logo, systems, guidelines'},
    {title: 'Visual Direction', desc: 'Hero images, campaign art'},
    {title: 'Strategy', desc: 'Brand messaging & positioning'}
  ]

    const titleRef = useRef<HTMLHeadingElement | null>(null)

  useEffect(() => {
    if (!titleRef.current) return

    const letters = titleRef.current.querySelectorAll(".letter")

    gsap.fromTo(
      letters,
      { 
        y: 120,
        opacity: 0,
        rotateX: 90,
        color: "black"
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        color: "black",
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        }
      }
    )
  }, [])

  const splitWord = (text: string) =>
    text.split("").map((letter, i) => (
      <span key={i} className="letter inline-block">
        {letter === " " ? "\u00A0" : letter}
      </span>
    ))
  return (
    <section id="services" className="sm:py-10 md:py-20 bg-slate-50 relative font-anton">
        <div className="overflow-hidden sm:pb-20">
          <h2
            ref={titleRef}
            className="text-center font-anton text-white py-10 px-5 text-[4rem] sm:text-8xl md:text-[8rem] lg:text-[8rem] xl:text-[10rem] tracking-tight"
          >
            {splitWord("SERVICES")}
          </h2>
        </div>
        <div className="flex flex-wrap sm:justify-center sm:items-center w-full sm:mx-auto md:mx-auto lg:mx-[10%] xl:mx-auto 2xl:mx-auto 3xl:mx-auto 3.5xl:mx-auto sm:divide-x">
          <div className="py-6 sm:py-1 border-b sm:border-b-0 sm:border-r flex sm:justify-center items-center gap-11 p-10 w-full sm:w-auto mx-5 sm:mx-0">
            <span className="text-6xl sm:text-7xl md:text-7xl lg:text-7xl xl:text-7xl 2xl:text-7xl 3.5xl:text-8xl 3xl:text-8xl font-medium block">01</span>
            <p className="uppercase mt-2 tracking-wide text-2xl sm:text-3xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-3xl 3.5xl:text-[40px] 3xl:text-[50px]">Logo Design</p>
            {/* <span className="border-b sm:border-b-0 sm:border-r py-15"></span> */}
          </div>

          <div className="py-6 sm:py-1 border-b sm:border-b-0 sm:border-r flex sm:justify-center items-center gap-11 p-10 w-full sm:w-auto mx-5 sm:mx-0">
            <span className="text-6xl sm:text-7xl md:text-7xl lg:text-7xl xl:text-7xl 2xl:text-7xl 3.5xl:text-8xl 3xl:text-8xl font-medium block">02</span>
            <p className="uppercase mt-2 tracking-wide text-2xl sm:text-3xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-3xl 3.5xl:text-[40px] 3xl:text-[50px]">Brand Identity</p>
             {/* <span className="border-b sm:border-b-0 sm:border-r py-15"></span> */}
          </div>

          <div className="py-6 sm:py-1 border-b sm:border-b-0 sm:border-r xl:border-r-0 flex sm:justify-center items-center gap-11 p-10 w-full sm:w-auto mx-5 sm:mx-0">
            <span className="text-6xl sm:text-7xl md:text-7xl lg:text-7xl xl:text-7xl 2xl:text-7xl 3.5xl:text-8xl 3xl:text-8xl font-medium block">03</span>
            <p className="uppercase mt-2 tracking-wide text-2xl sm:text-3xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-3xl 3.5xl:text-[40px] 3xl:text-[50px]">Packaging Design</p>
             {/* <span className="border-b sm:border-b-0 sm:border-r py-15"></span> */}
          </div>

          <div className="py-6 sm:py-1 border-b sm:border-b-0 sm:border-r flex sm:justify-center items-center gap-11 p-10 w-full sm:w-auto mx-5 sm:mx-0">
            <span className="text-6xl sm:text-7xl md:text-7xl lg:text-7xl xl:text-7xl 2xl:text-7xl 3.5xl:text-8xl 3xl:text-8xl font-medium block">04</span>
            <p className="uppercase mt-2 tracking-wide text-2xl sm:text-3xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-3xl 3.5xl:text-[40px] 3xl:text-[50px]">Social Media Creatives</p>
             {/* <span className="border-b sm:border-b-0 sm:border-r py-15"></span> */}
          </div>

          <div className="py-6 sm:py-20 flex sm:justify-center items-center gap-11 p-10 w-full sm:w-auto mx-5 sm:mx-0">
            <span className="text-6xl sm:text-7xl md:text-7xl lg:text-7xl xl:text-7xl 2xl:text-7xl 3.5xl:text-8xl 3xl:text-8xl font-medium block">05</span>
            <p className="uppercase mt-2 tracking-wide text-2xl sm:text-3xl md:text-3xl lg:text-2xl xl:text-3xl 2xl:text-3xl 3.5xl:text-[40px] 3xl:text-[50px]">Posters</p>
          </div>

        </div>
    </section>
  )
}
