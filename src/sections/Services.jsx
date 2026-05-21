import { services } from "../constants";
import ServiceCard from "../components/ServiceCard";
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

const Services = () => {
  return (
    <section
      id="services"
      className="max-container relative overflow-hidden py-24"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-coral-red/10 blur-[140px]" />

      {/* SECTION HEADER */}
      <motion.div
        variants={fadeUp(0.1)}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-3xl text-center"
      >
        <span className="font-montserrat text-sm font-semibold uppercase tracking-[0.3em] text-coral-red">
          Premium Services
        </span>

        <h2 className="mt-4 font-palanquin text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
          Designed For Your
          <span className="text-coral-red"> Comfort </span>
          & Experience
        </h2>

        <p className="info-text mt-6">
          From premium quality products to fast delivery and dedicated
          support, we provide everything you need for a seamless shopping
          experience.
        </p>
      </motion.div>

      {/* SERVICES GRID */}
      <div className="relative z-10 mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {services &&
          services.map((service, index) => (
            <motion.div
              key={service.label}
              variants={fadeUp(index * 0.15)}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              className="group"
            >
              <div className="h-full rounded-[32px] border border-slate-200 bg-white p-2 shadow-lg transition-all duration-500 hover:-translate-y-3 hover:border-coral-red hover:shadow-2xl">
                <ServiceCard {...service} />
              </div>
            </motion.div>
          ))}
      </div>

      {/* EXTRA INFO SECTION */}
      <motion.div
        variants={fadeUp(0.4)}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: true }}
        className="relative z-10 mt-24 grid gap-6 rounded-[40px] bg-slate-900 px-8 py-12 text-white md:grid-cols-3"
      >
        <div className="text-center">
          <h3 className="font-palanquin text-5xl font-bold text-coral-red">
            24/7
          </h3>

          <p className="mt-3 font-montserrat text-slate-300">
            Customer Support
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-palanquin text-5xl font-bold text-coral-red">
            Fast
          </h3>

          <p className="mt-3 font-montserrat text-slate-300">
            Nationwide Delivery
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-palanquin text-5xl font-bold text-coral-red">
            100%
          </h3>

          <p className="mt-3 font-montserrat text-slate-300">
            Premium Quality Guarantee
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Services;