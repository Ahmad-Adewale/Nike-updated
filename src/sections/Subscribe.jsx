import { motion } from "framer-motion";
import { Mail, SendHorizonal, Sparkles } from "lucide-react";

const Subscribe = () => {
  return (
    <section
      id="contact-us"
      className="max-container relative overflow-hidden rounded-[48px] bg-gradient-to-br from-slate-900 via-black to-slate-800 px-8 py-20 text-white lg:px-16"
    >
      {/* BACKGROUND GLOWS */}
      <div className="absolute -left-10 top-0 h-[250px] w-[250px] rounded-full bg-coral-red/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-white/5 blur-3xl"></div>

      <div className="relative z-10 flex flex-col items-center justify-between gap-16 lg:flex-row">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          {/* LABEL */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-coral-red/20 bg-coral-red/10 px-5 py-2">
            <Sparkles size={18} className="text-coral-red" />

            <span className="font-montserrat text-sm font-semibold uppercase tracking-[2px] text-coral-red">
              Stay Updated
            </span>
          </div>

          {/* TITLE */}
          <h2 className="font-palanquin text-5xl font-bold leading-tight sm:text-6xl">
            Join Our
            <span className="text-coral-red"> Newsletter </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-xl font-montserrat text-lg leading-8 text-white/70">
            Get exclusive product drops, early access offers,
            sneaker trends, and premium updates delivered
            straight to your inbox.
          </p>

          {/* FEATURES */}
          <div className="mt-10 flex flex-wrap gap-4">
            <div className="rounded-full border border-white/10 bg-white/5 px-5 py-3 font-montserrat text-sm text-white/70 backdrop-blur-md">
              Exclusive Discounts
            </div>

            <div className="rounded-full border border-white/10 bg-white/5 px-5 py-3 font-montserrat text-sm text-white/70 backdrop-blur-md">
              Weekly Updates
            </div>

            <div className="rounded-full border border-white/10 bg-white/5 px-5 py-3 font-montserrat text-sm text-white/70 backdrop-blur-md">
              New Releases
            </div>
          </div>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="w-full max-w-2xl"
        >
          <div className="rounded-[36px] border border-white/10 bg-white/5 p-4 shadow-2xl backdrop-blur-xl">
            
            {/* FORM */}
            <form className="flex flex-col gap-5 sm:flex-row sm:items-center">
              
              {/* INPUT */}
              <div className="relative flex-1">
                <Mail
                  size={20}
                  className="absolute left-5 top-1/2 -translate-y-1/2 text-white/40"
                />

                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="h-[68px] w-full rounded-full border border-white/10 bg-white/5 pl-14 pr-5 font-montserrat text-white outline-none transition-all duration-300 placeholder:text-white/40 focus:border-coral-red focus:bg-white/10"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="group flex h-[68px] items-center justify-center gap-3 rounded-full bg-coral-red px-10 font-montserrat text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-coral-red"
              >
                Subscribe

                <SendHorizonal
                  size={18}
                  className="transition duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>

            {/* BOTTOM TEXT */}
            <p className="mt-5 text-center font-montserrat text-sm text-white/40">
              No spam. Unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Subscribe;