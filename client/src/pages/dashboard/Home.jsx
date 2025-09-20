import React from 'react'
import Statistics from '../../theme/sections/admin/home/Statistics'
import PendingReports from '../../theme/sections/admin/home/PendingReports'
import ReportStatistics from '../../theme/sections/admin/home/ReportStatistics'
import ProgressSection from '../../theme/sections/admin/home/ProgressSection'

const Home = () => {
    return (
        <section className='flex flex-col xl:flex-row items-start justify-start w-full gap-8'>
            <div className='w-full 2xl:w-[55%] flex flex-col items-start justify-start gap-8'>  
                <Statistics />
                <PendingReports />
            </div>
            <div className='w-full 2xl:w-[45%] flex flex-col items-start justify-start gap-8'>
                <ProgressSection title={ "Reports in progress" } count={ "2K" } progress={ 75 } />
                <ReportStatistics />
                <ProgressSection title={ "Reports Forwarded" } count={ "5K" } progress={ 75 } />
            </div>
        </section>
    )
}

export default Home