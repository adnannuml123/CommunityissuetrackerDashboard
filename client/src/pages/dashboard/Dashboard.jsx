import React from 'react'
import Sidebar from '../../theme/layout/admin/Sidebar'
import Header from '../../theme/layout/admin/Header'
import Home from './Home'

const Dashboard = () => {
    return (
        <section className='h-[100vh] flex items-center justify-between bg-secondary-300 overflow-scroll'>
            <Sidebar />
            <div className='flex flex-col items-start justify-start w-full p-8 h-full gap-8'>
                <Header />
                <Home />
            </div>
        </section>
    )
}

export default Dashboard