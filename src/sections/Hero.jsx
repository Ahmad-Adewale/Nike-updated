import { useState } from "react";
import { motion } from "framer-motion";

import { shoes, statistics } from "../constants";

import { bigShoe1 } from "../assets/images";
import { arrowRight } from "../assets/icons";

import ShoeCard from "../components/ShoeCard";

/* ANIMATION */
export const fadeUp = (delay = 0) => ({
  hidden: {
    opacity: 0,
    y: 60,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      delay,
      ease: "easeOut",
    },
  },
});

const Hero = () => {
  const [bigShoeImg, setBigShoeImg] = useState(bigShoe1);

  return (
    <section
      id="home"
      className="
        relative overflow-hidden
        w-full min-h-screen
        bg-black text-white
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute top-[-200px] right-[-100px]
          w-[500px] h-[500px]
          bg-coral-red/20 blur-[150px]
          rounded-full
          pointer-events-none
        "
      />

      <div
        className="
          max-container
          grid xl:grid-cols-2
          gap-20
          items-center
          min-h-screen
          padding-x
          pt-32 pb-16
          relative z-10
        "
      >
        {/* LEFT CONTENT */}
        <motion.div
          variants={fadeUp(0.2)}
          initial="hidden"
          animate="show"
          className="flex flex-col"
        >
          {/* TAG */}
          <div
            className="
              inline-flex items-center
              gap-3
              px-5 py-2
              rounded-full
              border border-coral-red/30
              bg-coral-red/10
              w-fit
              backdrop-blur-lg
            "
          >
            <span className="w-2 h-2 rounded-full bg-coral-red" />

            <p
              className="
                text-coral-red
                font-montserrat
                text-sm sm:text-base
                tracking-wide
              "
            >
              New Summer Collection 2026
            </p>
          </div>

          {/* TITLE */}
          <h1
            className="
              mt-8
              font-palanquin
              font-bold
              leading-[0.95]
              text-[4rem]
              sm:text-[5.5rem]
              lg:text-[7rem]
            "
          >
            Step Into <br />

            <span className="text-coral-red">
              The Future
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p
            className="
              mt-8
              max-w-lg
              font-montserrat
              text-slate-gray
              text-lg
              leading-8
            "
          >
            Discover premium Nike sneakers crafted for
            comfort, speed, and bold street style.
            Elevate every step with modern innovation.
          </p>

          {/* BUTTONS */}
          <div
            className="
              flex flex-wrap items-center
              gap-5
              mt-10
            "
          >
            <button
              className="
                group
                flex items-center gap-3
                px-8 py-4
                rounded-full
                bg-coral-red
                text-white
                font-montserrat
                font-semibold
                transition-all duration-500
                hover:scale-105
                hover:shadow-[0_20px_40px_rgba(255,100,80,0.35)]
              "
            >
              Shop Now

              <img
                src={arrowRight}
                alt="arrow icon"
                className="
                  transition-transform duration-500
                  group-hover:translate-x-2
                "
              />
            </button>

            <button
              className="
                px-8 py-4
                rounded-full
                border border-white/10
                bg-white/5
                backdrop-blur-lg
                font-montserrat
                transition-all duration-500
                hover:border-coral-red/40
                hover:bg-coral-red/10
              "
            >
              Explore More
            </button>
          </div>

          {/* STATS */}
          <div
            className="
              grid grid-cols-2 sm:grid-cols-3
              gap-10
              mt-20
            "
          >
            {statistics.map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeUp(index * 0.2)}
                initial="hidden"
                animate="show"
                className="
                  relative overflow-hidden
                  rounded-[28px]
                  border border-white/10
                  bg-white/5 backdrop-blur-lg
                  p-6
                  hover:border-coral-red/30
                  transition-all duration-500
                "
              >
                <h2
                  className="
                    text-4xl
                    font-bold
                    font-palanquin
                    text-white
                  "
                >
                  {stat.value}
                </h2>

                <p
                  className="
                    mt-2
                    text-slate-gray
                    font-montserrat
                  "
                >
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="
            relative
            flex flex-col
            justify-center items-center
          "
        >
          {/* CIRCLE BG */}
          <div
            className="
              absolute
              w-[650px] h-[650px]
              rounded-full
              bg-coral-red/10
              blur-3xl
            "
          />

          {/* MAIN SHOE */}
          <motion.img
            key={bigShoeImg}
            initial={{ opacity: 0, y: 40, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -12 }}
            transition={{ duration: 0.6 }}
            src={bigShoeImg}
            alt="shoe collection"
            className="
              relative z-10
              object-contain
              w-full max-w-[650px]
              drop-shadow-[0_40px_80px_rgba(0,0,0,0.7)]
            "
          />

          {/* FLOATING CARD */}
          <div
            className="
              absolute top-[15%] left-0
              hidden lg:flex
              flex-col
              rounded-[28px]
              border border-white/10
              bg-white/5 backdrop-blur-xl
              px-6 py-5
            "
          >
            <span className="text-coral-red font-bold text-xl">
              Nike Air Max
            </span>

            <span className="text-slate-gray mt-1">
              Premium Edition
            </span>
          </div>

          {/* SHOE SELECTOR */}
          <div
            className="
              flex flex-wrap justify-center
              gap-5
              mt-10
            "
          >
            {shoes.map((image, index) => (
              <ShoeCard
                key={index}
                imgURL={image}
                changeBigShoeImg={(shoe) =>
                  setBigShoeImg(shoe)
                }
                bigShoeImg={bigShoeImg}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;