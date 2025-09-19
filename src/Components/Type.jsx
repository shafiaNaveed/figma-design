import React from 'react'

function Type() {
  return (
    <div>
        <div className='bg-[--dark-red] flex flex-row w-[1250px] h-[710px] relative top-16 left-10 rounded-[60px] justify-between pt-32 pr-40 pb-32 pl-40'>
          <div className='w-[500px] h-[520px] relative flex right-8'>
            <img className='scale-125' src="src/assets/imgs/rec2.svg" alt="" />
            <img className='relative right-80 scale-125' src="src/assets/imgs/logo.svg" alt="" />
          </div>
          <div className='w-[600px] h-[670px] relative left-20 bottom-24'>
            <div className='w-[600px] h-56 text-white font-[700] text-5xl'>
              <h1>Just fill out the form, and we will contact you as soon as possible with the best offer.</h1>
            </div>
            <div className='w-[500px] h-[440px] rounded-[8px] flex flex-col gap-6'>
              <div className='w-[598px] h-[54px] bg-slate-100 rounded-lg pt-4 pr-6 pb-4 pl-6'>
                <h1>First Name and Last Name</h1>
              </div>
              <div className='w-[598px] h-[54px] bg-slate-100 rounded-lg pt-4 pr-6 pb-4 pl-6'>
                <h1>Company Identification Number</h1>
              </div>
              <div className='w-[598px] h-[54px] bg-slate-100 rounded-lg pt-4 pr-6 pb-4 pl-6'>
                <h1>Phone Number</h1>
              </div>
              <div className=' w-[598px] h-[54px] bg-slate-100 rounded-lg pt-3 pr-6 pb-3 pl-6'>
                <h1>Your operator.</h1>
              </div>
              <div className='w-[598px] h-[60px] bg-slate-100 rounded-lg pt-4 pr-6 pb-4 pl-6'>
                <h1>Message (optional).</h1>
              </div>
              <div className='relative'>
              <button className='text-black pt-3 pr-12 pb-3 pl-12 font-[500] relative text-xl shadow-sm shadow-white bg-white rounded-[12px]'>Send</button>
            </div>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Type