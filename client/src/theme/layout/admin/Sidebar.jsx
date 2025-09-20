import React from 'react'
import { MdDashboard, MdOutlineDashboard } from 'react-icons/md'
import { Link, useLocation } from 'react-router-dom'
import { Dashboard, Logout, Reports, Settings, Users } from '../../../assets/CustomIcons'

const ListItem = ({ icon, redirect }) => {
    
    const { pathname } = useLocation()
    
    return (
        <li>
            <Link 
                to={ redirect }
                className={ `flex items-center justify-between gap-3 md:gap-10 px-3 md:px-6 py-2 md:py-4 ${ pathname == redirect ? 'bg-secondary-400' : 'bg-transparent' } rounded-full md:translate-x-[20px] duration-300` }
            >
                <span className='w-5 h-5 flex items-center justify-center fill-secondary-200'>{ icon }</span>
                <span className={ `flex h-2.5 w-2.5 rounded-full ${ pathname === redirect ? 'bg-secondary-200' : 'bg-transparent' } duration-300` }></span>
            </Link>
        </li>
    )
}

const Sidebar = () => {
    return (
        <aside className='fixed bottom-0 left-0 md:static z-10 flex flex-col items-center justify-between w-full md:w-auto h-auto md:h-[100dvh] bg-primary-500 py-2 md:py-10'>
            <div className='flex flex-col w-full items-center justify-center gap-10'>
                <Link to={ "/auth/dashboard" } className='hidden md:block text-4xl text-white font-semibold'>CIS</Link>
                <nav className='text-white w-full'>
                    <ul className='flex flex-row md:flex-col items-center justify-between px-3 sm:px-6 md:px-0 gap-1.5'>
                        <ListItem icon={ <Dashboard /> } redirect={ "/auth/dashboard" } />
                        <ListItem icon={ <Reports /> } redirect={ "/auth/dashboard/reports" } />
                        <ListItem icon={ <Users /> } redirect={ "/auth/dashboard/users" } />
                        <ListItem icon={ <Settings /> } redirect={ "/auth/dashboard/settings" } />
                    </ul>
                </nav>
            </div>
            <div className='hidden md:flex flex-col items-center justify-center gap-5'>
                <div className='h-[60px] w-[60px] bg-white rounded-xl overflow-hidden border-4 border-white'>
                    <img src={ "https://img.freepik.com/free-photo/portrait-white-man-isolated_53876-40306.jpg" } alt="user-profile-picture" className='h-full w-full object-cover'  />                    
                </div>
                <span className='w-6 h-6 flex items-center justify-center fill-secondary-300/30'><Logout /></span>
            </div>
        </aside>
    )
}

export default Sidebar