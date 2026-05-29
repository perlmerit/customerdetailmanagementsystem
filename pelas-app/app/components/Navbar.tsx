import Link from "next/link"

const Navbar = () => {
  return (
   <header>
    <nav className="flex bg-gray-200  border-white-500 " >
     <div className="flex ml-8 mt-3">
      <div className="bg-blue-700 h-10 w-10 mt-8 ml="></div>
      <div className="mt-10 mb-4 ">LOGO</div>
     </div>
    
    <ul className="flex items-center justify-between gap-15 pl-50 mt-2">
        <li><Link href="/">Home</Link></li>
          <li><Link href="/">Our Impact</Link></li>
          <li><Link href="/">Get Involved</Link></li>
          <li><Link href="/wherewework">News & Stories</Link></li>
         <li><Link href="/contact">Contact Us</Link></li>
         <li><Link href="/customer">Customer</Link></li>
        
    </ul>
      <button className ="mt-8 ml-10 rounded-lg bg-blue-700 py-4 px-12 mb-9 ml-20">Donate</button>
    </nav>
   </header>
  )
}

export default Navbar