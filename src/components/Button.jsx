const Button = ({ name, isBeam = false, containerClass }) => {
    return (
        <button
            className={`relative border  border-pink-400 text-white font-medium px-6 py-3 rounded-lg
        hover:border-pink-500 hover:shadow-[0_0_10px_2px_rgba(255,182,193,0.6)]
        bg-transparent transition-all duration-300 ease-in-out
        flex items-center justify-center justify-self-center gap-2 ${containerClass}`}
        >
            {isBeam && (
                <span className="relative flex h-3 w-3">
          <span className="btn-ping" />
          <span className="btn-ping_dot" />
        </span>
            )}
            {name}
        </button>
    );
};

export default Button;