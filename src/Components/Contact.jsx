import React from 'react'

function Contact() {
  return (
    <div>
        <div>
          <div className='flex'>
          <div className='w-40 h-40 relative top-36 left-[1120px]'>
          <div className='bg-[--dark-red] w-20 h-20 relative left-20 top-[20px]'></div>
          <div className='bg-red-300 w-12 h-12 relative top-[22px] left-8'></div>
        </div>
        </div>
        <div className='w-[1000px] h-[600px] relative left-32'>
          <div className='w-[700px] h-6 font-[500] items-center relative left-36 top-1 text-2xl text-red-600 text-center'>
            <h1>How to do it?</h1>
          </div>
          <div  className='w-[700px] h-6 font-[700] items-center relative left-36 text-5xl top-6 text-black text-center'>
            <h1>How to do it?</h1>
          </div>
          <div className='relative top-40 w-[1000px] h-[300px]'>
            <div className='w-[1000px] relative top-20'>
              <img src="src/assets/imgs/img3.svg" alt="" />
              <div className=' w-52 h-56 relative  text-center bottom-52 left-24'>
                <div className='h-44 w-52'>
                  <div className='w-36 h-28 relative left-9'>
                    <div className='flex flex-row bg-red-300 w-20 pt-1 pr-8 pb-1 pl-3 font-[500] text-red-600 relative left-9'>
                      <h1>1.</h1>
                      <h1> Step</h1>
                    </div>
                    <h1 className='font-[600] text-[18px] relative left-1 top-7'>Fill out the form.</h1>
                  </div>
                  <h1 className='mt-2'>Just fill out the form and your tariff journey begins.</h1>
                </div>
                <div className='w-8 h-8 bg-red-500 rounded-full relative left-20 top-2'></div>
              </div>
              <div className='w-52 h-56 relative text-center left-[400px] bottom-96 flex flex-col-reverse'>
                <div className='h-44 w-52'>
                  <div className='w-36 h-28 relative left-9'>
                    <div className='flex flex-row bg-red-300 w-20 pt-1 pr-8 pb-1 pl-3 font-[500] text-red-600 relative left-9'>
                      <h1>2.</h1>
                      <h1> Step</h1>
                    </div>
                    <h1 className='font-[600] text-[18px] relative left-1 top-7'>We will call you.</h1>
                  </div>
                  <h1 className='mt-2'>We will present you with a tailored offer and arrange the details with you.</h1>
                </div>
                <div className='w-8 h-8 bg-red-500 rounded-full relative left-24 bottom-3'></div>
              </div>
              <div className='w-52 h-56 relative text-center left-[710px]  bottom-[673px]'>
                <div className='h-48 w-52'>
                  <div className='w-36 h-28 relative left-9'>
                    <div className='flex flex-row bg-red-300 w-20 pt-1 pr-8 pb-1 pl-3 font-[500] text-red-600 relative left-9'>
                      <h1>3.</h1>
                      <h1> Step</h1>
                    </div>
                    <h1 className='font-[600] text-[18px] relative left-1 top-7'>Enjoy the savings.</h1>
                  </div>
                  <h1 className='mt-2'>Enjoy the new plan that will save you money and bring greater convenience.</h1>
                </div>
                <div className='w-8 h-8 bg-red-500 rounded-full relative left-24 top-1'></div>
              </div>
            </div>
          </div>
          <div className='relative'>
              <button className='text-white pt-3 pr-9 pb-3 pl-8 font-[500] top-48 relative left-[430px] text-xl shadow-md shadow-red-500 bg-[--dark-red] rounded-[12px]'>I want to save</button>
            </div>
        </div>
        <div className='flex'>
          <div className='w-40 h-40 relative bottom-16'>
          <div className='bg-[--dark-red] w-20 h-20 relative top-[20px]'></div>
          <div className='bg-red-300 w-12 h-12 relative top-[22px] left-20'></div>
        </div>
        </div>
        </div>
    </div>
  )
}

export default Contact