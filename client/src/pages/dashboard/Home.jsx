import React from 'react'
import Statistics from '../../theme/sections/admin/home/Statistics'

const Home = () => {
    return (
        <section className='flex items-start justify-start w-full gap-8'>
            <div className='w-[65%]'>  
                <Statistics />
            </div>
            <div className='w-[35%]'>
                XYZ
            </div>
        </section>
    )
}

export default Home