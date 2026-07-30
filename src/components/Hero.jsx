import Image from 'next/image'
import React from 'react'
import Button from '@/components/common/Button'
import Icons from './common/Icons'

const Hero = () => {
    return (
        <div>
            <div className='max-w-360 w-full mx-auto flex min-[930px]:flex-row flex-col min-[930px]:items-center'>
                <div className='sm:flex hidden'>
                    <Image src={'/assets/images/png/supplers.png'} width={770} height={810} alt='supplyrs' />
                </div>
                <div className=' absolute right-4 top-30 lg:flex hidden'> <Icons icon={'downarros'}/></div>
                <div className='sm:hidden flex pt-25 bg-[linear-gradient(180deg,rgba(79,99,103,1)_56.15%,rgba(255,255,255,1)_0%)]'>
                    <Image src={'/assets/images/png/strgroup.png'} width={356} height={208} alt='small-group' className='w-full' />
                </div>
                <div className='xl:max-w-[633.1px] px-4 min-[930px]:mt-0 sm:mt-10 -mt-10 min-[930px]:max-w-[450.1px] mx-auto max-[410px]:max-w-[290.1px] w-full flex-col text-center sm:text-start items-center '>
                    <h1 className='min-[930px]:max-w-[419.1px] font-black w-full mx-auto text-30 sm:text-46 leading-133'>Introductions that save you money.</h1>
                    <p className='min-[930px]:max-w-[409.1px] mx-auto w-full text-base font-light leading-175 text-black/70'>Avoid inflated costs, keep your identity hidden while searching for Partners, and get rewarded for paying on-time.</p>
                    <div className='min-[930px]:max-w-[419.1px] mx-auto w-full mt-7.5'>
                        <Button variant='primary ' className="sm:px-4.5 px-3.5 sm:py-4.5 py-3 m:text-base text-xs">Publish your Requirement</Button>
                    </div>
                </div>
                <div className=' absolute right-6 mt-140 lg:flex hidden'><Icons icon={'elipsone'}/></div>
            </div>
        </div>
    )
}

export default Hero
