import React from 'react'
import { CARD_DATA } from '@/utils/helper'
import Image from 'next/image'
import Icons from './common/Icons'
const Benefit = () => {

    return (
        <div className='px-4'>
            <div className=' absolute left-10  mt-5'><Icons icon={'elipstwo'}/></div>
            <div className='max-w-286 mx-auto sm:mt-30 mt-20  lg:mt-40 flex text-center flex-col items-center justify-center '>
                <h2 className='sm:text-45 text-25 font-black max-w-202 '>Benefit from the Power of Choice. Built for Startups, SMEs & Enterprise</h2>
                <div className='flex flex-row min-[1200px]:justify-between gap-6 w-full max-w-286 flex-wrap items-center justify-center mt-10 sm:mt-15'>
                    {CARD_DATA.map((item, index) => {
                        return (
                            <div key={index} className=' cursor-pointer sm:max-w-[364.1px] max-w-[285.1px] min-h-[389.1px] group hover:bg-soft-sea-green duration-500 items-center flex flex-col w-full border border-charcoal-green/20 rounded-lg px-4 sm:px-6.75 pt-8.5 pb-7 sm:pb-7.75'>
                                <Image src={item.image} width={183} height={192} alt='images' className='-mt-4 sm:w-full sm:min-h-[192.1px] w-[101%] ' />
                                <p className='sm:-mt-21.25 -mt-13 text-lg sm:text-25 font-semibold text-black group-hover:text-white duration-500 leading-138'>{item.heading}</p>
                                <p className='mt-2.5 text-sm sm:text-base text-black/70 font-light group-hover:text-white duration-500 leading-175'>{item.paragraph}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
            
            <div className=' absolute right-9 -mt-20 z-10'>
                <Icons icon={'elipsthree'}/>
            </div>
        </div>
    )
}

export default Benefit
