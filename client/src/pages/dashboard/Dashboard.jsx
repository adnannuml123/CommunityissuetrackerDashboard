import Sidebar from '../../theme/layout/admin/Sidebar'
import Header from '../../theme/layout/admin/Header'
import Home from './Home'
import { Route, Routes } from 'react-router-dom'
import Users from './Users'

const Dashboard = () => {
    return (
        <section className='h-[100vh] flex items-start justify-between bg-secondary-300'>
            <Sidebar />
            <div className='flex flex-col items-start justify-start w-full p-5 md:p-8 h-[92vh] md:h-full gap-5 md:gap-8 overflow-scroll'>
                <Header />
                <Routes>
                    <Route index element={ <Home /> } />
                    <Route path={ "/auth/dashboard/users" } element={ <Users /> } />
                </Routes>
            </div>
        </section>
    )
}

export default Dashboard