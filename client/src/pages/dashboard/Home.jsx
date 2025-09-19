import React from 'react'
import Statistics from '../../theme/sections/admin/home/Statistics'
import PendingReports from '../../theme/sections/admin/home/PendingReports'
import InProgressReports from '../../theme/sections/admin/home/InProgressReports'
import ReportStatistics from '../../theme/sections/admin/home/ReportStatistics'

const Home = () => {
    return (
        <section className='flex items-start justify-start w-full gap-8'>
            <div className='w-[65%] flex flex-col items-start justify-start gap-8'>  
                <Statistics />
                <PendingReports />
            </div>
            <div className='w-[35%] flex flex-col items-start justify-start gap-8'>
                <InProgressReports />
                <ReportStatistics />
            </div>
        </section>
    )
}

export default Home