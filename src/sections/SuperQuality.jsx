import { shoe8 } from "../assets/images";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Sparkles,
  Truck,
  ArrowRight,
} from "lucide-react";

const SuperQuality = () => {
  return (
    <section
      id="about-us"
      className="max-container relative overflow-hidden rounded-[48px] bg-gradient-to-br from-white to-slate-100 px-8 py-20 lg:px-16"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute left-0 top-0 h-[300px] w-[300px] rounded-full bg-coral-red/10 blur-3xl"></div>

      <div className="relative z-10 flex flex-col-reverse items-center gap-20 lg:flex-row">
        
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-1 flex-col"
        >
          {/* BADGE */}
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-coral-red/10 px-5 py-2">
            <Sparkles size={18} className="text-coral-red" />

            <span className="font-montserrat text-sm font-semibold uppercase tracking-[2px] text-coral-red">
              Premium Quality
            </span>
          </div>

          {/* TITLE */}
          <h2 className="font-palanquin text-5xl font-bold leading-tight text-slate-900 sm:text-6xl">
            We Provide
            <br />

            <span className="text-coral-red">
              Super Quality
            </span>

            <br />

            Shoes
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-2xl font-montserrat text-lg leading-8 text-slate-gray">
            Crafted with precision and premium materials,
            our footwear combines modern style, comfort,
            and durability to elevate your everyday lifestyle.
          </p>

          <p className="mt-5 max-w-2xl font-montserrat text-lg leading-8 text-slate-gray">
            Every detail is designed to ensure unmatched
            performance, confidence, and long-lasting comfort.
          </p>

          {/* FEATURES */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-coral-red text-white">
                <ShieldCheck size={22} />
              </div>

              <h4 className="font-palanquin text-2xl font-bold text-slate-900">
                Premium Craft
              </h4>

              <p className="mt-2 font-montserrat text-sm leading-6 text-slate-gray">
                Built with durable materials and expert precision.
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-coral-red text-white">
                <Truck size={22} />
              </div>

              <h4 className="font-palanquin text-2xl font-bold text-slate-900">
                Fast Delivery
              </h4>

              <p className="mt-2 font-montserrat text-sm leading-6 text-slate-gray">
                Reliable worldwide shipping with secure packaging.
              </p>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="mt-12 flex flex-wrap gap-5">
            
            <button className="group flex items-center gap-3 rounded-full bg-coral-red px-8 py-4 font-montserrat text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-slate-900">
              View Details

              <ArrowRight
                size={18}
                className="transition duration-300 group-hover:translate-x-1"
              />
            </button>

            <button className="rounded-full border border-slate-300 px-8 py-4 font-montserrat text-lg font-semibold text-slate-900 transition-all duration-300 hover:border-slate-900 hover:bg-slate-900 hover:text-white">
              Learn More
            </button>
          </div>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative flex flex-1 items-center justify-center"
        >
          {/* GLOW */}
          <div className="absolute h-[400px] w-[400px] rounded-full bg-coral-red/10 blur-3xl"></div>

          {/* CARD */}
          <div className="relative overflow-hidden rounded-[40px] border border-white bg-white/70 p-8 shadow-2xl backdrop-blur-xl">
            <img
              src={shoe8}
              alt="Premium Shoe"
              width={570}
              height={522}
              className="relative z-10 object-contain transition duration-500 hover:scale-105"
            />
          </div>

          {/* FLOATING STATS */}
          <div className="absolute left-0 top-10 rounded-3xl bg-white p-5 shadow-xl">
            <h4 className="font-palanquin text-3xl font-bold text-coral-red">
              1M+
            </h4>

            <p className="font-montserrat text-sm text-slate-gray">
              Happy Customers
            </p>
          </div>

          <div className="absolute bottom-5 right-0 rounded-3xl bg-slate-900 p-5 text-white shadow-xl">
            <h4 className="font-palanquin text-3xl font-bold">
              4.9★
            </h4>

            <p className="font-montserrat text-sm text-white/70">
              Customer Rating
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SuperQuality;