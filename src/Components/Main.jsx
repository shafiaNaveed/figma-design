import React from 'react'

function Main() {
  return (
    <div>
        <div className='bg-[--dark-red] flex flex-row w-[1260px] h-[660px]  relative top-10 left-10 rounded-[60px] justify-between pt-[120px] pr-40 pb-[120px] pl-40'>
          <div className='text-white flex w-[400px] h-[360px] flex-col gap-16'>
            <div className='font-[700] text-5xl'>
              <h1>The best-value mobile services on the market</h1>
            </div>
            <div className='w-[300px] h-[150px] font-[400] relative text-2xl'>
              <h1>Get exclusive plans with unlimited calls and data at the best prices</h1>
            </div>
            <div className='flex flex-row w-[400px] h-[360px]'>
              <button className='text-black text-xl pt-4 pr-12 pb-4 pl-12 font-[500] shadow-md shadow-white bg-white rounded-[12px]'>I want to save</button>
            </div>
          </div>
          <div className='w-[700px] h-[520px] relative left-20 flex'>
            <img className='w-[600px]' src="src/assets/imgs/icons.svg" alt="" />
            <img className='relative right-[465px] w-[500px] h-[450px] top-12' src="src/assets/imgs/image.png" alt="" />
          </div>
        </div>
    </div>
  )
}

export default Main