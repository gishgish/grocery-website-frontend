
import React from 'react'

const Heading = (props) => {
    return (
        <div className='w-fit mx-auto text-center'>
            <h2 className=' text-zinc-800 md:text-5xl font-bold text-[2.5rem] '> <span className='text-orange-500'>{props.highlight}</span> {props.heading}</h2>
            <div className='w-34 h-1 bg-orange-300 md:mt-6 ml-auto mt-3'></div>
        </div>
    )
}

export default Heading
