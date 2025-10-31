
import React from 'react'
import Button from '../Button/Button'
import FreshFruits from '../../assets/fresh-fruits.png'

const Discount = () => {
    return (
        <section className='bg-zinc-100 bg-right bg-contain bg-no-repeat' style={{ backgroundImage: `url(${FreshFruits})` }}>
            <div className='md:bg-transparent  bg-zinc-100 flex-col md:flex-row py-10 max-w-[1400px] mx-auto md:px-10 px-2'>
                <span className='md:text-9xl text-5xl text-orange-500 font-bold transform md:-rotate-90 h-fit md:self-center'>20%</span>
                <div className='max-w-[700px]'>
                    <h3 className='md:text-7xl text-4xl text-zinc-800 font-bold'>
                        First Order Discount!
                    </h3>
                    <p className='text-zinc-600 md:my-6'>
                        Enjoy an exclusive first order discount on our grocerry websites Shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed.
                    </p>
                    <Button content='Get a discount' />
                </div>
            </div>
        </section>
    )
}

export default Discount
