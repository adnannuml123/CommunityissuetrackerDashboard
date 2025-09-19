import React from 'react'
import { FaGooglePlay, FaApple } from "react-icons/fa"
import MobileMockup from '/images/mobile-mockup.png'

const DownloadApp = () => {
    return (
        <section id="download" className="bg-gradient-to-r from-primary-500 to-primary-700 text-white flex flex-col md:flex-row items-center justify-between px-5 md:px-25 lg:px-40 overflow-hidden py-10">
            <div className="w-full md:w-1/2 mb-10 md:mb-0">
                <h3 className="text-3xl sm:text-4xl font-bold mb-4">Download Our Mobile App</h3>
                <p className="text-lg mb-8 opacity-90">
                    Take the power of community action with you wherever you go. Our mobile app makes reporting issues easier than ever.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start space-x-4">
                    <a href="#"  className="text-xl  flex items-end justify-between gap-5 px-6 py-3 bg-white text-primary-500 rounded-lg shadow-md font-semibold hover:opacity-80 transition duration-300">App Store <FaApple className='text-3xl' /></a>
                    <a href="#"  className="text-xl  flex items-end justify-between gap-5 px-6 py-3 bg-white text-primary-500 rounded-lg shadow-md font-semibold hover:opacity-80 transition duration-300">Google Play <FaGooglePlay className='text-2xl' /></a>
                </div>
            </div>
            <div className="w-full md:w-1/2 self-end">
                <img src={ MobileMockup } className='w-[70%] md:w-1/3 h-full object-contain mx-auto -mb-40' />
            </div>
        </section>
    )
}

export default DownloadApp