function Hero({
  image,
  header,
  title,
  description,
  showButtons,
  className,
  center,
}) {
  return (
    <>
      <div
        style={{ backgroundImage: `url(${image})` }}
        className={`bg-cover bg-center relative flex flex-col justify-center px-6 lg:px-20 py-28 overflow-hidden ${className}`}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-800/90 to-green-600/85 z-0"></div>

        {/* Header */}
        {header && (
          <div className="relative z-10 mb-4">
            <p className="uppercase tracking-widest text-green-200 font-semibold text-base">
              {header}
            </p>
          </div>
        )}

        {/* Title */}
        <h1
          className={`relative z-10 text-white font-bold text-4xl md:text-6xl mb-6 ${
            center ? "text-center mx-auto" : "text-left"
          }`}
        >
          {title}
        </h1>

        {/* Description */}
        <p
          className={`relative z-10 text-lg md:text-xl text-green-50 leading-relaxed max-w-3xl ${
            center ? "text-center mx-auto" : "text-left"
          }`}
        >
          {description}
        </p>

        {/* Buttons */}
        {showButtons && (
          <div className="relative z-10 flex flex-col md:flex-row gap-4 mt-8">
            <button>
              <a
                href="#contact"
                className="bg-white text-green-700 px-8 py-4 rounded-full font-semibold hover:bg-green-100 transition inline-block text-center min-w-[300px] md:min-w-[200px]"
              >
                Partner With Us
              </a>
            </button>

            <button>
              <a
                href="#contact"
                className="border border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-green-700 transition inline-block text-center min-w-[300px] md:min-w-[200px]"
              >
                Sell Your Produce
              </a>
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default Hero;