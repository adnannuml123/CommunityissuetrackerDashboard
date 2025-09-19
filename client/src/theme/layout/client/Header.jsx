import React from 'react'
import { Link } from 'react-router-dom'
import SecondaryButton from '../../components/client/SecondaryButton'

const Header = () => {
    return (
        <header className="fixed top-0 left-0 z-10 flex items-center justify-between w-full py-5 px-5 md:px-25 lg:px-40 bg-primary-700 shadow-md">
            <Link to={ "/" } className='text-white text-3xl font-semibold'>CIT</Link>
            <a href="#download" className="bg-indigo-600 text-white font-medium py-2 px-4 rounded-full hover:bg-indigo-700 transition duration-300 shadow-lg">Download App</a>
        </header>
    )
}

export default Header