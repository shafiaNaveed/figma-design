import React from 'react'

function Category() {
  return (
    <div>
        <div className='flex'>
          <div className='w-40 h-40 relative top-[70px]'>
          <div className='bg-[--dark-red] w-20 h-20 relative top-[20px]'></div>
          <div className='bg-red-300 w-12 h-12 relative top-[22px] left-20'></div>
        </div>
        <div className='flex flex-col gap-7 w-[1050px] bg-f h-[480px] relative top-[80px] left-12'>
          <div className='w-[700px] h-6 font-[400] items-center relative left-36 top-2 text-xl text-red-600 text-center'>
            <h1>Don’t pay more than you have to.</h1>
          </div>
          <div  className='w-[700px] h-6 font-[600] items-center relative left-36 text-3xl text-red-600 text-center'>
            <h1>We will reduce your costs and you will get</h1>
          </div>
          <div className='w-[1050px] h-[300px] flex'>
            <div>
              <img className='w-[440px] h-[300px] relative top-5' src="src/assets/imgs/rec.svg" alt="" />
             <div>
              <div className='w-44 h-40 relative bottom-56 left-10'>
                <img className='w-12' src="src/assets/imgs/hand.svg" alt="" />
                <h1 className='w-[200px] text-xl font-[700] relative top-4'>Personal approach</h1>
                <h1 className='w-[260px] font-[400] relative top-7'>We’ll find a plan that fits your exact needs.</h1>
                <div className='w-12 h-12 font-[500] text-white text-xl justify-center text-center relative top-3 left-[230px] rounded-lg items-center bg-[--dark-red]'>
                  <h1 className='relative top-2'>01</h1>
                </div>
              </div>
             </div>
            </div>
            <div>
              <img className='w-[440px] h-[300px] relative top-5' src="src/assets/imgs/rec.svg" alt="" />
             <div>
              <div className='w-44 h-40 p-2 relative bottom-56 left-9'>
                <img className='w-12' src="src/assets/imgs/img9.svg" alt="" />
                <h1 className='w-[270px] text-xl font-[700] relative top-4'>Lowest price on the market.</h1>
                <h1 className='w-[260px] font-[400] relative top-7'>You get top-quality services at the lowest prices.</h1>
                <div className='w-12 h-12 font-[500] text-white text-xl justify-center text-center relative top-3 left-[235px] rounded-lg items-center bg-[--dark-red]'>
                  <h1 className='relative top-2'>02</h1>
                </div>
              </div>
             </div>
            </div>
            <div>
              <img className='w-[440px] h-[300px] relative top-5' src="src/assets/imgs/rec.svg" alt="" />
             <div>
              <div className='w-44 h-40 relative bottom-56 left-9'>
                <img className='w-12' src="src/assets/imgs/img8.svg" alt="" />
                <h1 className='w-[240px] text-xl font-[700] relative top-4'>Unlimited data and calls.</h1>
                <h1 className='w-[260px] font-[400] relative top-7'>Enjoy unlimited data and calls, wherever you are.</h1>
                <div className='w-12 h-12 font-[500] text-white text-xl justify-center text-center relative top-3 left-[235px] rounded-lg items-center bg-[--dark-red]'>
                  <h1 className='relative top-2'>03</h1>
                </div>
              </div>
             </div>
            </div>
          </div>
          <div className='relative bottom-5'>
              <button className='text-white pt-3 pr-10 pb-3 pl-10 font-[500] text-xl relative left-[430px] shadow-md shadow-red-500 bg-[--dark-red] rounded-[12px]'>I want to save</button>
            </div>
        </div>
        </div>
        <div className='flex'>
          <div className='w-40 h-40 relative top-16 left-[1120px]'>
          <div className='bg-[--dark-red] w-20 h-20 relative left-20 top-[20px]'></div>
          <div className='bg-red-300 w-12 h-12 relative top-[22px] left-8'></div>
        </div>
        </div>
    </div>
  )
}

export default Category