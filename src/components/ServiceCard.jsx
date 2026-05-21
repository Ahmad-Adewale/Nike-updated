const ServiceCard = ({ imgURL, label, subtext }) => {
    return (
        <div
            className="
        group relative overflow-hidden
        flex-1 w-full sm:min-w-[340px]
        rounded-[32px]
        border border-white/10
        bg-white/5 backdrop-blur-xl
        px-8 py-10
        transition-all duration-500
        hover:-translate-y-3
        hover:border-coral-red/40
        hover:shadow-[0_20px_60px_rgba(255,100,80,0.18)]
        "
        >
            {/* Glow Effect */}
            <div
                className="
            absolute inset-0 opacity-0
            bg-gradient-to-br from-coral-red/10 via-transparent to-transparent
            transition-opacity duration-500
            group-hover:opacity-100
        "
            />

            {/* Icon */}
            <div
                className="
            relative z-10
            w-16 h-16
            flex items-center justify-center
            rounded-2xl
            bg-coral-red
            shadow-lg shadow-coral-red/30
            transition-transform duration-500
            group-hover:scale-110
            group-hover:rotate-6
        "
            >
                <img
                    src={imgURL}
                    alt={label}
                    width={30}
                    height={30}
                    className="object-contain"
                />
            </div>

            {/* Content */}
            <div className="relative z-10 mt-8">
                <h3
                    className="
            font-palanquin
            text-2xl md:text-3xl
            font-bold
            text-white
            leading-tight
            transition-colors duration-300
            group-hover:text-coral-red
            "
                >
                    {label}
                </h3>

                <p
                    className="
            mt-4
            font-montserrat
            text-base md:text-lg
            leading-7
            text-slate-gray
            "
                >
                    {subtext}
                </p>
            </div>

            {/* Bottom Accent Line */}
            <div
                className="
            absolute bottom-0 left-0
            h-1 w-0
            bg-coral-red
            transition-all duration-500
            group-hover:w-full
        "
            />
        </div>
    );
};

export default ServiceCard;