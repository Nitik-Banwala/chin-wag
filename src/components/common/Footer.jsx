import React from 'react'
import Icons from './Icons'
import Button from '@/components/common/Button'
import Link from 'next/link'

const Footer = () => {
    return (
        <div>
            <div className="max-w-360 pt-6 sm:pt-8 lg:pt-10.5 pb-5 mx-auto flex flex-col items-center justify-center bg-[url('/assets/images/png/footer.png')] bg-cover bg-center bg-no-repeat w-full min-h-110 px-4">
               <Link href={"#"}>
                <Icons icon={'footerlogo'} />
               </Link>
                <div className='mt-6 sm:mt-7 lg:mt-8.5'>
                    <Button variant='footer'className=" px-4.25 py-2 sm:px-7.5 sm:py-5 text-8 sm:text-base">Book a Demo</Button>
                </div>
                <div className='w-full border-t text-center border-fot-bg/30 mt-6 sm:mt-7 lg:mt-8.5'>
                    <p className='mt-5 text-sm sm:text-base text-white/60 leading-187 px-2'>
                        © CHIN WAG INTERNATIONAL LIMITED t/a Chin-wag.com {new Date().getFullYear()}, All Rights Reserved.
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Footer