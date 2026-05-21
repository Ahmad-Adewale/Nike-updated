import { star } from "../assets/icons";

const PopularProductCard = ({
    imgURL,
    name,
    price,
}) => {
    return (
        <div
            className="
                group
                relative
                flex
                flex-col
                overflow-hidden
                rounded-[32px]
                bg-white
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-500
                hover:-translate-y-3
                cursor-pointer
            "
        >

            {/* IMAGE WRAPPER */}
            <div
                className="
                    relative
                    overflow-hidden
                    bg-slate-100
                "
            >

                {/* IMAGE */}
                <img
                    src={imgURL}
                    alt={name}
                    className="
                        w-full
                        h-[320px]
                        object-cover
                        transition-all
                        duration-700
                        group-hover:scale-110
                    "
                />

                {/* OVERLAY */}
                <div
                    className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/40
                        via-transparent
                        to-transparent
                        opacity-0
                        group-hover:opacity-100
                        transition-all
                        duration-500
                    "
                />

                {/* BADGE */}
                <span
                    className="
                        absolute
                        top-5
                        left-5
                        bg-coral-red
                        text-white
                        text-sm
                        font-semibold
                        px-4
                        py-2
                        rounded-full
                        shadow-lg
                    "
                >
                    New
                </span>
            </div>

            {/* CONTENT */}
            <div className="p-6">

                {/* RATING */}
                <div
                    className="
                        flex
                        items-center
                        gap-2
                        mb-4
                    "
                >
                    <img
                        src={star}
                        alt="rating"
                        width={20}
                        height={20}
                    />

                    <p
                        className="
                            font-montserrat
                            text-base
                            text-slate-gray
                        "
                    >
                        4.8 Rating
                    </p>
                </div>

                {/* TITLE */}
                <h3
                    className="
                        text-2xl
                        font-bold
                        font-palanquin
                        text-slate-900
                        leading-tight
                        transition-all
                        duration-300
                        group-hover:text-coral-red
                    "
                >
                    {name}
                </h3>

                {/* PRICE + BUTTON */}
                <div
                    className="
                        mt-5
                        flex
                        items-center
                        justify-between
                    "
                >

                    <p
                        className="
                            font-montserrat
                            text-2xl
                            font-bold
                            text-coral-red
                        "
                    >
                        {price}
                    </p>

                    <button
                        className="
                            bg-slate-900
                            text-white
                            px-5
                            py-2.5
                            rounded-full
                            text-sm
                            font-semibold
                            hover:bg-coral-red
                            transition-all
                            duration-300
                        "
                    >
                        View
                    </button>

                </div>
            </div>
        </div>
    );
};

export default PopularProductCard;