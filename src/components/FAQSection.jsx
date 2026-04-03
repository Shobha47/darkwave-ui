'use client';
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "What services do you offer?",
    a: "I design and develop modern, high-performance digital experiences including websites, branding, and UI/UX systems."
  },
  {
    q: "How long does a project take?",
    a: "Most projects take between 2–6 weeks depending on scope, complexity, and feedback cycles."
  },
  {
    q: "Do you work internationally?",
    a: "Yes, I collaborate with clients globally and manage communication through async workflows."
  },
  {
    q: "What is your pricing model?",
    a: "Pricing is project-based, tailored to your specific needs and goals. Reach out for a custom quote."
  }
];

export default function FAQSection() {
  const [active, setActive] = useState(null);

  return (
    <section className="w-full bg-neutral-950 text-white py-20 px-6">
      
      {/* HEADER */}
      <div className='bg-neutral-950 py-6 md:py-16'>
          <p className='text-gray-600 font-bold tracking-wid3 text-start text-md md:text-2xl'>FAQ</p>
          <h1 className='text-gray-300 font-extrabold tracking-widest text-start text-2xl md:text-6xl'>Most asked questions</h1>
        </div>

      {/* FAQ LIST */}
      <div className="max-w-full flex flex-col divide-y divide-white/10">
        {faqs.map((item, index) => {
          const isOpen = active === index;

          return (
            <div key={index} className="py-6">
              
              {/* QUESTION */}
              <button
                onClick={() => setActive(isOpen ? null : index)}
                className="w-full flex justify-between items-center text-left group"
              >
                <div className="flex gap-6 py-4 w-full group items-start transition-all duration-500 ease-out group-hover:translate-x-3">

                  {/* NUMBER */}
                  <span className="text-lg md:text-2xl font-medium text-white/40">
                    {(index + 1).toString().padStart(2, '0')}
                  </span>

                  {/* QUESTION */}
                  <span className="text-lg md:text-4xl font-medium">
                    {item.q}
                  </span>

                </div>

                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl"
                >
                  +
                </motion.span>
              </button>

              {/* ANSWER */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-400 mt-4 max-w-2xl leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          );
        })}
      </div>

    </section>
  );
}