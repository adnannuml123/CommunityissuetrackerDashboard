import React from 'react'

const InProgressReports = () => {
    return (
        <section className='w-full flex items-center justify-start gap-5 p-5 bg-linear-to-r from-secondary-200 to-secondary-200 rounded-[40px]'>
            <div className='flex items-center justify-center bg-primary-500 h-25 min-w-25 max-w-25 rounded-[25px]'>
                <h3 className='text-4xl text-white font-medium'>2K</h3>
            </div>
            <div className='w-full'>
                <h4 className='text-xl text-primary-500 mb-2 font-medium'>Reports in progress</h4>
                <div className='relative h-4 w-full bg-white rounded-full overflow-hidden'>
                    <div className={ `h-full w-1/3 bg-primary-500 rounded-full` }></div>
                </div>
            </div>
        </section>
    )
}

export default InProgressReports