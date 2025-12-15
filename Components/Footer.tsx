import React from 'react'
import Image from 'next/image'
import { footerLinks } from '@/constants'
import Link from 'next/link'

const Footer = () => {
  return (
    
    <footer className='flex flex-col text-black bg-white border-t border-gray-100'>
     <div className='flex justify-between gap-5 flex-wrap max-md:flex-col px-6 sm:px-16 py-10'>
<div>
 <Image src="/logo.svg" alt='footer-logo' width={118} height={18} className='object-contain'/>
     <p className='text-gray-700'> Car Hub , rights reserved. Mira Z</p>
</div>
    
   
        <div className="footer__links">
     {footerLinks.map((item) => (
    <div key={item.title} className="footer__link">
   <h3 className="font-bold">{item.title}</h3>

  
  {item.links.map((link) => (
  <Link
 key={link.title}
        href={link.url}
    className="text-gray-500 hover:text-black"
   >
 {link.title}
   </Link>
     ))}
      </div>

      ))}
        </div>

      </div>

      <div className='flex justify-between items-center flex-wrap mt-10 px-6 py-10 border-t border-gray-200 sm:px-16'>

<div className='footer__copyrights-link'>

<p> Cpoy right. Mira Zoubi</p>
<Link href={"/"} className='text-gray-500'>
Privacy and Policy
</Link>

<Link href={"/"} className='text-gray-500'>
Terms of use
</Link>

</div>
      </div>
    </footer>
  )
}

export default Footer