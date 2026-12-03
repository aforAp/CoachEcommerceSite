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
      <div className="w-full border-t border-neutral-300 bg-neutral-50 px-6 py-4 text-neutral-950">
        <div className="flex flex-col justify-center gap-3 tracking-widest md:flex-row md:flex-wrap md:gap-x-8">
          {data.map((group, groupIndex) => (
            <nav
              key={groupIndex}
              aria-label={groupIndex === 0 ? "Policies" : "More information"}
              className="flex flex-wrap justify-center gap-x-4 gap-y-2 font-helvetica-43 text-[10px]"
            >
              {group.map((item) => (
                <Link key={item.href} to={item.href}>
                  {item.name}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <span className="mt-4 flex justify-center font-helvetica-43 text-[10px] uppercase">
          <CircleLetterC className="mr-1 mt-[2px] size-[9px]" />
          {now.getFullYear()} coach. All rights reserved.
        </span>
      </div>
  )
}

export default SuperFooter;
