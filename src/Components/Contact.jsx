import React from 'react'

function Contact() {
    return (
        <>
            <div className="py-16 bg-pink-50">
                <div className="max-w-6xl px-4 grid grid-cols-1 md:grid-cols-2 gap-8">

                    <div className=' ps-2 md:ps-10'>
                        <h2 className="text-6xl font-bold mb-6">Get in Touch</h2>
                        <div className="flex flex-col justify-start space-y-4">
                            <p>Morbi felis massa enim ut vitae egestas purus commodo quis vitae iaculis nullam sit est proin netus amet facilisis.</p>
                            <p className="text-gray-600 text-xl">
                                <a href="abc@example.com" className="hover:underline">hello@example.com</a>
                            </p>
                            <p className="text-gray-600 text-xl"> +1 (234) 567‑890</p>
                            <p className="text-gray-600 text-xl">1234 Elm Street, City, Country</p>
                            <h1 className=' font-bold letter-spacing-lg'>Social Media</h1>
                            <div className="flex space-x-4 pt-4">
                                <i className="fa-brands fa-twitter text-xl hover:text-blue-400 cursor-pointer"></i>
                                <i className="fa-brands fa-linkedin text-xl hover:text-blue-600 cursor-pointer"></i>
                                <i className="fa-brands fa-facebook text-xl hover:text-blue-700 cursor-pointer"></i>
                            </div>
                        </div>
                    </div>
                    <form className="space-y-4">
                        <div>
                            <h1 className='text-4xl font-bold mb-3'>Send Message</h1>
                            <label className="block text-sm font-medium mb-1">Name</label>
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-200"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-200"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Message</label>
                            <textarea
                                rows="5"
                                placeholder="Your message..."
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring focus:ring-blue-200"
                            />
                        </div>
                        <button
                            type="submit"
                            className="mt-4 bg-black text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
                        >
                            submit
                        </button>
                    </form>
                </div>



            </div>


            <div className="sec-10 flex flex-col justify-center items-center space-y-5 p-5 pt-20 bg-yellow-200 pb-20">
                <h2 className="font-bold text-gray-600 text-2xl">Start Learning Today</h2>
                <p className='text-gray-600 w-full md:w-1/2 text-center'>Purus sodales commodo et sit mauris est facilisis molestie eget ut turpis nisi vestibulum morbi vivamus.</p>
                <button className="p-3 bg-black hover:bg-yellow-200 hover:text-gray-600 hover:border-gray-600 hover:border-1 text-white rounded-full  duration-300 font-semibold">
                    Start Learning Now
                </button>
            </div>
        </>
    )
}

export default Contact