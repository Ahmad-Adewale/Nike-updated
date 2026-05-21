import { arrowRight } from "../assets/icons";
import { offer } from "../assets/images";

import { motion } from "framer-motion";
import { Sparkles, BadgePercent, ShieldCheck } from "lucide-react";

const SpecialOffer = () => {
  return (
    <section
      className="max-container relative overflow-hidden rounded-[48px] bg-gradient-to-br from-slate-900 via-slate-800 to-black px-8 py-20 text-white lg:px-16"
    id="offers">
      {/* BACKGROUND GLOW */}
      <div className="absolute -left-20 top-10 h-[300px] w-[300px] rounded-full bg-coral-red/20 blur-3xl"></div>

      <div className="absolute bottom-0 right-0 h-[250px] w-[250px] rounded-full bg-white/5 blur-3xl"></div>

      <div className="relative z-10 flex flex-col-reverse items-center gap-16 xl:flex-row">
        
        {/* IMAGE SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative flex flex-1 justify-center"
        >
          {/* CARD EFFECT */}
          <div className="absolute inset-0 rounded-[40px] bg-white/5 backdrop-blur-md"></div>

          <img
            src={offer}
            alt="Special Offer"
            width={773}
            height={687}
            className="relative z-10 w-full max-w-[700px] object-contain transition duration-500 hover:scale-105"
          />

          {/* FLOATING BADGES */}
          <div className="absolute left-4 top-8 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <BadgePercent className="text-coral-red" size={22} />

              <div>
                <p className="font-montserrat text-sm text-white/70">
                  Limited Deal
                </p>

                <h4 className="font-palanquin text-xl font-bold">
                  Up To 50% Off
                </h4>
              </div>
            </div>
          </div>

          <div className="absolute bottom-10 right-5 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-green-400" size={22} />

              <div>
                <p className="font-montserrat text-sm text-white/70">
                  Premium Quality
                </p>

                <h4 className="font-palanquin text-lg font-bold">
                  Verified Products
                </h4>
              </div>
            </div>
          </div>
        </motion.div>

        {/* TEXT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-1 flex-col"
        >
          {/* LABEL */}
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-coral-red/20 bg-coral-red/10 px-5 py-2">
            <Sparkles size={18} className="text-coral-red" />

            <span className="font-montserrat text-sm font-semibold uppercase tracking-[2px] text-coral-red">
              Exclusive Offer
            </span>
          </div>

          {/* HEADING */}
          <h2 className="font-palanquin text-5xl font-bold leading-tight sm:text-6xl">
            Special Deals
            <br />

            <span className="text-coral-red">
              Crafted For You
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-2xl font-montserrat text-lg leading-8 text-white/70">
            Discover unbeatable offers on premium sneakers designed
            for comfort, performance, and everyday lifestyle.
            Upgrade your collection with exclusive discounts and
            limited-time releases.
          </p>

          <p className="mt-6 max-w-2xl font-montserrat text-lg leading-8 text-white/60">
            From modern streetwear essentials to elite athletic
            performance shoes, we bring you styles that redefine
            confidence and comfort.
          </p>

          {/* FEATURES */}
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
              <h4 className="font-palanquin text-xl font-bold">
                Free Shipping
              </h4>

              <p className="mt-2 font-montserrat text-sm leading-6 text-white/60">
                Enjoy fast and secure worldwide delivery.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
              <h4 className="font-palanquin text-xl font-bold">
                Easy Returns
              </h4>

              <p className="mt-2 font-montserrat text-sm leading-6 text-white/60">
                Hassle-free returns within 30 days.
              </p>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="mt-12 flex flex-wrap gap-5">
            <button className="group flex items-center gap-3 rounded-full bg-coral-red px-8 py-4 font-montserrat text-lg font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-white hover:text-coral-red">
              Shop Now

              <img
                src={arrowRight}
                alt="arrow icon"
                className="transition duration-300 group-hover:translate-x-1"
              />
            </button>

            <button className="rounded-full border border-white/20 px-8 py-4 font-montserrat text-lg font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black">
              Learn More
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SpecialOffer;