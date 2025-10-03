import React from 'react'

function Home() {
    return (
        <>
            <div className="home flex flex-col md:flex-row justify-between items-center p-5 min-h-screen bg-[url('/ecourse-template-grad-bg.svg')] bg-cover bg-center">
                <div className="left_side flex flex-col gap-7 p-5 md:w-1/2">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                        <span className="block  md:hidden">Learn Modern Javascript</span>
                        <span className="hidden md:block ">
                            learn
                            <br />Modern
                            <br />Javascript
                        </span>
                    </h1>
                    <p className="text-gray-500 font-bold">
                        Nulla semper rhoncus ultrices varius euismod viverra tincidunt nibh aliquam imperdiet lectus libero molestie orci.
                    </p>
                    <div className='flex items-center justify-center md:justify-start'>
                        <button className="bg-black   p-4 md:p-5 rounded-full text-white hover:cursor-pointer">
                            Start Learning Now
                        </button>
                    </div>
                </div>
                <div className="right_side mt-6 md:mt-0 md:w-1/2 flex justify-center">
                    <img src="/ecourse-template-hero-device-img.png" alt="" className="w-full max-w-md" />
                </div>
            </div>

            {/* Section_2 */}

            <div className="sec-2 flex flex-col md:flex-row">
                <div className="left-side flex justify-between items-center p-3">
                    
                </div>
                <div className="right-side flex justify-between items-center p-3">

                </div>
            </div>


            {/* Secti0n-3 */}


            <div className="sec-3 flex flex-col pb-30 p-10">
                <div className="header flex flex-col gap-4 justify-center items-center p-4 pt-10">
                    <p className='font-bold'>Courses</p>
                    <h1 className='text-2xl md:text-4xl font-bold'>What you will learn</h1>
                    <p className='text-gray-600 text-center md:w-1/2'>
                        Tellus nulla lectus faucibus vitae, non sem
                        sollicitudin nunc ipsum volutpat dolor nec facilisis pulvinar mus ut egestas ultrices amet,
                        ridiculus senectus at.
                    </p>
                </div>



                <div className="gallery-sec grid grid-col-1 grid-row-6 md:grid-cols-2 md:grid-rows-3 gap-8 p-4">
                    <div className="card bg-gray-100 hover:bg-white flex flex-col gap-4 p-10 border border-gray-100 border-solid rounded-2xl shadow-xl transition duration-300 ease-in-out">
                        <img src="../public/ecourse-template-courses-img-cover-2.jpeg" alt="" className='w-full h-78 object-cover rounded-xl' />
                        <h1 className='text-4xl font-bold'>Intoduction</h1>
                        <p className='text-gray-600'>Quis ultricies vestibulum aliquet dolor scelerisque nibh orci adipiscing consectetur diam vel vulputate felis,
                            pretium sociis imperdiet praesent lorem enim donec porttitor..
                        </p>
                    </div>
                    <div className="card bg-gray-100 hover:bg-white flex flex-col gap-4 p-10 border border-gray-100 border-solid rounded-2xl shadow-xl transition duration-300 ease-in-out">
                        <img src="../public/ecourse-template-courses-img-cover-2.jpeg" alt="" className='w-full h-78 object-cover rounded-xl' />
                        <h1 className='text-4xl font-bold'>Intoduction</h1>
                        <p className='text-gray-600'>Quis ultricies vestibulum aliquet dolor scelerisque nibh orci adipiscing consectetur diam vel vulputate felis,
                            pretium sociis imperdiet praesent lorem enim donec porttitor..
                        </p>
                    </div>
                    <div className="card bg-gray-100 hover:bg-white flex flex-col gap-4 p-10 border border-gray-100 border-solid rounded-2xl shadow-xl transition duration-300 ease-in-out">
                        <img src="../public/ecourse-template-courses-img-cover-2.jpeg" alt="" className='w-full h-78 object-cover rounded-xl' />
                        <h1 className='text-4xl font-bold'>Intoduction</h1>
                        <p className='text-gray-600'>Quis ultricies vestibulum aliquet dolor scelerisque nibh orci adipiscing consectetur diam vel vulputate felis,
                            pretium sociis imperdiet praesent lorem enim donec porttitor..
                        </p>
                    </div>
                    <div className="card bg-gray-100 hover:bg-white flex flex-col gap-4 p-10 border border-gray-100 border-solid rounded-2xl shadow-xl transition duration-300 ease-in-out">
                        <img src="../public/ecourse-template-courses-img-cover-2.jpeg" alt="" className='w-full h-78 object-cover rounded-xl' />
                        <h1 className='text-4xl font-bold'>Intoduction</h1>
                        <p className='text-gray-600'>Quis ultricies vestibulum aliquet dolor scelerisque nibh orci adipiscing consectetur diam vel vulputate felis,
                            pretium sociis imperdiet praesent lorem enim donec porttitor..
                        </p>
                    </div>
                    <div className="card bg-gray-100 hover:bg-white flex flex-col gap-4 p-10 border border-gray-100 border-solid rounded-2xl shadow-xl transition duration-300 ease-in-out">
                        <img src="../public/ecourse-template-courses-img-cover-2.jpeg" alt="" className='w-full h-78 object-cover rounded-xl' />
                        <h1 className='text-4xl font-bold'>Intoduction</h1>
                        <p className='text-gray-600'>Quis ultricies vestibulum aliquet dolor scelerisque nibh orci adipiscing consectetur diam vel vulputate felis,
                            pretium sociis imperdiet praesent lorem enim donec porttitor..
                        </p>
                    </div>
                    <div className="card bg-gray-100 hover:bg-white flex flex-col gap-4 p-10 border border-gray-100 border-solid rounded-2xl shadow-xl transition duration-300 ease-in-out">
                        <img src="../public/ecourse-template-courses-img-cover-2.jpeg" alt="" className='w-full h-78 object-cover rounded-xl' />
                        <h1 className='text-4xl font-bold'>Intoduction</h1>
                        <p className='text-gray-600'>Quis ultricies vestibulum aliquet dolor scelerisque nibh orci adipiscing consectetur diam vel vulputate felis,
                            pretium sociis imperdiet praesent lorem enim donec porttitor..
                        </p>
                    </div>
                    
                    
                    
                    
                </div>
            </div>

            {/* Section-6 */}
            <div className="sec-6 bg-[url('../public/ecourse-template-grad-bg.svg')] bg-cover bg-center flex flex-col md:flex-row justify-between items-center p-10">
            <div className="left-side">
                <img src="./" alt="" />
            </div>
            
            </div>


            {/* Sectionn */}
            <div className="sec-10 flex flex-col justify-center items-center space-y-5 p-5 pt-20 bg-yellow-200 pb-20">
                <h2 className ="font-bold text-gray-600 text-2xl">Start Learning Today</h2>
                <p className='text-gray-600 w-full md:w-1/2 text-center'>Purus sodales commodo et sit mauris est facilisis molestie eget ut turpis nisi vestibulum morbi vivamus.</p>
                <button className="p-3 bg-black hover:bg-yellow-200 hover:text-gray-600 hover:border-gray-600 hover:border-1 text-white rounded-full  duration-300 font-semibold">
                    Start Learning Now
                </button>
            </div>
        </>
    )
}

export default Home;