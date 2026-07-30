import React from 'react'
import Button from '@/components/common/Button'
import Icons from './common/Icons'

const Share = () => {
    return (
        <div className='bg-lignt/30 px-4'>
            <div className=' absolute left-7.5 mt-17'>
                <Icons icon={'elipsseven'}/>
            </div>
            <div className='sm:py-[136.1px] pt-[37.1px] pb-11 items-center text-center justify-center flex flex-col max-w-[895.1px] w-full mx-auto '>
                <h2 className='max-w-[692.1px] text-25 sm:text-45 text-center font-black leading-120'>Share or Connect. <br />
                    Create Conversations that Count
                </h2>
                <div className='flex sm:flex-row flex-col w-full gap-4 mt-9.5 justify-between items-center'>
                    <div className='max-w-[427.1px] justify-between flex flex-col w-full min-h-[208.1px] rounded-[5px] bg-gray px-7.75 pb-7.75 pt-10.5'>
                        <p className='text-lg font-light text-white leading-134'>Want to receive applications for your requirement in 48hrs?</p>
                        <Button variant='shareGray' className=" sm:flex hidden py-3.5 sm:py-4.25 sm:text:base text-xs">Pseudonymously Publish</Button>
                    </div>
                    <div className='max-w-[427.1px] justify-between flex flex-col w-full min-h-[208.1px] rounded-[5px] bg-soft-sea-green px-7.75 pb-7.75 pt-10.5'>
                        <p className='text-lg font-light text-white leading-134 '>Do you have available resources and trusted expertise?</p>
                        <Button variant='shareDark' className=" py-3.5 sm:py-4.25 sm:text:base text-xs">Apply for Verification</Button>
                    </div>
                </div>
            </div>
            <div className=' hidden sm:flex absolute right-17.5 -mt-30 '>
                <Icons icon={'elipseight'}/>
            </div>
        </div>
    )
}

export default Share
