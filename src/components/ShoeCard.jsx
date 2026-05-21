const ShoeCard = ({ imgURL, changeBigShoeImg, bigShoeImg }) => {
  const active = bigShoeImg === imgURL.bigShoe;

  const handleClick = () => {
    if (!active) {
      changeBigShoeImg(imgURL.bigShoe);
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        group relative overflow-hidden
        flex justify-center items-center
        min-w-[140px] sm:min-w-[170px]
        h-[140px] sm:h-[170px]
        rounded-[28px]
        border
        transition-all duration-500
        backdrop-blur-md
        hover:-translate-y-2
        hover:shadow-[0_20px_50px_rgba(255,100,80,0.25)]
        ${
          active
            ? "border-coral-red bg-coral-red/10 shadow-[0_0_30px_rgba(255,100,80,0.35)]"
            : "border-white/10 bg-white/5 hover:border-coral-red/40"
        }
      `}
    >
      {/* Glow Effect */}
      <div
        className="
          absolute inset-0 opacity-0
          bg-gradient-to-br from-coral-red/20 via-transparent to-transparent
          transition-opacity duration-500
          group-hover:opacity-100
        "
      />

      {/* Active Ring */}
      {active && (
        <div
          className="
            absolute inset-0
            rounded-[28px]
            border border-coral-red/40
            animate-pulse
          "
        />
      )}

      {/* Shoe Image */}
      <img
        src={imgURL.thumbnail}
        alt="shoe"
        width={130}
        height={110}
        className="
          relative z-10
          object-contain
          transition-all duration-500
          group-hover:scale-110
          group-hover:rotate-[-6deg]
        "
      />

      {/* Tiny Active Dot */}
      {active && (
        <div
          className="
            absolute top-4 right-4
            w-3 h-3
            rounded-full
            bg-coral-red
            shadow-[0_0_15px_rgba(255,100,80,0.8)]
          "
        />
      )}
    </button>
  );
};

export default ShoeCard;