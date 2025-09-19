import React from 'react'

function Item() {
  return (
    <div>
        <div className='flex flex-col gap-12 w-[1100px] h-[480px] relative top-[80px] left-32'>
          <div className='w-[700px] h-6 font-[500] items-center relative left-36 top-2 text-2xl text-red-600 text-center'>
            <h1>Testimony</h1>
          </div>
          <div  className='w-[700px] h-6 font-[700] items-center relative left-36 text-4xl text-black text-center'>
            <h1>Our satisfied clients.</h1>
          </div>
          <div className='w-[1080px] h-[300px] flex flex-row gap-10'>
            <div className='bg-gray-100 shadow-lg shadow-gray-400 rounded-xl p-8 gap-1 w-[340px] h-[300px] '>
              <div className='w-[250px] h-52'>
                <div className='w-40 h-20 relativet top-7 left-7'>
                  <img src="src/assets/imgs/img6.svg" alt="" />
                </div>
                <div className='flex flex-col w-16 h-12 gap-1 relative left-24 bottom-16'>
                  <h1 className='font-[600]'>John</h1>
                  <h2>Customer.</h2>
                </div>
                <div className='w-36 h-7 relative bottom-7'>
                  <img src="src/assets/imgs/star.svg" alt="" />
                </div>
                <div className='w-[310px] relative right-3 font-[500]'>
                  <h1>"Thanks to you, I’m not overpaying for my phone!"</h1>
                </div>
              </div>
            </div>
            <div className='bg-gray-100 shadow-lg shadow-gray-400 rounded-xl p-7 gap-2 w-[340px] h-[300px]'>
              <div className='w-[250px] h-52'>
                <div className='w-40 h-20 relativet top-7 left-7'>
                  <img src="src/assets/imgs/img5.svg" alt="" />
                </div>
                <div className='flex flex-col w-16 h-12 gap-1 relative left-24 bottom-16'>
                  <h1 className='font-[600]'>Denis</h1>
                  <h2>Customer.</h2>
                </div>
                <div className='w-36 h-7 relative bottom-7'>
                  <img src="src/assets/imgs/star.svg" alt="" />
                </div>
                <div className='w-[310px] relative bottom-2 font-[500]'>
                  <h1>"I just had to fill out the form, and they called me right away. At first, I was afraid of how much the better plan would cost me, but I didn’t have to pay anything extra. TOP!"</h1>
                </div>
              </div>
            </div>
            <div className='bg-gray-100 shadow-lg shadow-gray-400 rounded-xl p-7 gap-2 w-[340px] h-[300px]'>
              <div className='w-[250px] h-52'>
                <div className='w-40 h-20 relativet top-7 left-7'>
                  <img src="src/assets/imgs/img4.svg" alt="" />
                </div>
                <div className='flex flex-col w-16 h-12 gap-1 relative left-24 bottom-16'>
                  <h1 className='font-[600]'>lvana</h1>
                  <h2>Customer.</h2>
                </div>
                <div className='w-36 h-7 relative bottom-7'>
                  <img src="src/assets/imgs/star.svg" alt="" />
                </div>
                <div className='w-[310px] font-[500]'>
                  <h1>"I was worried it might be some kind of scam, but when I found out I could get a cheaper plan from a well-known operator, I felt relieved. I recommend it!"</h1>
                </div>
              </div>
            </div>
            </div>
             <div className='w-36 h-3'>
                <img className='relative left-[450px]' src="src/assets/imgs/elipse.svg" alt="" />
              </div>
            </div>
    </div>
  )
}

export default Item