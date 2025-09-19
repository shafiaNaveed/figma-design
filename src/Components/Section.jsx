import React from 'react'

function Section() {
  return (
    <div>
        <div className='bg-[--dark-red] flex flex-row w-[1250px] h-[500px] relative bottom-6 left-10 rounded-[60px] justify-between pt-32 pr-40 pb-32 pl-40'>
          <div className='text-white p-5 relative right-12 bottom-20 flex flex-col w-[590px] h-[420px] gap-7'>
            <div className='w-[520px] h-[100px] font-[700] text-5xl'>
              <h1>Who we are and what we do.</h1>
            </div>
            <div className='w-[520px] h-[150px] font-[400] relative bottom-5 text-xl'>
              <h1>"We are a team of experts – providing the best mobile services at great prices. Our goal is to help people save money where it’s unnecessary to overpay. We have been active in the mobile market for many years, which has allowed us to establish partnerships with well-known operators and negotiate the most advantageous prices for our clients."</h1>
            </div>
            <div className='flex flex-row relative top-8'>
              <button className='text-black pt-4 pr-8 pb-4 pl-8 font-[500] shadow-md shadow-white text-xl bg-white rounded-[12px]'>I want to save</button>
            </div>
          </div>
          <div className='w-[700px] h-[520px] relative left-20 bottom-52 flex'>
            <img className='relative w-[550px] h-[580px]' src="src/assets/imgs/img2.svg" alt="" />
          </div>
        </div>
    </div>
  )
}

export default Section