"use client";
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import CustomButton from './CustomButton'


const Navbar = () => {
  return (
    <header>
      <nav className=' max-w-[1440px] mx-auto z-10 flex justify-between items-center sm:px-16 px-6 py-4'>
        <Link href={"/"} className='flex justify-center items-center'>

        <Image src="/logo.svg" alt="Car Hub-logo" className='object-contain' width={118} height={18}/>

        </Link>

        <CustomButton 
          title='Sign in'
          containerStyle='text-primary-blue rounded-full bg-white min-w-[130px]'
           btnType={"button"}
          handleClick={()=>{}}

        />
      </nav>

    </header>
  )
}

export default Navbar
