import React from 'react'

const Button = ({ text, handler }) => {
    return (
        <button 
            className='text-white bg-primary-500 px-5 py-1.5 rounded-full font-medium hover:drop-shadow-[0_0_3px_rgba(0,0,0,0.9)] duration-300'
            onClick={ handler }
        >
            { text }
        </button>
    )
}

export default Button