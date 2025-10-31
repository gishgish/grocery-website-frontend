
import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/Button'

const Cards = ({image,name,price}) => {
    return (
        <div className='bg-zinc-100 h-110 p-10 rounded-xl text-center mt-20 mx-auto '>
            {/* Card Icons */}
            <div className='flex justify-between items-center'>
                <span className='text-3xl text-zinc-300'>
                    <FaHeart />
                </span>
                <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white text-xl px-4 py-3 rounded-lg'>
                    <FaPlus />
                </button>
            </div>
            {/* card image */}
            <div className='w-full h-50'>
                <img src={image} className='w-full h-full object-contain mx-auto' />

                {/* card Content */}
                <div className='text-center'>
                    <h3 className='text-2xl font-semibold'>{name}</h3>
                    <p className='text-2xl font-bold '>${price.toFixed(2)}</p>
                    <Button content='Shop Now' />
                </div>
            </div>
        </div>
    )
}

export default Cards
