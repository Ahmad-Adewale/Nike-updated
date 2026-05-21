import { star } from "../assets/icons";

const ReviewCard = ({
    imgURL,
    customerName,
    rating,
    feedback,
}) => {
    return (
        <div
            className="
                group
                relative
                flex
                flex-col
                items-center
                text-center
                p-8
                rounded-[32px]
                bg-white
                shadow-lg
                hover:shadow-2xl
                transition-all
                duration-500
                hover:-translate-y-3
                overflow-hidden
            "
        >

            {/* BACKGROUND GLOW */}
            <div
                className="
                    absolute
                    -top-20
                    -right-20
                    w-40
                    h-40
                    bg-coral-red/10
                    blur-3xl
                    rounded-full
                "
            />

            {/* CUSTOMER IMAGE */}
            <div
                className="
                    relative
                    z-10
                    w-[120px]
                    h-[120px]
                    rounded-full
                    p-[4px]
                    bg-gradient-to-r
                    from-coral-red
                    to-orange-400
                    shadow-lg
                "
            >

                <img
                    src={imgURL}
                    alt={customerName}
                    className="
                        w-full
                        h-full
                        rounded-full
                        object-cover
                        border-4
                        border-white
                    "
                />

            </div>

            {/* FEEDBACK */}
            <p
                className="
                    relative
                    z-10
                    mt-8
                    text-slate-gray
                    leading-8
                    text-lg
                    max-w-[320px]
                    font-montserrat
                "
            >
                “{feedback}”
            </p>

            {/* RATING */}
            <div
                className="
                    relative
                    z-10
                    mt-6
                    flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-full
                    bg-slate-100
                "
            >

                <img
                    src={star}
                    width={18}
                    height={18}
                    alt="rating star"
                />

                <span
                    className="
                        text-base
                        font-semibold
                        text-slate-700
                        font-montserrat
                    "
                >
                    {rating} Rating
                </span>

            </div>

            {/* CUSTOMER NAME */}
            <h3
                className="
                    relative
                    z-10
                    mt-5
                    text-2xl
                    font-bold
                    font-palanquin
                    text-slate-900
                    transition-all
                    duration-300
                    group-hover:text-coral-red
                "
            >
                {customerName}
            </h3>

            {/* VERIFIED TEXT */}
            <span
                className="
                    mt-2
                    text-sm
                    text-slate-500
                    font-medium
                "
            >
                Verified Customer
            </span>

        </div>
    );
};

export default ReviewCard;