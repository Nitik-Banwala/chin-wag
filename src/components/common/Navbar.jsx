'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import Icons from './Icons'
import Button from '@/components/common/Button'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10)
        }

        handleScroll() // set initial state in case page loads pre-scrolled
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div
            className={`fixed w-full px-4 z-50 transition-all duration-500 ${
                scrolled
                    ? 'bg-white/70 backdrop-blur-md shadow-sm'
                    : 'bg-transparent'
            }`}
        >
            <div className='max-w-285 justify-between items-center py-4.25 mx-auto w-full flex flex-row'>
                <Link href={"/"}>
                    <div className='scale-50 sm:scale-75 md:scale-90 lg:scale-100 origin-left'>
                        <Icons icon={'logo'} />
                    </div>
                </Link>
                <div className='lg:max-w-[427.1px] sm:gap-2.5 gap-1.5 lg:w-full lg:justify-between items-center flex flex-row'>
                    <Button
                        variant='navPrimary'
                        className="px-3 py-1.75 text-8 sm:px-4 sm:py-3 sm:text-xs md:px-5.5 md:py-4 md:text-base lg:px-7 lg:py-5 lg:text-base"
                    >
                        Require Resources?
                    </Button>
                    <Button
                        variant='navSecondary'
                        className="px-3 py-1.75 text-8 sm:px-4 sm:py-3 sm:text-sm md:px-5 md:py-4 md:text-base lg:px-6.5 lg:py-5 lg:text-base"
                    >
                        Require Resources?
                    </Button>
                </div>
            </div>
        </div>
    )
}

export default Navbar