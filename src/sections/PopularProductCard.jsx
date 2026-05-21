import React from "react";
import { star } from "../assets/icons";
import { motion } from "framer-motion";
import { ShoppingBag, Heart } from "lucide-react";

const PopularProductCard = ({ imgURL, name, price }) => {
  return (
    <motion.div
      whileHover={{ y: -12 }}
      transition={{ duration: 0.35 }}
      className="group relative flex flex-col overflow-hidden rounded-[32px] border border-slate-200/60 bg-white p-5 shadow-sm transition-all duration-500 hover:border-coral-red/30 hover:shadow-2xl"
    >
      {/* TOP ACTIONS */}
      <div className="absolute right-5 top-5 z-20 flex flex-col gap-3 opacity-0 transition-all duration-300 group-hover:opacity-100">
        <button className="flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition hover:bg-coral-red hover:text-white">
          <Heart size={18} />
        </button>

        <button className="flex h-11 w-11 items-center justify-center rounded-full bg-coral-red text-white shadow-lg transition hover:scale-110">
          <ShoppingBag size={18} />
        </button>
      </div>

      {/* IMAGE */}
      <div className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-b from-slate-100 to-slate-50">
        {/* BACKGROUND GLOW */}
        <div className="absolute h-[220px] w-[220px] rounded-full bg-coral-red/10 blur-3xl transition-all duration-500 group-hover:scale-125"></div>

        <img
          src={imgURL}
          alt={name}
          className="relative z-10 h-[250px] w-auto object-contain transition-all duration-500 group-hover:-translate-y-3 group-hover:scale-110"
        />
      </div>

      {/* CONTENT */}
      <div className="mt-6 flex flex-1 flex-col">
        {/* RATING */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-yellow-50 px-3 py-1">
            <img
              src={star}
              alt="rating icon"
              width={18}
              height={18}
            />

            <span className="font-montserrat text-sm font-semibold text-slate-700">
              4.8
            </span>
          </div>

          <span className="font-montserrat text-sm text-slate-400">
            (120 Reviews)
          </span>
        </div>

        {/* PRODUCT NAME */}
        <h3 className="mt-4 font-palanquin text-2xl font-bold leading-tight text-slate-900 transition duration-300 group-hover:text-coral-red">
          {name}
        </h3>

        {/* DESCRIPTION */}
        <p className="mt-2 font-montserrat text-[15px] leading-7 text-slate-gray">
          Premium comfort sneakers built for performance and everyday lifestyle.
        </p>

        {/* FOOTER */}
        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="font-montserrat text-sm text-slate-400 line-through">
              $320.00
            </p>

            <p className="font-montserrat text-3xl font-bold text-coral-red">
              {price}
            </p>
          </div>

          <button className="rounded-full bg-slate-900 px-5 py-3 font-montserrat text-sm font-semibold text-white transition-all duration-300 hover:bg-coral-red">
            Buy Now
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default PopularProductCard;