
import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
import { FaShield } from 'react-icons/fa6';
import Basket from '../../assets/basket-full-vegetables.png'

const Values = () => {
    const leftValues = value.slice(0, 2).map(items => {
        return (
            <div className='flex md:flex-row-reverse items-center gap-7' key={items.id}>
                <div className=' flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 md:w-25 md:h-15 w-25 h-12 rounded-full'>
                    <span>{items.icon}</span>
                </div>

                <div className='md:text-right'>
                    <h3 className='text-zinc-800 text-3xl font-bold'>{items.title}</h3>
                    <p className='text-zinc-600 mt-2'>{items.para}</p>
                </div>
            </div>
        )
    })

    const rightValues = value.slice(2).map(items => {
        return (
            <div className='flex items-center gap-7' key={items.id}>
                <div className=' flex justify-center items-center text-3xl text-white bg-gradient-to-b from-orange-400 to-orange-500 md:w-25 md:h-15 w-25 h-12 rounded-full'>
                    <span>{items.icon}</span>
                </div>

                <div>
                    <h3 className='text-zinc-800 md:text-3xl text-2xl font-bold'>{items.title}</h3>
                    <p className='text-zinc-600 mt-2'>{items.para}</p>
                </div>
            </div>
        )
    })
    return (


        <section>
            <div className='max-w-[1400px] mx-auto px-10 py-20'>
                <Heading highlight="Our" heading="Values" />
                <div className='flex md:flex-row flex-col md:gap-5 gap-15 mt-15'>
                    {/* left values       */}
                    <div className='md:min-h-100 flex gap-15 flex-col  justify-between'>
                        {leftValues}
                    </div>

                    {/* center image */}
                    <div className='md:flex w-1/2 hidden'>
                        <img src={Basket} alt="" />
                    </div>

                    {/* right div */}
                    <div className='md:min-h-100 flex gap-15 flex-col justify-between'>
                        {rightValues}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Values


const value = [

    {
        id: 1,
        title: 'Trust',
        para: 'It is a long estaiblished fact that a reader will be distracted by te readable.',
        icon: <FaHeart />

    },

    {
        id: 2,
        title: 'Always Fresh',
        para: 'It is a long estaiblished fact that a reader will be distracted by te readable.',
        icon: <FaLeaf />

    },

    {
        id: 3,
        title: 'Food Safety',
        para: 'It is a long estaiblished fact that a reader will be distracted by te readable.',
        icon: <FaShieldAlt />

    },
    {
        id: 4,
        title: '100% Organic',
        para: 'It is a long estaiblished fact that a reader will be distracted by te readable.',
        icon: <FaSeedling />

    },




]