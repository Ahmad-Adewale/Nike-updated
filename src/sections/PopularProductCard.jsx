import PopularProductCard from "../components/PopularProductCard";
import { products } from "../constants";

import { motion } from "framer-motion";

/* =========================
   ANIMATIONS
========================= */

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
        bg-[#050505]
        py-28
        text-white
      "
    >
      {/* ================= BACKGROUND EFFECTS ================= */}

      {/* RED GLOW */}
      <div
        className="
          absolute top-[-250px] left-1/2 -translate-x-1/2
          w-[850px] h-[850px]
          rounded-full
          bg-coral-red/10
          blur-[180px]
          pointer-events-none
        "
      />

      {/* GRID */}
      <div
        className="
          absolute inset-0
          opacity-[0.04]
          [background-image:linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          [background-size:60px_60px]
        "
      />

      <div className="max-container padding-x relative z-10">
        {/* ================= HEADER ================= */}

        <motion.div
          variants={slideUp(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            flex flex-col
            items-center
            text-center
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
                font-montserrat
                text-sm sm:text-base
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
              text-4xl
              sm:text-5xl
              lg:text-7xl

              font-palanquin
              font-bold
              leading-tight
            "
          >
            Popular{" "}

            <span
              className="
                bg-gradient-to-r
                from-coral-red
                to-orange-400
                bg-clip-text
                text-transparent
              "
            >
              Products
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mt-6
              max-w-2xl

              text-slate-gray
              font-montserrat
              text-lg
              leading-8
            "
          >
            Discover our premium sneaker collection crafted
            with cutting-edge comfort, modern aesthetics,
            and everyday streetwear energy.
          </p>
        </motion.div>

        {/* ================= PRODUCT GRID ================= */}

        <div
          className="
            mt-24

            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4

            gap-10
          "
        >
          {products &&
            products.map((product, index) => (
              <motion.div
                key={product.name}
                variants={slideLeft(index * 0.1)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="group"
              >
                {/* CARD SHELL */}
                <div
                  className="
                    relative
                    overflow-hidden

                    rounded-[36px]

                    bg-gradient-to-b
                    from-[#171717]
                    to-[#0d0d0d]

                    border border-white/10

                    p-[14px]

                    transition-all duration-500

                    hover:-translate-y-4
                    hover:border-coral-red/40
                    hover:shadow-[0_35px_90px_rgba(255,100,80,0.22)]
                  "
                >
                  {/* HOVER GLOW */}
                  <div
                    className="
                      absolute inset-0
                      opacity-0

                      transition-opacity duration-500
                      group-hover:opacity-100

                      bg-[radial-gradient(circle_at_top,rgba(255,100,80,0.18),transparent_60%)]
                    "
                  />

                  {/* INNER CARD */}
                  <div
                    className="
                      relative z-10
                      overflow-hidden

                      rounded-[28px]
                      bg-white
                    "
                  >
                    {/* ================= IMAGE SECTION ================= */}

                    <div
                      className="
                        relative

                        h-[320px]

                        flex items-center justify-center

                        overflow-hidden

                        bg-gradient-to-br
                        from-[#d7d8e8]
                        via-[#d0d2e3]
                        to-[#c7c9da]
                      "
                    >
                      {/* DECORATIVE CIRCLES */}
                      <div
                        className="
                          absolute top-[-40px] right-[-40px]
                          w-[220px] h-[220px]

                          rounded-full
                          border-[5px]
                          border-white/70
                        "
                      />

                      <div
                        className="
                          absolute top-[20px] right-[-70px]
                          w-[260px] h-[260px]

                          rounded-full
                          border-[5px]
                          border-white/40
                        "
                      />

                      {/* BADGE */}
                      <div
                        className="
                          absolute top-5 left-5

                          px-5 py-2
                          rounded-full

                          bg-coral-red

                          text-white
                          text-sm
                          font-semibold

                          shadow-lg
                        "
                      >
                        New
                      </div>

                      {/* SHOE IMAGE */}
                      <img
                        src={product.imgURL}
                        alt={product.name}
                        className="
                          relative z-10

                          w-[92%]
                          object-contain

                          transition-all duration-500

                          group-hover:scale-110
                          group-hover:rotate-[-4deg]

                          drop-shadow-[0_28px_28px_rgba(0,0,0,0.28)]
                        "
                      />
                    </div>

                    {/* ================= CONTENT ================= */}

                    <div className="p-7">
                      {/* RATING */}
                      <div className="flex items-center gap-2">
                        <img
                          src="/star.svg"
                          alt="rating"
                          className="w-5 h-5"
                        />

                        <span
                          className="
                            text-slate-gray
                            text-lg
                            font-montserrat
                          "
                        >
                          ({product.rating})
                        </span>
                      </div>

                      {/* PRODUCT NAME */}
                      <h3
                        className="
                          mt-4

                          text-3xl
                          font-palanquin
                          font-bold

                          leading-tight
                          text-slate-900
                        "
                      >
                        {product.name}
                      </h3>

                      {/* DESCRIPTION */}
                      <p
                        className="
                          mt-3

                          text-slate-gray
                          font-montserrat
                          leading-7
                        "
                      >
                        Premium comfort sneakers designed for
                        daily movement and iconic street style.
                      </p>

                      {/* PRICE + BUTTON */}
                      <div
                        className="
                          mt-8

                          flex items-center justify-between
                          gap-4
                        "
                      >
                        {/* PRICE */}
                        <div>
                          <p
                            className="
                              text-[2rem]
                              font-bold
                              font-palanquin

                              text-coral-red
                            "
                          >
                            {product.price}
                          </p>

                          <span
                            className="
                              text-sm
                              text-slate-gray
                            "
                          >
                            Free Shipping
                          </span>
                        </div>

                        {/* BUTTON */}
                        <button
                          className="
                            px-7 py-3

                            rounded-full

                            bg-slate-900
                            text-white

                            font-semibold
                            text-lg

                            transition-all duration-300

                            hover:bg-coral-red
                            hover:scale-105
                            hover:shadow-[0_15px_35px_rgba(255,100,80,0.3)]
                          "
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>

        {/* ================= CTA ================= */}

        <motion.div
          variants={slideUp(0.3)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="
            mt-24
            flex justify-center
          "
        >
          <button
            className="
              group

              relative overflow-hidden

              px-10 py-5
              rounded-full

              bg-coral-red

              text-white
              font-montserrat
              font-semibold
              text-lg

              transition-all duration-500

              hover:scale-105
              hover:shadow-[0_25px_60px_rgba(255,100,80,0.35)]
            "
          >
            <span className="relative z-10">
              View All Products
            </span>

            {/* BUTTON SHINE */}
            <div
              className="
                absolute top-0 left-[-120%]

                h-full w-[120%]

                bg-gradient-to-r
                from-transparent
                via-white/30
                to-transparent

                skew-x-12

                transition-all duration-700

                group-hover:left-[120%]
              "
            />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularProduct;