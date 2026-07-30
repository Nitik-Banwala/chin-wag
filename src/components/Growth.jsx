import Image from 'next/image'
import React from 'react'
import Button from '@/components/common/Button'
import Icons from './common/Icons'

const Growth = () => {
    return (
        <div className='bg-soft-sea-green/83 mt-[143.1px] py-26'>
            <div className=' absolute left-7.5 -mt-10'><Icons icon={'elipssix'}/></div>
            <div className='max-w-285 w-full mx-auto flex flex-col lg:flex-row items-center px-4 md:px-8 text-center lg:text-left'>
                <div>
                    <h2 className='sm:text-45 text-25 font-black text-white max-w-148 mx-auto lg:mx-0 leading-131'>Save on Cost.
                        Supercharge Your Growth</h2>
                    <p className='mt-3.5 text-white font-light text-sm sm:text-base max-w-142 mx-auto lg:mx-0 leading-175'>Secure the best rates and get rewarded for on-time payments with 5% discount against your next invoice. The equivalent to 1 free days work, for 20 days paid.</p>
                    <div className='mt-10.25'>
                        <Button variant='primary' className="px-7 py-5">Book a Demo</Button>
                    </div>
                </div>
                <div className='min-[1030px]:translate-x-10.5 max-w-[606.1px] w-full min-h-110'>
                    <Image src={'/assets/images/png/groth.png'} width={606} height={440} alt='growth' className='object-cover w-full h-auto lg:w-[606.1px] lg:h-[440.1px]' />
                </div>
            </div>
        </div>
    )
}

export default Growth