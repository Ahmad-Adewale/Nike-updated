import ReviewCard from "../components/ReviewCard";
import { reviews } from "../constants";
import { motion } from "framer-motion";

const fadeUp = (delay = 0) => ({
  initial: {
    opacity: 0,
    y: 60,
  },
  whileInView: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: "easeOut",
    },
  },
});

const CustomerReviews = () => {
  return (
    <section
      className="max-container relative overflow-hidden py-24"
      id="reviews"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-coral-red/10 blur-[140px]" />

      {/* HEADER */}
      <motion.div
        variants={fadeUp(0.1)}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <span className="font-montserrat text-sm font-semibold uppercase tracking-[0.3em] text-coral-red">
          Testimonials
        </span>

        <h2 className="mt-4 font-palanquin text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
          What Our
          <span className="text-coral-red"> Customers </span>
          Say
        </h2>

        <p className="info-text mt-6 max-w-2xl text-center">
          Real experiences from customers who trust our products for
          comfort, quality, and performance every single day.
        </p>
      </motion.div>

      {/* REVIEW GRID */}
      <div className="relative z-10 mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            variants={fadeUp(index * 0.15)}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="group"
          >
            <div className="h-full rounded-[32px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-coral-red hover:shadow-2xl">
              <ReviewCard
                imgURL={review.imgURL}
                customerName={review.customerName}
                rating={review.rating}
                feedback={review.feedback}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* STATS */}
      <motion.div
        variants={fadeUp(0.3)}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="relative z-10 mt-24 grid gap-6 rounded-[40px] bg-slate-900 px-8 py-12 text-white md:grid-cols-3"
      >
        <div className="text-center">
          <h3 className="font-palanquin text-5xl font-bold text-coral-red">
            25K+
          </h3>
          <p className="mt-3 font-montserrat text-slate-300">
            Happy Customers
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-palanquin text-5xl font-bold text-coral-red">
            4.9★
          </h3>
          <p className="mt-3 font-montserrat text-slate-300">
            Average Rating
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-palanquin text-5xl font-bold text-coral-red">
            99%
          </h3>
          <p className="mt-3 font-montserrat text-slate-300">
            Customer Satisfaction
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default CustomerReviews;