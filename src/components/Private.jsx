import Image from 'next/image'
import React from 'react'
import Icons from './common/Icons'

const Private = () => {
    return (
        <div>
            <div className=' absolute left-10'>
                <Icons icon={'elipsfour'}/>
            </div>
            <div className='max-w-[1177.1px] mx-auto mt-[145.1px] sm:mt-45 flex flex-col lg:flex-row justify-between items-center px-4 md:px-8 text-center lg:text-left'>
                <div>
                    <h2 className='text-25 sm:text-45 font-black max-w-99 mx-auto lg:mx-0 leading-131'>
                        Stay Private. Stay in Control.
                    </h2>
                    <p className='mt-5 text-black/70 font-light text-sm sm:text-base max-w-[428.1px] mx-auto lg:mx-0 leading-175 '>Chin-wag empowers you with the ability to request information from the resource marketplace without revealing your Identity. </p>
                    <p className='mt-3 text-black/70 font-light text-sm sm:text-base max-w-[428.1px] mx-auto lg:mx-0 leading-175 '>Review applications and schedule introductions with total discretion.</p>
                </div>
                <div className='mt-16 sm:mt-0'>
                    <Image src={'/assets/images/png/private.png'} width={545.32} height={477} alt='private' className='w-full h-auto max-w-[300.1px] sm:max-w-[400.1px] lg:max-w-none lg:w-[545.32px] lg:h-[477.1px] mx-auto' />
                    {/* <div className=' absolute -mt-170 -ml-79'> <Icons icon={'elipseone'}/></div> */}
                </div>
            </div>
            <div className='max-w-285 mx-auto mt-[131.1px] sm:mt-[145.1px] flex flex-col lg:flex-row justify-between items-center px-4 md:px-8 text-center lg:text-left'>
                 <div className='hidden lg:flex'>
                    <Image src={'/assets/images/png/group.png'} width={489.01812744140625} height={527.0704956054688} alt='private' className='w-full h-auto max-w-[280.1px] sm:max-w-[360.1px] lg:max-w-none lg:w-[489.018px] lg:h-[527.07px] mx-auto' />
                    {/* <div className=' absolute -mt-170 -ml-79'> <Icons icon={'elipseone'}/></div> */}
                </div>
                <div className=' absolute right-7.5'><Icons icon={'elipsfive'}/></div>
                <div>
                    <h2 className='text-25 sm:text-45 font-black max-w-99 mx-auto lg:mx-0 leading-131'>
                        Commitment to Transparency
                    </h2>
                    <p className='mt-5 text-black/70 font-light text-sm sm:text-base max-w-[404.1px] mx-auto lg:mx-0 leading-175 '>Marketing platforms, and agencies, can inadvertently inflate your partnership costs by charging hidden fees.  </p>
                    <p className='mt-3 text-black/70 font-light text-sm sm:text-base max-w-[243.1px] mx-auto lg:mx-0 leading-175 '>We’ve put a stop to that problem.</p>
                    <p className='mt-3 text-black/70 font-light text-sm sm:text-base max-w-[426.1px] mx-auto lg:mx-0 leading-175 '>With charge-free & efficient matchmaking, we ensure partnership costs are never more than they would have otherwise been, even if created directly or through referral.</p>
                </div>

                 <div className='flex lg:hidden mt-10'>
                    <Image src={'/assets/images/png/group.png'} width={489.01812744140625} height={527.0704956054688} alt='private' className='w-full h-auto max-w-[280.1px] sm:max-w-[360.1px] lg:max-w-none lg:w-[489.018px] lg:h-[527.07px] mx-auto' />
                    {/* <div className=' absolute -mt-170 -ml-79'> <Icons icon={'elipseone'}/></div> */}
                </div>
            </div>
        </div>
    )
}

export default Private