'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [imgLoaded, setImgLoaded] = useState(false)
  const spanRefs = useRef<HTMLSpanElement[]>([])

  const headingText = 'BRAND  DESIGNER'

  // Split heading into words, then letters
    const splitTextToSpans = () => {
    spanRefs.current = []
    return headingText.split(' ').map((word, wIdx) => (
        <span key={wIdx} className="inline-block sm:mr-0 md:mr-4 break-break-words">
        {word.split('').map((char, idx) => (
            <span
            key={idx}
            className="inline-block"
            ref={(el) => {
                if (el) spanRefs.current.push(el)
                // return void explicitly to satisfy TS
            }}
            >
            {char}
            </span>
        ))}
        </span>
    ))
    }

  useEffect(() => {
    if (!imgLoaded) return
    const el = heroRef.current
    if (!el) return

    const tl = gsap.timeline()
    tl.from(spanRefs.current, {
      x: 60,
      opacity: 0,
      stagger: 0.08, // slower stagger for smoother animation
      duration: 1,    // longer duration
      ease: 'power3.out',
    })
    .from(
      imgRef.current,
      {
        x: -30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      },
      '-=0.7'
    )

    // parallax
    gsap.to(imgRef.current, {
      yPercent: 10,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', scrub: 0.5 },
    })

    // Hover animations for side spans
    const heroSpans = Array.from(
      document.querySelectorAll('.hero-span')
    ) as HTMLSpanElement[]
    heroSpans.forEach((span) => {
      const enter = () =>
        gsap.to(span, {
          scale: 1.2,
          rotation: 5,
          color: '#6fed53',
          duration: 0.4,
          fontVariationSettings: '"wght" 800',
          ease: 'power2.out',
        })
      const leave = () =>
        gsap.to(span, {
          scale: 1,
          rotation: 0,
          color: '#000',
          duration: 0.4,
          fontVariationSettings: '"wght" 400',
          ease: 'power2.out',
        })
      span.addEventListener('mouseenter', enter)
      span.addEventListener('mouseleave', leave)
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
      heroSpans.forEach((span) => {
        span.replaceWith(span.cloneNode(true))
      })
    }
  }, [imgLoaded])

  return (
    <section ref={heroRef} className="relative h-[75vh] md:h-screen overflow-hidden">
      <div className="flex flex-col items-center h-full justify-center">
        <div className="w-full text-center mt-0 md:mt-5">
          <div className="hero-strip p-6">
            <h1 className="text-[5rem] sm:text-8xl md:text-[8rem] lg:text-[10rem] font-anton text-slate-900 leading-none">
              {splitTextToSpans()}
            </h1>
          </div>
        </div>

        <div className="relative w-full md:w-1/2 flex justify-center flex-1">
          <img
            ref={imgRef}
            src="/assets/prajyot.png"
            alt="LoopxStudio Hero"
            className="
            object-cover 
            absolute 
            -bottom-2 
            -left-4                 /* default: move left on very small screens */
            sm:left-11             /* small screens: move more left */
            md:left-0              /* medium and above: centered */
            w-full 
            h-[85vh] 
            sm:h-[500px] 
            md:h-auto
            "
            onLoad={() => setImgLoaded(true)}
          />
          <span className="
            absolute 
            left-4                   /* default mobile */
            sm:left-8                /* small screens */
            md:-left-[35px]          /* medium+ screens */
            top-1/4
            text-[14px]
            sm:text-[16px]
            md:text-2xl
            cursor-pointer 
            hero-span
            w-5
            ">
            Visual Storyteller
          </span>
          <span className="
            absolute
            right-15                  /* default mobile */
            sm:-right-6               /* small screens */
            md:-right-[35px]         /* medium+ screens */
            top-2
            text-[14px]
            sm:text-[16px]
            md:text-2xl 
            cursor-pointer 
            hero-span
            w-5
            ">
            Brand Strategist
          </span>
        </div>
      </div>
    </section>
  )
}
