import React from 'react'

const Stat = ({ heading, count }) => {
    return (
        <div className='flex flex-col items-center justify-center gap-3 text-white px-2 md:px-4'>
            <h5 className='text-lg'>{ heading }</h5>
            <h4 className='text-2xl font-medium'>{ count }</h4>
        </div>
    )
}

const Divider = () => {
    return (
        <div className='border-l-2 border-dotted border-white my-2' />
    )
}

const Statistics = () => {
    return (
        <section className='w-full flex flex-col md:flex-row items-stretch justify-between gap-5 md:gap-8'>
            <div className='w-full bg-linear-to-r from-secondary-600 to-secondary-700 p-10 rounded-[50px]'>
                <h3 className='text-xl text-white'>Total Reports</h3>
                <h2 className='text-4xl text-white font-semibold mt-3'>10K</h2>
                <div className='flex items-stretch justify-between gap-5 mt-5 overflow-scroll'>
                    <Stat heading={ "WASA" } count={ "2.5K" } />
                    <Divider />
                    <Stat heading={ "IESCO" } count={ "1.5K" } />
                    <Divider />
                    <Stat heading={ "Muncipality" } count={ "5K" } />
                    <Divider />
                    <Stat heading={ "Other" } count={ "1K" } />
                </div>
            </div>
            <div className='w-full max-w-[400px] sm:max-w-screen bg-primary-500 p-10 rounded-[50px] '>
                <h3 className='text-xl text-white'>Pending Reports</h3>
                <h2 className='text-4xl text-white font-semibold mt-3'>10K</h2>
            </div>
        </section>
    )
}

export default Statistics