import Nav from "./components/Nav";

import Hero from "./sections/Hero";
import PopularProduct from "./sections/PopularProduct";
import SuperQuality from "./sections/SuperQuality";
import Services from "./sections/Services";
import SpecialOffer from "./sections/SpecialOffer";
import CustomerReviews from "./sections/CustomerReviews";
import Subscribe from "./sections/Subscribe";
import Footer from "./sections/Footer";

import { motion } from "framer-motion";

const sectionFade = {
  hidden: {
    opacity: 0,
    y: 80,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const App = () => {
  return (
    <main className="relative overflow-hidden bg-white text-slate-900">
      {/* GLOBAL BACKGROUND DECOR */}
      <div className="pointer-events-none fixed left-[-10%] top-[-10%] h-[400px] w-[400px] rounded-full bg-coral-red/10 blur-[140px]" />

      <div className="pointer-events-none fixed bottom-[-10%] right-[-10%] h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-[140px]" />

      {/* NAVBAR */}
      <Nav />

      {/* HERO */}
      <section className="relative xl:padding-l wide:padding-r overflow-hidden">
        <Hero />
      </section>

      {/* POPULAR PRODUCTS */}
      <motion.section
        variants={sectionFade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative padding"
      >
        <PopularProduct />
      </motion.section>

      {/* SUPER QUALITY */}
      <motion.section
        variants={sectionFade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative padding"
      >
        <SuperQuality />
      </motion.section>

      {/* SERVICES */}
      <motion.section
        variants={sectionFade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative padding-x py-16 sm:py-24"
      >
        <Services />
      </motion.section>

      {/* SPECIAL OFFER */}
      <motion.section
        variants={sectionFade}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative padding"
      >
        <SpecialOffer />
      </motion.section>

      {/* REVIEWS */}
      <section className="relative overflow-hidden bg-slate-50 py-24">
        {/* Decorative Background */}
        <div className="absolute left-1/2 top-0 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-coral-red/10 blur-[120px]" />

        <motion.div
          variants={sectionFade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-10"
        >
          <CustomerReviews />
        </motion.div>
      </section>

      {/* SUBSCRIBE */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-coral-red/5 via-transparent to-coral-red/5" />

        <motion.div
          variants={sectionFade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-10 padding-x"
        >
          <Subscribe />
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="relative overflow-hidden bg-slate-950 text-white">
        {/* Glow */}
        <div className="absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-coral-red/10 blur-[120px]" />

        <div className="relative z-10 padding-x padding-t pb-8">
          <Footer />
        </div>
      </footer>
    </main>
  );
};

export default App;