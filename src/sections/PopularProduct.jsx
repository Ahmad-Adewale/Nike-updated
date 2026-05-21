import PopularProductCard from "../components/PopularProductCard";
import { products } from "../constants";

import { motion } from "framer-motion";

/* ANIMATIONS */

export const slideUp = (delay = 0) => ({
  hidden: {
    opacity: 0,
    y: 80,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.7,
      delay,
      ease: "easeOut",
    },
  },
});

export const slideLeft = (delay = 0) => ({
  hidden: {
    opacity: 0,
    x: 80,
  },

  show: {
    opacity: 1,
    x: 0,

    transition: {
      duration: 0.7,
      delay,
      ease: "easeOut",
    },
  },
});

const PopularProduct = () => {
  return (
    <section
      id="products"
      className="
        relative overflow-hidden
        bg-black
        text-white
        py-24
      "
    >
      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute top-0 left-1/2 -translate-x-1/2
          w-[700px] h-[700px]
          bg-coral-red/10 blur-[160px]
          rounded-full
          pointer-events-none
        "
      />

      <div className="max-container padding-x relative z-10">
        {/* HEADER */}
        <motion.div
          variants={slideUp(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            flex flex-col
            items-center text-center
            max-w-3xl
            mx-auto
          "
        >
          {/* SUBTITLE */}
          <div
            className="
              inline-flex items-center gap-3
              px-5 py-2
              rounded-full
              border border-coral-red/30
              bg-coral-red/10
              backdrop-blur-lg
            "
          >
            <span className="w-2 h-2 rounded-full bg-coral-red" />

            <p
              className="
                text-coral-red
                text-sm sm:text-base
                font-montserrat
                tracking-wide
              "
            >
              Trending Collection
            </p>
          </div>

          {/* TITLE */}
          <h2
            className="
              mt-8
              text-4xl sm:text-5xl lg:text-6xl
              font-palanquin
              font-bold
              leading-tight
            "
          >
            Our Popular{" "}

            <span className="text-coral-red">
              Products
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-6
              text-slate-gray
              font-montserrat
              text-lg
              leading-8
            "
          >
            Explore our most loved sneaker collection
            crafted for comfort, performance, and
            everyday street style.
          </p>
        </motion.div>

        {/* PRODUCT GRID */}
        <div
          className="
            mt-20
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-8
          "
        >
          {products &&
            products.map((product, index) => (
              <motion.div
                key={product.name}
                variants={slideLeft(index * 0.12)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="group"
              >
                <div
                  className="
                    relative overflow-hidden
                    rounded-[32px]
                    border border-white/10
                    bg-white/5 backdrop-blur-lg
                    p-5
                    transition-all duration-500
                    hover:-translate-y-4
                    hover:border-coral-red/30
                    hover:shadow-[0_25px_70px_rgba(255,100,80,0.18)]
                  "
                >
                  {/* HOVER GLOW */}
                  <div
                    className="
                      absolute inset-0 opacity-0
                      bg-gradient-to-br
                      from-coral-red/10
                      via-transparent
                      to-transparent
                      transition-opacity duration-500
                      group-hover:opacity-100
                    "
                  />

                  {/* PRODUCT CARD */}
                  <div className="relative z-10">
                    <PopularProductCard {...product} />
                  </div>
                </div>
              </motion.div>
            ))}
        </div>

        {/* BOTTOM CTA */}
        <motion.div
          variants={slideUp(0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mt-20
            flex justify-center
          "
        >
          <button
            className="
              group
              px-10 py-4
              rounded-full
              bg-coral-red
              text-white
              font-montserrat
              font-semibold
              transition-all duration-500
              hover:scale-105
              hover:shadow-[0_20px_50px_rgba(255,100,80,0.35)]
            "
          >
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularProduct;