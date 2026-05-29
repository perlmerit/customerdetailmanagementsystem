import Link from 'next/link'


const Block = () => {
  return (
    <div className=' flex bg-gray-300 py-20 '>
                <div className="flex  pl-8 ">
            <p className="h-10 w-10 bg-blue-700"></p>
            <p >LOGO</p>
           </div>

           <div >
            
            <center>
               <div className="flex gap-12 justify-between font-5xl  pl-40">
            <ul className="edit14">
               <li className="font-bold">About</li>
               <li><Link href="/">Mission & Vision</Link></li>
               <li><Link href="/">History & Leadership</Link></li>
               <li><Link href="/">Governance</Link></li>
               <li><Link href="/">Financials & Transperency</Link></li>
               <li><Link href="/">Where We Work</Link></li>
            </ul>
            <ul className="">
                <li className="font-bold">Our Impact</li>
               <li><Link href="/">Sustainable Agriculture</Link></li>
               <li><Link href="/">Water Consevation</Link></li>
               <li><Link href="/">Climate Action</Link></li>
               <li><Link href="/">Financials & Transperency</Link></li>
               <li><Link href="/">Rural Development</Link></li>
             
            </ul>
            <ul className="edit14">
              <li className="font-bold">Get Involved</li>
              <li><Link href="/">Donate</Link></li>
              <li><Link href="/">Volunteer</Link></li>
              <li><Link href="/">Partner with Us</Link></li>
              <li><Link href="/">Career</Link></li>
              <li><Link href="/">Upcoming Events</Link></li>
              
            </ul>
            <ul className="edit14">
              <li className="font-bold">News & Stories</li>
              <li><Link href="/">All News</Link></li>
              <li><Link href="/">Impact Stories</Link></li>
              <li><Link href="/">Publication Reports</Link></li>
              <li><Link href="/">Media And press</Link></li>
          
             
            </ul>
            
          </div>
            </center>

           </div>

              </div>
  )
}

export default Block
