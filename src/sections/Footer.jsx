import { copyrightSign } from "../assets/icons";
import { footerLogo } from "../assets/images";
import { footerLinks, socialMedia } from "../constants";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      {/* Top Glow */}
      <div
        className="
          absolute top-0 left-1/2 -translate-x-1/2
          w-[500px] h-[500px]
          bg-coral-red/10 blur-[140px]
          rounded-full
          pointer-events-none
        "
      />

      <div className="max-container padding-x py-20 relative z-10">
        {/* MAIN FOOTER */}
        <div
          className="
            grid grid-cols-1 lg:grid-cols-[1.3fr_2fr]
            gap-16 lg:gap-24
            border-b border-white/10
            pb-16
          "
        >
          {/* BRAND SIDE */}
          <div>
            <a href="/" className="inline-block">
              <img
                src={footerLogo}
                alt="logo"
                width={170}
                height={50}
                className="object-contain"
              />
            </a>

            <p
              className="
                mt-8
                text-white-400
                font-montserrat
                leading-7
                max-w-md
                text-base
              "
            >
              Step into the future with premium sneakers built for
              comfort, speed, and everyday confidence. Find your
              perfect fit and elevate your style instantly.
            </p>

            {/* SOCIALS */}
            <div className="flex items-center gap-5 mt-10">
              {socialMedia.map((icon) => (
                <a
                  href="/"
                  key={icon.alt}
                  className="
                    group
                    w-14 h-14
                    flex justify-center items-center
                    rounded-2xl
                    border border-white/10
                    bg-white/5 backdrop-blur-lg
                    transition-all duration-500
                    hover:bg-coral-red
                    hover:-translate-y-2
                    hover:shadow-[0_15px_40px_rgba(255,100,80,0.35)]
                  "
                >
                  <img
                    src={icon.src}
                    alt={icon.alt}
                    width={24}
                    height={24}
                    className="
                      object-contain
                      transition-transform duration-500
                      group-hover:scale-110
                    "
                  />
                </a>
              ))}
            </div>
          </div>

          {/* LINKS */}
          <div
            className="
              grid grid-cols-2 md:grid-cols-3
              gap-10
            "
          >
            {footerLinks.map((section) => (
              <div key={section.title}>
                <h4
                  className="
                    text-xl md:text-2xl
                    font-palanquin
                    font-bold
                    mb-7
                    text-white
                  "
                >
                  {section.title}
                </h4>

                <ul className="space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.link}
                        className="
                          relative inline-block
                          text-white-400
                          font-montserrat
                          transition-all duration-300
                          hover:text-coral-red
                          hover:translate-x-1
                        "
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div
          className="
            flex justify-between items-center
            gap-6
            pt-8
            text-white-400
            max-md:flex-col
            max-md:text-center
          "
        >
          {/* COPYRIGHT */}
          <div
            className="
              flex items-center gap-3
              font-montserrat
              text-sm md:text-base
            "
          >
            <div
              className="
                w-9 h-9
                flex items-center justify-center
                rounded-full
                bg-white/5
                border border-white/10
              "
            >
              <img
                src={copyrightSign}
                alt="copyright sign"
                width={18}
                height={18}
                className="object-contain"
              />
            </div>

            <p>
              © {new Date().getFullYear()} Nike. All rights reserved.
            </p>
          </div>

          {/* EXTRA LINKS */}
          <div
            className="
              flex items-center gap-8
              font-montserrat
              text-sm md:text-base
            "
          >
            <a
              href="/"
              className="
                transition-colors duration-300
                hover:text-coral-red
              "
            >
              Terms & Conditions
            </a>

            <a
              href="/"
              className="
                transition-colors duration-300
                hover:text-coral-red
              "
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;