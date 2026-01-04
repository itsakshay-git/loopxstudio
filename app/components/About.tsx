"use client"

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger)

export default function About() {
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
        color: "#ffffff"
      },
      {
        y: 0,
        opacity: 1,
        rotateX: 0,
        color: "#ffffff",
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

const splitText = (text: string) =>
  text.split("").map((ch, i) => (
    <span key={i} className="char inline sm:inline-block">
      {ch === " " ? (
        <span className="inline-block w-2 sm:w-3"></span>
      ) : (
        ch
      )}
    </span>
  ))

 useEffect(() => {
  const textElements = gsap.utils.toArray<HTMLElement>(".about-me")

  textElements.forEach((text) => {
    const chars = text.querySelectorAll(".char")

    gsap.fromTo(
      chars,
      { color: "#888888" },
      {
        color: "black", 
        ease: "none",
        stagger: 0.04,
        scrollTrigger: {
          trigger: text,
          start: "center 80%",
          end: "center 30%",
          scrub: true,
        },
      }
    )
  })
}, [])




  return (
    <section id="about relative">
      <div>
        <div className="bg-gray-900 overflow-hidden">
          <h2
            ref={titleRef}
            className="text-center font-anton text-white py-5 md:py-10 px-5 text-[5rem] sm:text-8xl md:text-[8rem] lg:text-[10rem] tracking-tight"
          >
            {splitWord("ABOUT ME")}
          </h2>
        </div>

        <div className="p-6 rounded flex justify-center items-center flex-col relative">
          <p className="text-center pt-10 text-2xl">Hello</p>
          <p className="text-center text-2xl">i’m</p>
          <h4 className="font-semibold text-center text-4xl">Prajot Ramteke</h4>
          <p className="about-me text-center text-xl sm:text-2xl md:text-3xl w-[95%] sm:w-[80%] mt-10">
            {splitText("I am a graphic designer with ")}
            <span className="font-bold">
              {splitText("5+ years")}
            </span>
            {splitText(" of experience,")}
            <br />
            {splitText(" specializing in ")}
            <br />
            <span className="font-bold">
            {splitText("logo design, brand identity, social media creatives, packaging, and posters. ")}
            </span>
            <br />
            {splitText("I create clean, strategic visuals that strengthen brand presence and communicate with clarity. ")}
            <br />
            <span className="block mt-10">
            {splitText("My focus is simple: impactful design that helps brands stand out.")}
            </span>
          </p>
          <button className="
            bg-black 
            text-white 
            px-4 
            py-2 
            rounded 
            mt-20 
            cursor-pointer
            transition-all 
            duration-300
            hover:bg-[#6fed53]
            hover:scale-105
            hover:shadow-xl
          ">
            Let's Connect
          </button>
          <Image src="/assets/Loopxstudio Strip 1.png"  alt="LoopxStudio_strip" className="absolute -top-64 md:-top-[350px] left-0 overflow-hidden -z-50" width={600} height={800} />
        </div>
      </div>
    </section>
  )
}
