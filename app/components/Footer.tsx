export default function Footer(){
  return (
    <footer className="py-8 border-t mt-12">
      <div className="container flex flex-col md:flex-row justify-between items-center text-sm">
        <div>© {new Date().getFullYear()} LoopxStudio</div>
        <div className="flex gap-4">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </div>
    </footer>
  )
}
