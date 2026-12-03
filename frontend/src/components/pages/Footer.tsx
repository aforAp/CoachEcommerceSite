import { Music2 } from "lucide-react"
import { FaFacebook,FaYoutube, FaTiktok ,FaInstagram  } from "react-icons/fa";

const footerSections = [
  {
    title: "Customer Care",
    links: [
      "Feedback",
      "Contact Us",
      "Track Order",
      "Shipping Details & Fees",
      "Returns",
      "Pricing Policy",
      "Unsubscribe",
      "FAQ",
      "Site Map",
    ],
  },
  {
    title: "Services",
    links: [
      "Circular Services",
      "Lifetime Leather Care",
      "Product Care",
      "Repairs",
      "Coach Create Customization",
      "Coach (Re)Loved Exchange",
      "More Ways to Shop",
      "Gift Services",
    ],
  },
  {
    title: "Sustainability",
    links: [
      "Coachtopia",
      "Crafted to Last",
      "Coach (Re)Loved",
      "Sustainable Materials",
      "Tapestry Corporate Responsibility",
    ],
  },
  {
    title: "Coachtopia",
    links: [
      "About Us",
      "Made Circular",
      "Our Materials",
      "Our Services",
      "Our Impacts",
      "Connect Your Product",
      "Our Community",
    ],
  },
  {
    title: "About Us",
    links: [
      "Coach Story",
      "Coach Foundation",
      "Careers",
      "Tapestry",
      "Investor Relations",
    ],
  },
]

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/coach/", Icon: FaInstagram },
  { label: "YouTube", href: "https://www.youtube.com/@coach", Icon: FaYoutube },
  { label: "TikTok", href: "https://www.tiktok.com/@coach", Icon: FaTiktok },
  { label: "Facebook", href: "https://www.facebook.com/coach/", Icon: FaFacebook },
]

const Footer = () => (
  <footer className="w-full border-t border-neutral-300 bg-neutral-50 px-6 py-6 text-neutral-950 md:px-8">
    <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-[repeat(5,minmax(0,1fr))_minmax(20rem,2.5fr)]">
      {footerSections.map((section) => (
        <nav key={section.title} aria-label={section.title}>
          <h2 className="mb-4 font-helvetica-33 text-xs uppercase leading-tight tracking-wide">
            {section.title}
          </h2>
          <ul className="space-y-2 font-serif text-[12px] leading-relaxed">
            {section.links.map((link) => (
              <li key={link}>{link}</li>
            ))}
          </ul>
        </nav>
      ))}

      <section className="col-span-2 md:col-span-3 lg:col-span-1">
        <h2 className="mb-5 font-helvetica-83 text-xs">
          Keep up with Coach.
        </h2>
        <div className="flex min-h-14 border border-black bg-white">
          <label className="sr-only" htmlFor="footer-email">
            Email address
          </label>
          <input
            id="footer-email"
            type="email"
            placeholder="Enter Email"
            className="min-w-0 flex-1 px-5 text-base outline-none placeholder:text-neutral-400"
          />
          <button
            type="button"
            className="bg-black px-6 font-helvetica-73 uppercase text-sm text-white transition-colors hover:bg-neutral-800"
          >
            Sign Up
          </button>
        </div>
        <p className="mt-6 font-serif text-[10px] leading-relaxed md:text-[12px] text-black/80">
          Sign up for emails to learn about new arrivals, collabs, store
          openings, and more things happening in our world.
        </p>
        <nav className="mt-8 flex items-center gap-7" aria-label="Social media">
          {socialLinks.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="transition-opacity hover:opacity-60"
            >
              <Icon aria-hidden="true" className="size-6" />
            </a>
          ))}
        </nav>
      </section>
    </div>
  </footer>
)

export default Footer
