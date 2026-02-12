import { motion } from "framer-motion";
import { ScrollSection } from "./ScrollSection";
import { contact } from "../data/portfolio";

const icons = {
  email: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  phone: (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  linkedin: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

export function Contact(): React.ReactElement {
  const links = [
    { key: "email" as const, href: `mailto:${contact.email}`, label: contact.email, icon: icons.email },
    { key: "phone" as const, href: `tel:${contact.phone.replace(/\s/g, "")}`, label: contact.phone, icon: icons.phone },
    { key: "linkedin" as const, href: contact.linkedin, label: "LinkedIn", icon: icons.linkedin },
  ];

  return (
    <ScrollSection id="contact" className="px-6 py-20 sm:px-10 md:px-16">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="mb-8 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Contact
        </h2>
        <motion.div
          className="flex flex-wrap justify-center gap-6 sm:gap-10"
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2, once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
          layout
        >
          {links.map(({ key, href, label, icon }) => (
            <motion.a
              key={key}
              href={href}
              target={key === "linkedin" ? "_blank" : undefined}
              rel={key === "linkedin" ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 rounded-full border border-zinc-700 bg-zinc-900/80 px-5 py-3 text-zinc-300 hover:border-zinc-500 hover:text-white"
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              <span className="text-zinc-400">{icon}</span>
              <span className="text-sm font-medium">{label}</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </ScrollSection>
  );
}

export default Contact;
