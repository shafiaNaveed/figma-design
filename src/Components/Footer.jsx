import React from 'react'

function Footer() {
  return (
    <div>
        <div className='flex flex-col w-[1000px] h-[600px] gap-16 relative top-20 left-40'>
            <div className='flex flex-col w-[500px] h-20 gap-4 text-center relative left-60'>
                <h1 className='text-2xl text-red-600'>FAQ</h1>
                <h1 className='text-4xl font-[700]'>Frequently Asked Questions</h1>
            </div>
            <div className='flex flex-col w-[1000px] h-[600px] gap-10'>
                <div className='flex flex-col border-2 border-red-400 shadow shadow-red-300 w-[1000px] h-[160px] rounded-xl gap-2 pt-7 pr-9 pb-7 pl-9'>
                    <div className='w-[900px] flex flex-col h-40 gap-7'>
                        <div className='flex flex-row w-[900px] h-10 gap-96'>
                           <h1 className='text-xl text-red-600 font-[600]'>How does it work?</h1>
                           <img className='h-10 w-10 shadow rounded-full relative p-1 left-[350px]' src="src/assets/imgs/Arrow 7.svg" alt="" />
                        </div>
                        <h3>After you fill out the form on the website, our specialist will contact you with the best offer tailored specifically to your needs. We will take care of everything for you, and you can start saving!</h3>
                    </div>
                </div>
                <div className='w-[1000px] flex flex-row border-2 border-gray-200 rounded-xl h-16'>
                    <h1 className='text-2xl font-[600] relative top-4 left-6 w-[900px]'>How much do your services cost?</h1>
                    <img className='h-10 w-10 shadow rounded-full relative p-1 top-1 left-2 rotate-180' src="src/assets/imgs/Arrow 7.svg" alt="" />
                </div>
                <div className='w-[1000px] border-2 border-gray-200 rounded-xl h-16'>
                    <h1 className='text-2xl font-[600] relative top-4 left-6 w-[900px]'>Are my personal data safe with you?</h1>
                    <img className='h-10 w-10 shadow rounded-full relative p-1 left-[910px] bottom-6 rotate-180' src="src/assets/imgs/Arrow 7.svg" alt="" />
                </div>
                <div className='w-[1000px] border-2 border-gray-200 rounded-xl h-16'>
                    <h1 className='text-2xl font-[600] relative top-4 left-6 w-[900px]'>Are the plans you offer really the cheapest?</h1>
                    <img className='h-10 w-10 shadow rounded-full relative p-1 left-[910px] bottom-6 rotate-180' src="src/assets/imgs/Arrow 7.svg" alt="" />
                </div>
                <div className='w-[1000px] border-2 border-gray-200 rounded-xl h-16'>
                    <h1 className='text-2xl font-[600] relative top-4 left-6 w-[900px]'>Why don’t you mention anywhere on the website which operator it is?</h1>
                    <img className='h-10 w-10 shadow rounded-full relative left-[910px] p-1 bottom-6 rotate-180' src="src/assets/imgs/Arrow 7.svg" alt="" />
                </div>
            </div>
            <div className='flex'>
          <div className='w-40 h-40 relative bottom-36 left-[1000px]'>
          <div className='bg-[--dark-red] w-20 h-20 relative left-20 top-[20px]'></div>
          <div className='bg-red-300 w-12 h-12 relative top-[22px] left-8'></div>
        </div>
        </div>
        </div>
        <div className='bg-[--dark-red] flex flex-row-reverse w-[1070px] h-[460px] relative top-80 left-36 rounded-[60px] justify-between pt-32 pr-40 pb-32 pl-40'>
          <div className='text-white p-5 relative left-32 bottom-24 flex flex-col w-[520px] h-[420px] gap-10'>
            <div className='w-[500px] h-[200px] font-[700] text-4xl'>
              <h1>Do you want to save money and get the cheapest mobile services?</h1>
            </div>
            <div className='w-[500px] h-[150px] font-[400] relative bottom-7 text-xl'>
              <h1>Fill out the form and gain exclusive access to mobile plans from a trusted provider at unbeatable prices you won’t find anywhere else.</h1>
            </div>
            <div className='flex flex-row relative bottom-10'>
              <button className='text-black pt-4 pr-8 pb-4 pl-8 text-xl font-[500] shadow-md shadow-white bg-white rounded-[12px]'>I want to save</button>
            </div>
          </div>
            <img className='h-[540px] relative left-32 bottom-52' src="src/assets/imgs/img.svg" alt="" />
        </div>
        <div className='flex flex-col bg-black pt-5 pr-60 pb-5 pl-60 mt-40 w-[1330px] h-[700px]'>
            <div className='flex flex-row text-white w-[1070px] relative right-24 top-60 gap-24 h-[200px]'>
                <div className='w-[250px] h-36'>
                    <h1 className='w-36 h-7 text-2xl text-red-600 font-[700]'>Mobile plan</h1>
                    <h3 className='w-[250px] h-24 relative top-4'>Mobilní Tarif connects you with the best mobile plans in Czechia, saving time and money.</h3>
                </div>
                <div className='flex flex-col w-40 h-[198px] gap-4'>
                    <h2 className='font-[600] text-xl'>Quick links.</h2>
                    <div className='w-32 h-40 flex flex-col gap-2'>
                        <h3>Home</h3>
                        <h3>About us</h3>
                        <h3>Services / Offers</h3>
                        <h3>Blog</h3>
                        <h3>Contact</h3>
                    </div>
                </div>
                <div className='flex flex-col w-52 h-[180px]'>
                    <h2 className='font-[600] text-xl'>Contact us</h2>
                    <div className='w-52 h-40 flex flex-col gap-2 relative top-3'>
                        <div className='flex flex-row'>
                            <img className='h-6 flex relative top-2' src="src/assets/imgs/Group.svg" alt="" />
                            <h3 className='relative top-2 left-3'>(800) 370-6180</h3>
                        </div>
                        <div className='flex flex-row'>
                            <img className='h-5 flex relative top-4' src="src/assets/imgs/msg.svg" alt="" />
                            <h3 className='relative top-3 left-3'>mobilní tarif@gmail.com</h3>
                        </div>
                        <div className='flex flex-row'>
                            <img className='h-5 flex relative top-6' src="src/assets/imgs/prof.svg" alt="" />
                            <h3 className='relative top-6 left-4'>132 Royal Oaks Blvd. Franklin, TN 37067</h3>
                        </div>
                    </div>
                </div>
                <div className='flex flex-col w-40 h-40 gap-7'>
                    <h1 className='font-[600] text-xl'>Social media</h1>
                    <div className='w-40 h-28 flex flex-col gap-2'>
                      <div className='flex flex-row'>
                        <img className='h-8' src="src/assets/imgs/fb.svg" alt="" />
                        <h2 className='relative left-2 top-1'>facebook</h2>
                      </div>
                      <div className='flex flex-row'>
                        <img className='h-8' src="src/assets/imgs/insta.svg" alt="" />
                        <h2 className='relative left-2 top-1'>Instagram</h2>
                      </div>
                      <div className='flex flex-row'>
                        <img className='h-8' src="src/assets/imgs/twitt.svg" alt="" />
                        <h2 className='relative left-2 top-1'>Tweeter</h2>
                      </div>
                    </div>
                </div>
            </div>
            <h1 className='text-white text-xl relative top-[400px] left-72 font-[400] w-96'>© 2025 Mobilní Tarif. All rights reserved.</h1>
        </div>
    </div>
  )
}

export default Footer