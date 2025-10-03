import React from 'react'

function About() {
    return (
        <div className='about'>

            
            <div className="sec-1 flex flex-col md:flex-row p-10   md:pt-25 md:pb-20  ">
                <div className="left-side flex flex-col gap-5 md:p-5 md:w-1/2">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">About</h1>
                </div>
                <div className="right-side mt-6 md:mt-0 md:w-2/4 flex flex-col gap-5 justify-center">
                    <div className='text-black font-semibold'>________</div>
                    <p className='text-gray-600 font-semibold'>Quis ultricies vestibulum aliquet dolor scelerisque nibh orci adipiscing consectetur diam vel vulputate felis, pretium sociis imperdiet praesent lorem enim donec porttitor euismod facilisi.</p>
                </div>
            </div>



            <div className="video-sec">
                <video src="../public/WhatsApp Video 2025-07-17 at 11.07.25 AM.mp4"
                    className='h-96 min-w-full aspect-video '
                    controls
                    type="video/mp4"
                    autoPlay
                    loop
                    muted
                    playsInline

                >

                </video>
            </div>
            <div className="sec-3 flex flex-col md:flex-row justify-between p-5  pb-20 ">
                <div className="left-side w-full md:w-1/3 flex flex-col gap-5 leading-tight p-10">
                    <h2 className='text-4xl md:text-4xl font-bold '>
                        Hi. I am Dylan Collin, and I will be your Modern Javascript instructor
                    </h2>
                </div>
                <div className="left-side w-full md:w-1/2 flex flex-col gap-5 leading-tight p-10">
                    <p className='text-gray-600 font-semibold'>
                        Sapien hendrerit consequat pulvinar hac porttitor congue ac imperdiet vitae porta sed duis tristique arcu eget purus sit id quisque amet ornare et aliquet neque tellus amet.
                    </p>
                    <p>
                        Sapien hendrerit consequat pulvinar hac porttitor congue ac imperdiet vitae porta sed duis tristique arcu eget purus sit id quisque amet ornare et aliquet neque tellus amet.
                    </p>
                    <p>
                        Sapien hendrerit consequat pulvinar hac porttitor congue ac imperdiet vitae porta sed duis tristique arcu eget purus sit id quisque amet ornare et aliquet neque tellus amet.
                    </p>
                </div>
            </div>
            <div className="sec-4 flex flex-col md:flex-row md:ps-10 justify-between items-center gap-10 w-full p-5 pb-20">
                <div className="left-side w-full md:w-1/3 flex flex-col gap-6">
                    <h1 className='font-semibold text-center md:text-start  ps-4 leading-tight letter-spacing-10'>As Featured In:</h1>
                    <div className="image-sec grid grid-cols-2 grid-row-3 gap-10 p-5">
                        <img src="../public/ecourse-template-featured-in-logos-1.svg" alt="" className='h-10 w-35' />
                        <img src="../public/ecourse-template-featured-in-logos-2.svg" alt="" className='h-10 w-35' />
                        <img src="../public/ecourse-template-featured-in-logos-1.svg" alt="" className='h-10 w-35' />
                        <img src="../public/ecourse-template-featured-in-logos-2.svg" alt="" className='h-10 w-35' />
                        <img src="../public/ecourse-template-featured-in-logos-1.svg" alt="" className='h-10 w-35' />
                        <img src="../public/ecourse-template-featured-in-logos-2.svg" alt="" className='h-10 w-35' />


                    </div>
                </div>
                <div className="right-side w-full md:w-1/2 flex flex-col  gap-6 pt-10 ">
                    <div className="box border-b-1 border-gray-200 pb-5 space-y-3">
                        <h4 className='font-bold text-lg '>Experiences:</h4>
                        <p className='text-gray-600 font-semibold'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. </p>
                    </div>
                    <div className="box border-b-1 border-gray-200 pb-5">
                        <h4 className='font-bold text-lg '>2012 - 2014</h4>
                        <p className='text-gray-600 font-semibold'>Junior front-end developer at Circlesquare </p>
                    </div>
                    <div className="box border-b-1 border-gray-200 pb-5">
                        <h4 className='font-bold text-lg'>2015 - 2018</h4>
                        <p className='text-gray-600 font-semibold'>Full-stack developer at Moove</p>
                    </div>
                    <div className="box border-b-1 border-gray-200 pb-5">
                        <h4 className='font-bold text-lg'>2019 - Now</h4>
                        <p className='text-gray-600 font-semibold'>Senior Javascript Engineer at QC Media</p>
                    </div>

                </div>
            </div>



            <div className="sec-10 flex flex-col justify-center items-center w-full space-y-5 p-5 pt-20 bg-yellow-200 pb-20">
                <h2 className="font-bold text-gray-600 text-2xl">Start Learning Today</h2>
                <p className='text-gray-600 w-full md:w-1/2 text-center'>Purus sodales commodo et sit mauris est facilisis molestie eget ut turpis nisi vestibulum morbi vivamus.</p>
                <button className="p-3 bg-black hover:bg-yellow-200 hover:text-gray-600 hover:border-gray-600 hover:border-1 text-white rounded-full  duration-300 font-semibold">
                    Start Learning Now
                </button>
            </div>
        </div>


    )
}

export default About
