import Image from 'next/image'
import React from 'react'
import Icons from './common/Icons'

const Roadmap = () => {
    return (
        <div>
            <div className='sm:pt-[132.1px] pt-[65.1px] px-4 pb-[95.1px] sm:pb-[116.1px] text-center max-w-[1074.1px] w-full mx-auto '>
                <p className='text-gray font-normal text-xl leading-117'>The Best Business Partnerships</p>
                <h2 className='sm:text-45 text-25 font-black mt-0.5 leading-131'>Start with a Chin-Wag</h2>
                <div className='min-[960px]:flex hidden flex-row justify-between mt-23 text-center'>
                    <div className='flex flex-col relative z-20 items-center'>
                        <Image src={'/assets/images/png/roadmapone.png'} width={136.28} height={105.63} />
                        <p className='max-w-[133.1px] text-charcoal-green font-normal leading-138 mt-8.25'>Describe your Business</p>
                    </div>
                    <div className='flex flex-col mt-[129.1px] relative z-20 items-center'>
                        <Image src={'/assets/images/png/roadmaptwo.png'} width={136.28} height={105.63} />
                        <p className='max-w-[204.1px] text-charcoal-green font-normal leading-138 mt-8.25'>Pseudonymously Publish your Requirement </p>
                    </div>
                    <div className='flex flex-col relative z-20 items-center'>
                        <Image src={'/assets/images/png/roadmapthree.png'} width={136.28} height={105.63} />
                        <p className='max-w-[177.1px] text-charcoal-green font-normal text-lg sm:text-base leading-138 mt-8.25'>Schedule Introductions with Providers of Interest</p>
                    </div>
                    <div className='flex flex-col relative z-20 mt-[141.1px] items-center'>
                        <Image src={'/assets/images/png/roadmapfour.png'} width={136.28} height={105.63} />
                        <p className='max-w-[161.1px] text-charcoal-green font-normal text-lg sm:text-base leading-138 mt-8.25'>Negotiate Engagement Terms Directly </p>
                    </div>
                    <div className='flex flex-col relative z-20 items-center'>
                        <Image src={'/assets/images/png/roadmapfive.png'} width={136.28} height={105.63} />
                        <p className='max-w-[149.1px] text-charcoal-green font-normal text-lg sm:text-base leading-138 mt-8.25'>Benefit from Pay-on-Time Rewards.</p>
                    </div>
                    <div className=' absolute z-10 min-[1060px]:ml-27 min-[910.1px]:mr-0 min-[950.1px]:ml-22 ml-20 min-[1060px]:mt-19 min-[950.1px]:mt-15 mt-14'><Icons icon={'roadmap'} /></div>
                </div>
                <div className='flex min-[960px]:hidden max-w-[530.1px] w-full mx-auto gap-5 flex-wrap text-start flex-col justify-between mt-12 '>
                    <div className='flex flex-row gap-11.5 relative z-20 items-center'>
                        <Image src={'/assets/images/png/roadmapone.png'} width={76.86678314208984} height={83.98193359375} />
                        <p className=' text-charcoal-green font-normal leading-138 text-lg sm:text-base mt-8.25'>Describe your Business</p>
                    </div>

                    <div className='flex flex-row gap-11.5 relative z-20 items-center'>
                        <Image src={'/assets/images/png/roadmaptwo.png'} width={76.86678314208984} height={85.80310821533203} />
                        <p className=' text-charcoal-green font-normal leading-138 text-lg sm:text-base mt-8.25'>Pseudonymously Publish your Requirement </p>
                    </div>
                    <div className=' absolute z-10 ml-9 mt-4'>
                        <Icons icon={'straitline'} />
                    </div>
                    <div className='flex flex-row gap-11.5 relative z-20 items-center'>
                        <Image src={'/assets/images/png/roadmapthree.png'} width={76.86678314208984} height={82.46526336669922} />
                        <p className='] text-charcoal-green font-normal leading-138 text-lg sm:text-base mt-8.25'>Schedule Introductions with Providers of Interest</p>
                    </div>
                    <div className='flex flex-row gap-11.5 relative z-20  items-center'>
                        <Image src={'/assets/images/png/roadmapfour.png'} width={76.86678314208984} height={76.86678314208984} />
                        <p className=' text-charcoal-green font-normal leading-138 text-lg sm:text-base mt-8.25'>Negotiate Engagement Terms Directly </p>
                    </div>
                    <div className='flex flex-row gap-11.5 relative z-20 items-center'>
                        <Image src={'/assets/images/png/roadmapfive.png'} width={76.86678314208984} height={85.79138946533203} />
                        <p className=' text-charcoal-green font-normal leading-138 text-lg sm:text-base mt-8.25'>Benefit from Pay-on-Time Rewards.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Roadmap
