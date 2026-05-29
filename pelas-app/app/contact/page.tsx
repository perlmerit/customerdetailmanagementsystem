import React from 'react'

const Contact = () => {
  return (
   <main>
     <div>
        <div className="pl-14 pt-25 bg-gray-300 pb-20">
          <h2 className='text-3xl leading-[2.2]font-lg font-bold mb-4 '>Donate to 
            <br/>Support our Course</h2>
          <p className='text-md'>Contary tompopular belief, 
            lorem ipsum is not simply random text. it has <br /> piece in a root of classical latin literature from 45BC , making it over 2000 <br /> years old. Richard Mc clinton, a latin professor  at hampden-syndey college  <br /> in virginia,
             locked up one of the more obscure latin</p>
        </div>
      </div>
        <div >
            <div className="flex gap-10 mt-6 mb-16 pl-20">
            <div >
              <p className="text-xl border-b-2 font-medium mb-4">Cameroon</p>
              <p className='mb-2'>HollyWar complex building,New <br/> market Nkambe P.O.Box 81, Nkambe</p>
              <p>+237 650 579 782</p>
            </div>
            <div >
              <p className="text-xl border-b-2 font-medium mb-4">Canada</p>
             <p className='mb-2'> HollyWar complex building,New <br/> market Nkambe P.O.Box 81, Nkambe</p>
              <p>+237 650 579 782</p>
            </div>
            <div>
              <p className="text-xl border-b-2 font-medium mb-4">Kenya</p>
              <p className='mb-2'>HollyWar complex building,New <br/> market Nkambe P.O.Box 81, Nkambe</p>
              <p>+237 650 579 782</p>
            </div>
            <div >
              <p className="text-xl border-b-2 font-medium mb-4">Zimbabwe</p>
              <p className='mb-2'>HollyWar complex building,New <br/> market Nkambe P.O.Box 81, Nkambe</p>
              <p>+237 650 579 782</p>
            </div>
          </div>
        <form className="flex justify-center py-10  bg-white">
          <div className=' bg-gray-200 p-10 w-250'>
            <h3>Your Information</h3>
            <div  className='flex gap-10 mb-6'>
            <div>
              <p>First Name</p>
              <input type="text" placeholder='FirstName' className='w-100 p-4 bg-blue-700 text-white placeholder-white' />
            </div>
            <div>
              <p>Last Name</p>
              <input type="text" placeholder='LastName' className='w-100 p-4 bg-blue-700 text-white placeholder-white' />
            </div>
            </div>
            <div  className='flex gap-10 mb-6'>
            <div>
              <p>Email</p>
              <input type="email" placeholder='email' className='w-100 p-4 bg-blue-700 text-white placeholder-white' />
            </div>
            <div>
              <p>First Name</p>
              <input type="text" placeholder='FirstName' className='w-100 p-4 bg-blue-700 text-white placeholder-white' />
            </div>
            </div>
            <p className='mb-4'>Email Address</p>
            <textarea name="emailaddress" id="emailaddress" className='w-full h-40 bg-blue-700'></textarea>
          </div>
        </form>
        <div className='pb-10 pl-170'>
          <button className=' bg-blue-700 text-white px-8 py-3 ml-70 mt-0'>Contact Us</button>
        </div>
     
    </div>
    

   </main>
  )
}

export default Contact