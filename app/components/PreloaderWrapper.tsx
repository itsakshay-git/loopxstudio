'use client'
import { useState, useEffect, ReactNode } from 'react'
import gsap from 'gsap'
import Preloader from './Preloader'

interface Props {
  children: ReactNode
}

export default function PreloaderWrapper({ children }: Props) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const preloader = document.getElementById('preloader')
      if (preloader) {
        gsap.to(preloader, {
          opacity: 0,
          duration: 0.8,
          onComplete: () => setLoading(false),
        })
      } else {
        setLoading(false)
      }
    }, 1200)

    return () => clearTimeout(timeout)
  }, [])

  return (
    <>
      {loading && <Preloader />}
      {!loading && children}
    </>
  )
}
