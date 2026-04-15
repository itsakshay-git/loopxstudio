"use client"
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import{useGSAP} from "@gsap/react";
import project1 from '../../public/assets/bean_theory.png';
import project2 from '../../public/assets/bloomery.png';
import { link } from 'fs';
gsap.registerPlugin(ScrollTrigger);

export default function Works(){

  const titleRef = useRef<HTMLHeadingElement | null>(null)

  const stickyCardData = [
    {index: "01", title: 'BEAN THEORY', image: project1, descriptioon: 'A comprehensive brand identity for a tech startup.', link: 'https://www.behance.net/gallery/227998827/Brand-Identity-Bean-Theory' },
    {index: "02", title: 'BLOOMERY', image: project2, descriptioon: 'A comprehensive brand identity for a tech startup.', link: 'https://www.behance.net/gallery/229719595/Brand-Identity-I-Bloomery-I-Skincare-Brand' },
    {index: "03", title: 'BEAN THEORY', image: project1, descriptioon: 'A comprehensive brand identity for a tech startup.', link: 'https://www.behance.net/gallery/227998827/Brand-Identity-Bean-Theory' },
    {index: "04", title: 'BLOOMERY', image: project2, descriptioon: 'A comprehensive brand identity for a tech startup.', link: 'https://www.behance.net/gallery/229719595/Brand-Identity-I-Bloomery-I-Skincare-Brand' } 
  ];

  const container = useRef(null);

  useGSAP(() => {
    const stickyCards = document.querySelectorAll('.sticky-card');
    stickyCards.forEach((card, index) =>{
      if(index < stickyCards.length -1){
        ScrollTrigger.create({
          trigger: card,
          start: 'top top',
          endTrigger: stickyCards[stickyCards.length - 1],
          end: "top top",
          pin: true,
          pinSpacing: false,
        })
    }

    if(index < stickyCards.length -1){
      ScrollTrigger.create({
        trigger: stickyCards[index + 1],
        start: 'top bottom',
        end: 'top top',
        onUpdate: (self) => {
          const progress = self.progress;
          const scale = 1 - progress * 0.05;
          const rotation = (index % 2 === 0 ? 5 : -5) * progress;
          const afterOpacity = progress;

          gsap.set(card, {
            scale: scale,
            rotation: rotation,
            "--after-opacity": afterOpacity
          })
        }
      })
    }
  });
  }, {scope: container});

  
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
  text.split("").map((letter, i) => {
    if (letter === " ") {
      return (
        <span key={i}>
          {/* desktop space */}
          <span className="hidden sm:inline">&nbsp;</span>

          {/* mobile new line */}
          <span className="block sm:hidden leading-none h-2"></span>
        </span>
      );
    }

    return (
      <span key={i} className="letter inline-block">
        {letter}
      </span>
    );
  });


  return (
    <section id="works" className="sticky-cards sm:pt-10 md:pt-20" ref={container}>
        <div className="overflow-hidden">
          <h2
            ref={titleRef}
            className="
              text-center font-anton text-black 
              py-10 px-5 
              text-[5rem] sm:text-8xl md:text-[8rem] lg:text-[10rem] 
              tracking-tight 
              leading-[0.9] sm:leading-none
            "
          >
            {splitWord("RECENT WORK")}
          </h2>
        </div>
      {stickyCardData.map((card)=>(
        <div key={card.index} className="sticky-card">
          <div className="sticky-card-index">
            <h1>{card.index}</h1>
          </div>
            <div className="sticky-card-content">
              <div className="sticky-card-content-wrapper">
                <h1 className="sticky-card-header">
                  {card.title}
                </h1>
                <div className="sticky-card-img hover:cursor-pointer">
                  <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                  >
                    <img src={card.image.src} alt={card.title} />
                  </a>
                </div>

                <div className="sticky-card-copy">
                  <div className="sticky-card-copy-title">
                    <a
                      href={card.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <button
                        className="
                          bg-black 
                          text-white 
                          px-4 
                          py-2 
                          rounded 
                          cursor-pointer
                          transition-all 
                          duration-300
                          hover:bg-[#6fed53]
                          hover:scale-105
                          hover:shadow-xl
                        "
                      >
                        See Project
                      </button>
                    </a>
                  </div>
                  <div className="sticky-card-copy-description">
                    <p>{card.descriptioon}</p>
                  </div>
                </div>
              </div>
            </div>
        </div>
      ))}
    </section>
  )
}
