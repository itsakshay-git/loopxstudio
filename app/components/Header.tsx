'use client'
import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'

export default function Header(){
  const [open,setOpen]=useState(false)
  return (
    <header className="py-4 md:py-6">
      <div className="w-full flex items-center justify-between pl-8 pr-8">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/assets/Loopxstudio_Logo.png"  alt="LoopxStudio" className="w-10 h-10" width={600} height={800} />
          <span className="font-medium hover:text-lime-600">loopxstudio</span>
        </Link>

        <nav className="hidden md:flex gap-8 items-center text-sm">
          <a href="#about" className='font-bold hover:text-lime-600'>About me</a>
          <a href="#works" className='font-bold hover:text-lime-600'>Works</a>
          <a href="#services" className='font-bold hover:text-lime-600'>Services</a>
          <a href="#connect" className="px-4 py-2 bg-slate-900 text-white rounded">Let's Connect</a>
        </nav>

        <button className="md:hidden" aria-label="menu" onClick={() => setOpen(!open)}>
          ☰
        </button>
      </div>

      {/* mobile menu */}
      {open && (
        <div className="md:hidden mt-4">
          <div className="container flex flex-col gap-3">
            <a href="#about">About me</a>
            <a href="#works">Works</a>
            <a href="#services">Services</a>
            <a href="#connect" className="inline-block mt-2 px-4 py-2 bg-slate-900 text-white rounded">Let's Connect</a>
          </div>
        </div>
      )}
    </header>
  )
}
