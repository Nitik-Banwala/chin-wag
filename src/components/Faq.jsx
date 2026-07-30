"use client";
import React, { useState } from 'react'
import { FAQ_DATA } from '@/utils/helper'


const Faq = () => {

  const [active, setActive] = useState(2);
  return (
    <section className='px-4 pb-[66.1px] sm:pb-[142.1px] bg-img pt-[75.1px] sm:pt-[105.4px] '>
      <div className='max-w-198.25 w-full mx-auto flex flex-col items-center justify-center'>
        <h2 className='font-black text-25 sm:text-45 leading-131 text-charcoal-green mb-[47.5px]'>FAQ’S</h2>

        <div className="flex flex-col gap-2.25">
          {FAQ_DATA.map((item) => (
            <div key={item.id}>
              <div className="bg-white border border-light-gray rounded-sm">
                <button
                  onClick={() => setActive(active === item.id ? null : item.id)}
                  className="w-full flex items-center justify-between py-4 pr-4 pl-5 text-left cursor-pointer"
                >
                  <h3 className="font-normal text-16 leading-131 text-dark-charcoal">
                    {item.question}
                  </h3>

                  <span className="font-bold text-16 leading-146 text-blue-gray">
                    {active === item.id ? "−" : "+"}
                  </span>
                </button>
              </div>

              {/* Accordion */}
              <div
                className={`grid transition-all duration-500 ease-in-out ${active === item.id
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
                  }`}
              >
                <div className={`overflow-hidden pl-5 transition-all duration-500 ${active === item.id ? "pb-2.5" : "pb-0"}`}>
                  <p className='text-black/80 font-light leading-153'>
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Faq