
export default function Footer() {


  return (
      <footer className="bg-[#f5f5f5] pt-16 pb-10 text-[#1a1f2b]">

        <div className="container text-center">

          {/* top line */}
          <div className="w-full h-[1px] bg-gray-300 mb-10"></div>

          {/* logo symbol */}
          <div className="text-4xl mb-6">∞</div>

          {/* contact row */}
          <div className="flex flex-col md:flex-row justify-between items-center text-sm mb-10 gap-4">
            <p>loopxstudioofcl@gmail.com</p>
            <p>+91 7558510923</p>
          </div>

          {/* nav */}
          <div className="flex flex-wrap justify-center gap-6 text-sm tracking-wide mb-10">
            <a href="#about" className="hover:text-lime-600">[ ABOUT ]</a>
            <a href="#works" className="hover:text-lime-600">[ WORKS ]</a>
            <a href="#services" className="hover:text-lime-600">[ SERVICE ]</a>
            <a href="#connect" className="hover:text-lime-600">[ LETS CONNECT ]</a>
          </div>

          {/* BIG BRAND */}
          <h1 className="font-anton text-[3rem] sm:text-6xl md:text-[7rem] leading-none mb-6">
            LOOPXSTUDIO
          </h1>

          {/* socials */}
          <div className="flex justify-center gap-6 text-xl">
            <span className="cursor-pointer hover:scale-125 transition">📷</span>
            <span className="cursor-pointer hover:scale-125 transition">in</span>
            <span className="cursor-pointer hover:scale-125 transition">f</span>
            <span className="cursor-pointer hover:scale-125 transition">Be</span>
          </div>

        </div>
      </footer>
  )
}