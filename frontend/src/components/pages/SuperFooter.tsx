import { CircleLetterC } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const data = [
    [
    {
        name :'TERMS OF USE',
        href: 'support/terms-of-use'
    },
    {
        name: 'PRIVACY POLICY',
        href: 'support/privacy-policy'
    },
    {
        name: 'DATA PRIVACY FRAMEWORK',
        href: 'support/data-privacy'
    },
    {
        name: 'CA TRANSPARENCY & UK MODERN SLAVERY ACT',
        href: 'support/ukmodern'

    }
    ],
    [
        {
            name: 'DO NOT SELL OR SHARE MY PERSONAL INFO',
            href: '/do-not-sell-support'
        },
        {
            name: 'BRAND PROTECTION',
            href: '/brand-protection'
        },
        {
            name: 'ACCESSIBILITY',
            href: "/accessibility"
        },
        {
            name: 'CUSTOMER CARE',
            href: '/customer-care'
        },
        {
            name: 'FEEDBACK',
            href: '/feedback'
        },
        {
            name: 'SITE MAP',
            href: '/site-map'
        },
        {
            name: 'MANAGE COOKIES',
            href: '/manage-cookies'
        }
    ]
]


const SuperFooter = () => {
    const now = new Date();
  return (
    <div>
    <div className='flex flex-row md:flex-col border-t-1 border-neutral-300 tracking-widest bg-neutral-50 px-6 py-4 text-neutral-950'>
      {data.map((data) => (
        <div className='flex flex-col md:flex-row justify-center gap-3 md:gap-8 font-helvetica-43 text-[10px]'>
        {data.map((data1, index) => (
           <Link key={index} to={data1.href} className='mt-3'>{data1.name}</Link> 
        ))}
        </div>
))}
    </div>
    <div>

<span className='flex justify-center font-helvetica-43 text-[10px] uppercase mt-4'><CircleLetterC className='size-[9px] mt-[2px] mr-1'/>{now.getFullYear()}{" "}coach . All rights reserved.</span>
</div>
  </div>
  )
}

export default SuperFooter;
