import React from 'react'

const Button = ({ text, handler }) => {
    return (
        <button 
            className='text-white bg-primary-500 px-5 py-1.5 rounded-full font-medium'
            onClick={ handler }
        >
            { text }
        </button>
    )
}

export default Button