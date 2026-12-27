import { motion } from "motion/react";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Footer = () => {
  const columns = [
    {
      title: "QUICK LINKS",
      links: [
        { label: "Home", href: "/" },
        { label: "Browse Cars", href: "/cars" },
        { label: "List Your Car", href: "/" },
        { label: "About Us", href: "/" },
      ],
    },
    {
      title: "RESOURCES",
      links: [
        { label: "Help Center", href: "/" },
        { label: "Terms of Service", href: "/" },
        { label: "Privacy Policy", href: "/" },
        { label: "Insurance", href: "/" },
      ],
    },
    {
      title: "CONTACT",
      links: [
        { label: "1234 Luxury Drive" },
        { label: "San Francisco, CA 94107" },
        { label: "+1 234 567890" },
        { label: "info@example.com" },
      ],
    },
  ];

  const iconClass = "w-5 h-5";
  const iconMotion = {
    whileHover: { y: -4, scale: 1.15 },
    whileTap: { scale: 0.9 },
  };

  return (
    <motion.footer
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      className="px-6 md:px-16 lg:px-24 xl:px-32 pt-10 text-sm text-gray-500"
    >
      <div className="flex flex-col lg:flex-row justify-between gap-10">
        {/* Brand + description + socials */}
        <motion.div variants={fadeUp} className="max-w-xs">
          {/* Replace with your own logo */}
          <a href="/" className="flex items-center gap-2">
            <img src="/favicon.svg" alt="" className="h-8 md:h-9" />
            <span className="text-xl md:text-2xl font-semibold text-gray-800">
              CarRental
            </span>
          </a>
          <p className="mt-5 text-xs leading-relaxed">
            Premium car rental service with a wide selection of luxury and
            everyday vehicles for all your driving needs.
          </p>

          <div className="flex items-center gap-4 mt-6 text-gray-600">
            {/* Facebook */}
            <motion.a href="#" aria-label="Facebook" {...iconMotion}>
              <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </motion.a>
            {/* Instagram */}
            <motion.a href="#" aria-label="Instagram" {...iconMotion}>
              <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </motion.a>
            {/* Twitter */}
            <motion.a href="#" aria-label="Twitter" {...iconMotion}>
              <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
              </svg>
            </motion.a>
            {/* Mail */}
            <motion.a href="mailto:info@example.com" aria-label="Email" {...iconMotion}>
              <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-10 6L2 7" />
              </svg>
            </motion.a>
          </div>
        </motion.div>

        {/* Link columns */}
        <motion.div variants={container} className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10 sm:gap-16 lg:gap-10 xl:gap-24">
          {columns.map((col) => (
            <motion.div key={col.title} variants={fadeUp}>
              <h3 className="text-sm font-medium text-gray-800">{col.title}</h3>
              <ul className="mt-5 space-y-3 text-xs">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.href ? (
                      <a href={link.href} className="hover:text-gray-900 transition">
                        {link.label}
                      </a>
                    ) : (
                      <span>{link.label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom bar */}
      <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-between gap-3 py-6 mt-10 border-t border-gray-200 text-xs">
        <p>© {new Date().getFullYear()} CarRental. All rights reserved.</p>
        <div className="flex items-center gap-3">
          <a href="#" className="hover:text-gray-900 transition">Privacy</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-900 transition">Terms</a>
          <span>|</span>
          <a href="#" className="hover:text-gray-900 transition">Cookies</a>
        </div>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;