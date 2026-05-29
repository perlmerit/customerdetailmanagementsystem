
import Link from "next/link"

const Page = async () => {
  const res =  await fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=4.0483&longitude=9.7043&current_weather=true&hourly=relative_humidity_2m"
  );

  const data = await res.json();
  const weather = data.current_weather;
  const currentTemp = weather.temperature;
  const windspeed = weather.windspeed;
  const humidity = data.hourly.relative_humidity_2m[0]
 

const temperature = 0;
let bgColor= ''
  if (currentTemp < 29){
  bgColor='bg-blue-300'
  } else if(currentTemp > 29){
    bgColor= 'bg-orange-700'
  }else{
   bgColor='bg-blue-700'
  }
  return (
    <main>
       <div className="flex " >
      <div className="bg-blue-700 h-100 w-1/2 ">
      <div className={`${bgColor} rounded-2xl p-8 w-[40%] shadow-lg`}>
         <p className="p-8"> DOUALA WEATHER</p>
         <div className="space-y-3 text-gray-900">
         <p className="text-xl font-bold">Temperature: {currentTemp}°C</p>
         <p>Wind Speed  { windspeed}</p>
          <p >Humidity   { humidity}</p>
          </div>
        </div>
      </div>
      <div className="mt- ml- bg-[#f5f5f5] h-100 w-1/2 ">
        <div>
          <h1 className="font-extrabold mt-10 ml-6 text-3xl">Advancing Development <br /> in Donga Mantung</h1>
        </div>
        <div className="ml-6"> 
          <p className="mt-6 text-md">
            To protect the people and places we love , we will have to <br /> hold our leaders accountable, and drastically cut pollution too
          </p>
          <div>
            <button className="bg-blue-700 rounded-3xl mt-4 px-12 text-white  py-3">Learn More</button>
        </div>
      </div>
    </div>
     </div>
     
    <div className="bg-gray-200 flex pb-15" >
      <div className=" ml-10 mt-10 mr-10">
      <h2 className="text-2xl font-bold mb-4">Defindning how the world <br />sees consrvation</h2>
      <p>Alongside communities, we are urgently clearing obstacles 
        and finding solutions to climate and biodiversity</p>
        </div>
        
          
          <div>

            <div  className=" flex mr-20  pt-6">
              <div className="border-b-2 pb-6">
                <p className="font-bold">Who we Are?</p>
                <p>Alongside communities, we are urgently <br />clearing obstacles 
        and finding solutions to climate and biodiversity</p>
                <a href="-" className="text-blue-700 mt-6">Learn More</a>
              </div>
              <div className="border-b-2 ml-4">
                <p className="font-bold">What we do?</p>
                <p>Alongside communities, we are urgently <br /> clearing obstacles 
        and finding solutions to climate and biodiversity</p>
                <a href=""  className="text-blue-700 mt-6">Learn More</a>
              </div>
            </div>
            <div className="flex mr-20 mt-6 " >
              <div>
                <p className="font-bold">Care to Support</p>
                <p>Alongside communities, we are urgently <br /> clearing obstacles 
        and finding solutions to climate and biodiversity</p>
        <a href=""  className="text-blue-700 mt-6">Learn More</a>
              </div>
              <div>
                <p className="font-bold">Our Presence</p>
                <p>Alongside communities, we are urgently <br />clearing obstacles 
        and finding solutions to climate and biodiversity</p>
        <a href=""  className="text-blue-700 mt-6">Learn More</a>
              </div>
            </div>
          </div>
        </div>
            <div  className="bg-gray-400 pb-8">

          <div className=" flex " >
            <div className="ml-10">
              <h2 className="text-2xl font-extrabold mb-4 mt-6">Our Impact</h2>
              Together We are Creating  better Society for everyone
            </div>
            <div className="pl-150">
              <button className=" rounded-3xl bc-blue mt-6 px-12 text-blue-700 border-2 border-blue-700 py-3">Learn More</button>
            </div>
          </div>
          <div className="flex gap-40 ml-30">
            <div className="mt-4">
              <div className="flex"><p className="h-6 w-6 rounded-2xl bg-blue-700"></p>
                <p >12400&#43;</p></div>
              <div className="mt-4">Trees Planted</div>
            </div>

            <div className="mt-4">
             <div className="flex"><p className="h-6 w-6 rounded-2xl bg-blue-700"></p>
              <p >12400&#43;</p>
            </div>
              <div className="mt-4">Trees Planted</div>
            </div>

            <div className="mt-4">
             <div className="flex"><p className="h-6 w-6 rounded-2xl bg-blue-700"></p>
              <p className="">12400&#43;</p></div>
              <div className="mt-4">Trees Planted</div>
            </div>

            <div className="cmt-4">
              <div className="flex" ><p className="h-6 w-6 rounded-2xl bg-blue-700"></p>
                <p className="mt-4">12400&#43;</p></div>
              
              <div>Trees Planted</div>
            </div>

            
          </div>
        </div>
          
      <div className="bg-[#f5f5f5] py-12 pr-8 ">
          <div className="flex mt-15">
                <div className="ml-13" >
                  <h2 className="text-2xl font-extrabold mb-6 ">Issues We Address</h2>
               <p>We are tackling the bigest issues and striving for maximum impact to ensure a clean <br/> energy 
               transition, healthy comunity and the ability of people and nature to thrive  </p>
                </div>
               
                 <div className="ml-90 mt-0"><button className="rounded-3xl bc-blue mt-4 px-12 text-blue-700 border-2 border-blue-700 py-3">More Stories</button></div>
              </div>
          <div className="mt-10 ml-12 flex pb-16 ">
            <div className="edit11" >
              <p className="h-50 w-70 bg-blue-700"></p>
              <h3 className="mt-4 mb-3 text-2xl font-bold">Sustainable Agriculture</h3>
              <p className="mb-2 text-md ">We empower farmers with modern skills,
               seeds and climate smart parctices.</p>
               <a href="" className="text-blue-600  text-md">Learn More</a>
            </div>
            <div className="edit11">
              <p className="h-50 w-70 bg-blue-700"></p>
              <h2 className="mt-4 mb-3 text-2xl font-bold">Sustainable Agriculture</h2>
              <p className="mb-2 text-md">We empower farmers with modern skills,
               seeds and climate smart parctices.</p>
               <a href="" className="text-blue-600 text-md ">Learn More</a>
            </div>
            <div className="edit11">
              <p className="h-50 w-70 bg-blue-700"></p>
              <h2 className="mt-4 mb-3 text-2xl font-bold">Sustainable Agriculture</h2>
              <p className="mb-2 text-md">We empower farmers with modern skills,
               seeds and climate smart parctices.</p>
               <a href="" className="text-blue-600 text-md">Learn More</a>
            </div>
            <div className="edit11">
              <p className="h-50 w-70 bg-blue-700"></p>
              <h2 className="mt-4 mb-3 text-2xl font-bold">Sustainable Agriculture</h2>
              <p className="mb-2 text-md">We empower farmers with modern skills,
               seeds and climate smart parctices.</p>
               <a href=""className="text-blue-600 text-md">Learn More</a>
            </div>
          </div>
        </div>
       
         
        <div className="bg-gray-200 flex pb-15">
          <div className="ml-10 mt-10 mr-10">
            <h3 className="text-2xl font-bold mb-4">Our Goal for 2030</h3>
            <p> we are racing to reach these target, 
            to help the world reverse climate and biodiversity loss. 
            Together, we stand the chance to make this possible</p>
           <button className="bg-blue-700 rounded-3xl mt-4 px-12 text-white  py-3">Learn More</button>
          </div>
          <div className="mama">
              <div className=" flex mr-20 mt-4 pt-6" >
                <div className=" pb-6">
                   <div className="flex">
                    <p className="h-6 w-6 rounded-2xl bg-blue-700"></p>
                    <p className="mb-6">12400+</p>
                    </div>
                      <p>avoid or sequester 3 billion metric tons
                      of carbondioxide emissions anually
                      thesame as taking 50 millions car off the road every year</p>
                  
                 
                </div>
                <div>
                  <div className="flex">
                    <p className="h-6 w-6 rounded-2xl bg-blue-700"></p>
                    <p className="mb-6">12400+</p>
                    </div>
                    <p>avoid or sequester 3 billion metric tons
                      of carbondioxide emissions anually
                      thesame as taking 50 millions car off the road every year </p>
                    
                  </div>
                </div>
                 <div className="flex mr-20 mt-6 " >
                <div>
                  <div className="flex">
                    <p className="h-6 w-6 rounded-2xl bg-blue-700"></p>
                    <p className="mb-6">12800+</p>
                    </div>
                    <p>avoid or sequester 3 billion metric tons
                      of carbondioxide emissions anually
                      thesame as taking 50 millions car off the road every year</p>
                  
                </div>
                <div>
                  <div className="flex">
                    <p className="h-6 w-6 rounded-2xl bg-blue-700"></p>
                    <p className="mb-6">12400+</p>
                    </div>
                    <p>avoid or sequester 3 billion metric tons
                      of carbondioxide emissions anually
                      thesame as taking 50 millions car off the road every year</p>
                  
                </div>
               </div>
              </div>
             </div>

               <div className="py-10 px-4" >
              <div className="flex mt-6 ">
                
               <h3 className="text-md font-bold">Our work goes a great mile to empower rural development and purpose.
                 True care</h3>
                 <div ><button className="rounded-3xl bc-blue mt-4 px-12 text-blue-700 border-2 border-blue-700 py-3 ml-100">More Stories</button></div>
              </div>
                <div className="flex ml-12 mt-12">
              <div className="yes">
                <p className="h-50 mr-10 w-90 bg-blue-700 mb-6"></p>
               <h2 className="text-2xl font-bold mb-4">Why Nataure needs us now</h2>
                <p>The health and hapiness of humans is deeply <br /> interwined
                  with the health of the planet
                </p>
              </div>
              <div className="yes">
                <p className="h-50 mr-10 w-90 bg-blue-700 mb-6"></p>
               <h2 className="text-2xl font-bold mb-4">Why Nataure needs us now</h2>
                <p>The health and hapiness of humans is deeply <br /> interwined
                  with the health of the planet
                </p>
              </div>
              <div className="yes">
                <p className="h-50 mr-10 w-90 bg-blue-700 mb-6"></p>
               <h2 className="text-2xl font-bold mb-4">Why Nataure needs us now</h2>
                <p>The health and hapiness of humans is deeply <br />interwined
                  with the health of the planet
                </p>
              </div>
            
              </div>
              </div>

              <div className="px-10 py-14 flex">
              <p className="h-80 ml-20 w-100 bg-blue-700 mb-6"></p>
              <div className="pl-20 mt-4" >
               
                <h3 className="text-2xl font-bold mb-4">Partnership with Us?</h3>
                <p className="text-md">Are u part of a business, organization or a business group
                  collaborate with us to <br /> amplify our efforts in sustainability 
                  and support for newcommers, we welcome <br />partnership that aligns
                  with our mission</p>
            
                
                <button className="bg-blue-700 rounded-3xl mt-4 px-12 text-white  py-3" >Get In Touch</button>
              </div>
             </div>
             
            
                <div className="bg-gray-500 h-50 w-320 py-50 px-60 ">
                 
                  <div className="bg-blue-700 w-200 h-10  "></div>
                
                
              </div>
              
              

    </main>
  
  )
}

export default Page