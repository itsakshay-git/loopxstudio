'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import gsap from 'gsap'

export default function Header(){
  const [open,setOpen]=useState(false)

  useEffect(() => {
  const buttons = document.querySelectorAll(".cta-btn")

  buttons.forEach((btn) => {
    const bg = btn.querySelector(".cta-bg") as HTMLElement

    const getDirection = (e: MouseEvent, el: Element) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const top = y
      const bottom = rect.height - y
      const left = x
      const right = rect.width - x

      const min = Math.min(top, bottom, left, right)

      switch (min) {
        case top: return "top"
        case bottom: return "bottom"
        case left: return "left"
        case right: return "right"
        default: return "top"
      }
    }

    const enter = (evt: Event) => {
      const e = evt as MouseEvent

      const dir = getDirection(e, btn)

      let x = 0, y = 0
      if (dir === "top") y = -100
      if (dir === "bottom") y = 100
      if (dir === "left") x = -100
      if (dir === "right") x = 100

      gsap.set(bg, { xPercent: x, yPercent: y, scale: 1 })

      gsap.to(bg, {
        xPercent: 0,
        yPercent: 0,
        duration: 0.5,
        ease: "power3.out",
      })

      gsap.to(btn.querySelector("span:last-child"), {
        color: "#000",
        duration: 0.3,
      })

      const letters = btn.querySelectorAll(".cta-letter")

      gsap.fromTo(
        letters,
        { y: 0 },
        {
          y: -4,
          stagger: 0.02,
          duration: 0.3,
          ease: "power2.out",
        }
      )
    }

    const leave = (evt: Event) => {
      const e = evt as MouseEvent

      const dir = getDirection(e, btn)

      let x = 0, y = 0
      if (dir === "top") y = -100
      if (dir === "bottom") y = 100
      if (dir === "left") x = -100
      if (dir === "right") x = 100

      gsap.to(bg, {
        xPercent: x,
        yPercent: y,
        duration: 0.4,
        ease: "power3.in",
      })

      gsap.to(btn.querySelector("span:last-child"), {
        color: "#fff",
        duration: 0.3,
      })

      const letters = btn.querySelectorAll(".cta-letter")

      gsap.to(letters, {
        y: 0,
        stagger: 0.02,
        duration: 0.25,
        ease: "power2.out",
      })
    }

    btn.addEventListener("mouseenter", enter)
    btn.addEventListener("mouseleave", leave)
  })


  return () => {
    document.querySelectorAll(".cta-btn").forEach((btn) => {
      btn.replaceWith(btn.cloneNode(true))
    })
  }
}, [])

  return (
    <header className="py-4 md:py-6">
      <div className="w-full flex items-center justify-between pl-8 pr-8">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/assets/Loopxstudio_Logo.png"
            alt="LoopxStudio"
            width={600}
            height={800}
            priority
            className="
              w-10 h-10 
              transition-all duration-300
              group-hover:scale-110
            "
          />
          <span className="font-medium transition-colors duration-300 group-hover:text-lime-600">
            loopxstudio
          </span>
        </Link>

        <nav className="hidden md:flex gap-8 items-center text-sm">

          {[
            { label: "About me", link: "#about" },
            { label: "Works", link: "#works" },
            { label: "Services", link: "#services" }
          ].map((item, i) => (
            <a
              key={i}
              href={item.link}
              className="
                relative font-bold
                transition-all duration-300
                hover:text-lime-600
                hover:-translate-y-[2px]

                after:content-['']
                after:absolute
                after:left-0
                after:bottom-[-4px]
                after:h-[2px]
                after:w-full
                after:bg-lime-500
                after:scale-x-0
                after:origin-left
                after:transition-transform
                after:duration-300

                hover:after:scale-x-100
              "
            >
              {item.label}
            </a>
          ))}

          {/* CTA */}
            <a
              href="#connect"
              className="cta-btn relative inline-flex items-center justify-center px-5 py-2.5 rounded bg-slate-900 text-white overflow-hidden"
            >
              <span className="cta-bg absolute inset-0 bg-[#6fed53] scale-0"></span>

            <span className="relative z-10 cta-text flex">
              {"Let's Connect".split("").map((char, i) => (
                <span key={i} className="cta-letter inline-block">
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </span>
            </a>

        </nav>

        <button
          className="
            md:hidden text-2xl
            transition-transform duration-300
            hover:scale-110
            active:scale-95
          "
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden mt-4">
          <div className="container flex flex-col gap-3">
            <a
              href="#about"
              className="
                nav-link relative font-bold
                transition-all duration-300
                hover:text-lime-600
                hover:-translate-y-[2px]
                
                after:content-['']
                after:absolute
                after:left-0
                after:bottom-[-4px]
                after:h-[2px]
                after:w-full
                after:bg-lime-500
                after:scale-x-0
                after:origin-left
                after:transition-transform
                after:duration-300

                hover:after:scale-x-100
              "
            >
              About me
            </a>
            <a
              href="#works"
              className="
                nav-link relative font-bold
                transition-all duration-300
                hover:text-lime-600
                hover:-translate-y-[2px]

                after:content-['']
                after:absolute
                after:left-0
                after:bottom-[-4px]
                after:h-[2px]
                after:w-full
                after:bg-lime-500
                after:scale-x-0
                after:origin-left
                after:transition-transform
                after:duration-300

                hover:after:scale-x-100
              "
            >
              Works
            </a>
            <a
              href="#services"
              className="
                nav-link relative font-bold
                transition-all duration-300
                hover:text-lime-600
                hover:-translate-y-[2px]

                after:content-['']
                after:absolute
                after:left-0
                after:bottom-[-4px]
                after:h-[2px]
                after:w-full
                after:bg-lime-500
                after:scale-x-0
                after:origin-left
                after:transition-transform
                after:duration-300

                hover:after:scale-x-100
              "
            >
              Services
            </a>
            <a
              href="#connect"
              className="
                px-4 py-2 
                bg-slate-900 text-white 
                rounded

                transition-all duration-300 ease-out

                hover:bg-[#6fed53]
                hover:text-black
                hover:-translate-y-[2px]
                hover:shadow-[0_6px_20px_rgba(111,237,83,0.4)]
              "
            >
              Let's Connect
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
