import headerLogo from "../assets/images/header-logo.svg";
import { navLinks } from "../constants";
import { hamburger, close } from "../assets/icons";

import { useEffect, useState } from "react";

const Nav = () => {
    const [showMenu, setShowMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener(
                "scroll",
                handleScroll
            );
    }, []);

    return (
        <header
            className={`
                fixed top-0 left-0 w-full z-50
                transition-all duration-500
                ${
                    scrolled
                        ? "bg-black/70 backdrop-blur-xl border-b border-white/10 py-4 shadow-2xl"
                        : "bg-transparent py-6"
                }
            `}
        >
            <nav className="max-container flex items-center justify-between px-8">

                {/* LOGO */}
                <a
                    href="/"
                    className="
                        flex items-center
                        hover:scale-105
                        transition-all duration-300
                    "
                >
                    <img
                        src={headerLogo}
                        alt="Logo"
                        className="
                            w-[130px]
                            object-contain
                            hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.35)]
                            transition-all duration-500
                        "
                    />
                </a>

                {/* DESKTOP LINKS */}
                <ul className="hidden lg:flex items-center gap-12">

                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className="
                                    relative
                                    text-white/80
                                    font-montserrat
                                    text-[15px]
                                    font-medium
                                    tracking-wide
                                    transition-all
                                    duration-300
                                    hover:text-white
                                    group
                                "
                            >
                                {link.label}

                                <span
                                    className="
                                        absolute
                                        left-0
                                        -bottom-2
                                        h-[2px]
                                        w-0
                                        bg-coral-red
                                        transition-all
                                        duration-300
                                        group-hover:w-full
                                    "
                                />
                            </a>
                        </li>
                    ))}

                </ul>

                {/* RIGHT SECTION */}
                <div className="flex items-center gap-5">

                    {/* CTA BUTTON */}
                    <a
                        href="#shop"
                        className="
                            hidden lg:flex
                            bg-coral-red
                            text-white
                            px-7
                            py-3
                            rounded-full
                            font-semibold
                            hover:scale-105
                            hover:bg-white
                            hover:text-coral-red
                            transition-all
                            duration-300
                            shadow-lg
                        "
                    >
                        Shop Now
                    </a>

                    {/* MOBILE TOGGLE */}
                    <button
                        className="
                            lg:hidden
                            z-[60]
                            relative
                        "
                        onClick={() =>
                            setShowMenu(!showMenu)
                        }
                    >
                        <img
                            src={
                                showMenu
                                    ? close
                                    : hamburger
                            }
                            alt="menu"
                            width={26}
                            height={26}
                            className="
                                invert
                                transition-all
                                duration-300
                            "
                        />
                    </button>
                </div>

                {/* MOBILE MENU */}
                <div
                    className={`
                        fixed
                        top-0
                        right-0
                        h-screen
                        w-[80%]
                        max-w-[350px]
                        bg-black/95
                        backdrop-blur-2xl
                        border-l
                        border-white/10
                        flex
                        flex-col
                        justify-center
                        px-10
                        gap-8
                        transition-all
                        duration-500
                        lg:hidden
                        ${
                            showMenu
                                ? "translate-x-0"
                                : "translate-x-full"
                        }
                    `}
                >

                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() =>
                                setShowMenu(false)
                            }
                            className="
                                text-white
                                text-2xl
                                font-semibold
                                hover:text-coral-red
                                transition-all
                                duration-300
                            "
                        >
                            {link.label}
                        </a>
                    ))}

                    <a
                        href="#shop"
                        className="
                            mt-6
                            bg-coral-red
                            text-white
                            py-4
                            rounded-full
                            text-center
                            font-semibold
                            hover:bg-white
                            hover:text-coral-red
                            transition-all
                            duration-300
                        "
                    >
                        Shop Now
                    </a>

                </div>
            </nav>
        </header>
    );
};

export default Nav;