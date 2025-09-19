import React from 'react'
import Header from '../../layout/client/Header'
import { FaArrowRight } from 'react-icons/fa'
import Background from '/images/backgrounds/bg-01.jpg'
import MobileMockup from '/images/mobile-mockup.png'

const HeroSection = () => {
    return (
        <section 
            className="overflow-hidden"
            style={{ background: `url('${ Background }')` }}
        >
            <Header />
            <div className='h-[100dvh] bg-gradient-to-r from-primary-500/90 to-primary-700/90 flex flex-col md:flex-row items-center md:justify-between gap-10 px-5 md:px-25 lg:px-40 pb-20'>
                <div className="w-full md:w-1/2 text-center md:text-left mt-30 md:m-0">
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl text-white font-extrabold leading-tight tracking-tight mb-4">Report, Track, and Resolve Issues</h2>
                    <p className="text-white text-lg mb-8 opacity-90">Empower your community by reporting issues related to WASA, IESCO, Municipality, and more. Our platform connects you with the right departments for swift action.</p>
                    <a href="#download" className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition duration-300 shadow-lg">Get Started <FaArrowRight className="inline-block ml-2 w-5 h-5" /></a>
                </div>
                <div className="w-full md:w-1/2 md:self-end">
                    <img src={ MobileMockup } className='w-[70%] md:w-1/2 h-full object-contain mx-auto md:-mb-40' />
                </div>
            </div>
        </section>
    )
}

export default HeroSection