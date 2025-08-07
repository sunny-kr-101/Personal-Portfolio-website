import React from 'react'

function Footer() {
  return (
    <section className='flex
     flex-wrap item-center justify-between gap-5 text-sm text-neutral-400 c-space'>
        <div className=' mb-4  bg-gradient-to-r from transparent via-neutral-700 to transparent h-[1px] w-full '/>
        <div className='flex pb gap-2'>
            <p>terms $ conditions</p>
            <p>|</p>
            <p>privacy policy</p>
        </div>
        <div className='flex gap-3 '>
            <p className='text-amber-200 text-l'>Made with ❤️ by Sunny</p>
        </div>
        <div className=''><p> @ 2025 Sunny .All Right Reserved</p></div>
     </section>
  )
}

export default Footer
