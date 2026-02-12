import { useState, useEffect } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { MoveRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

const Banner = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const products = [
    {
      id: 1,
      title: "Transform Your Space with Premium Furniture",
      subTitle: "Welcome to Comforty",
      description: "Discover our curated collection of modern furniture designed for comfort and style",
      image: "/src/assets/Banner/banner_image.png",
      bgGradient: "from-blue-50 via-indigo-50 to-purple-50",
      accentColor: "#029fae",
    },
    {
      id: 2,
      title: "Elevate Your Living Experience",
      subTitle: "Premium Collection",
      description: "Handpicked designs that blend aesthetics with functionality",
      image: "/src/assets/Banner/banner_image.png",
      bgGradient: "from-emerald-50 via-teal-50 to-cyan-50",
      accentColor: "#10b981",
    },
    {
      id: 3,
      title: "Where Comfort Meets Elegance",
      subTitle: "New Arrivals",
      description: "Explore the latest trends in contemporary furniture design",
      image: "/src/assets/Banner/banner_image.png",
      bgGradient: "from-orange-50 via-amber-50 to-yellow-50",
      accentColor: "#f59e0b",
    },
    {
      id: 4,
      title: "Design Your Dream Interior",
      subTitle: "Best Sellers",
      description: "Shop our most-loved pieces trusted by thousands of happy customers",
      image: "/src/assets/Banner/banner_image.png",
      bgGradient: "from-pink-50 via-rose-50 to-red-50",
      accentColor: "#ec4899",
    },
  ];

  // Custom arrow components
  const CustomPrevArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 lg:p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 group"
      aria-label="Previous slide"
    >
      <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6 text-[#272343] group-hover:text-[#029fae] transition-colors" />
    </button>
  );

  const CustomNextArrow = ({ onClick }) => (
    <button
      onClick={onClick}
      className="absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white p-3 lg:p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 group"
      aria-label="Next slide"
    >
      <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6 text-[#272343] group-hover:text-[#029fae] transition-colors" />
    </button>
  );

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: !isHovered,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    fade: true,
    cssEase: "cubic-bezier(0.4, 0, 0.2, 1)",
    beforeChange: (current, next) => setActiveSlide(next),
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    appendDots: (dots) => (
      <div className="absolute bottom-6 lg:bottom-12 left-0 right-0">
        <ul className="flex items-center justify-center gap-3"> {dots} </ul>
      </div>
    ),
    customPaging: (i) => (
      <button
        className={`w-3 h-3 rounded-full transition-all duration-300 ${
          i === activeSlide
            ? "bg-[#029fae] w-8 shadow-lg"
            : "bg-white/50 hover:bg-white/80"
        }`}
        aria-label={`Go to slide ${i + 1}`}
      />
    ),
  };

  return (
    <div className="lg:container mx-auto px-4 lg:px-0">
      <div
        className="slider-container relative rounded-3xl overflow-hidden shadow-2xl"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Slider {...settings}>
          {products?.map((product, index) => (
            <div key={product?.id}>
              <div
                className={`banner_slide_item relative bg-gradient-to-br ${product.bgGradient} min-h-[500px] lg:min-h-[700px]`}
              >
                {/* Animated background elements */}
                <div className="absolute inset-0 overflow-hidden">
                  <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/30 rounded-full blur-3xl animate-float-slow"></div>
                  <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-white/20 rounded-full blur-3xl animate-float-slower"></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-white/10 to-transparent rounded-full blur-3xl animate-pulse-gentle"></div>
                </div>

                <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center px-6 lg:px-16 py-12 lg:py-20">
                  {/* Banner Text */}
                  <div
                    className="banner_text space-y-6 lg:space-y-8 z-10"
                    style={{
                      animation: `fadeInUp 0.8s ease-out ${index === activeSlide ? "forwards" : ""}`,
                    }}
                  >
                    {/* Subtitle with icon */}
                    <div className="flex items-center gap-2 animate-slide-in-left">
                      <Sparkles className="w-4 h-4 lg:w-5 lg:h-5 text-[#029fae] animate-pulse-slow" />
                      <p className="text-xs lg:text-sm font-inter text-[#272343] uppercase font-semibold tracking-wider">
                        {product?.subTitle}
                      </p>
                    </div>

                    {/* Main Title */}
                    <h1 className="text-3xl sm:text-4xl lg:text-6xl xl:text-7xl text-[#272343] font-inter font-bold leading-tight max-w-2xl animate-slide-in-left animation-delay-100">
                      {product?.title}
                    </h1>

                    {/* Description */}
                    <p className="text-sm lg:text-lg text-[#636270] font-inter max-w-xl leading-relaxed animate-slide-in-left animation-delay-200">
                      {product?.description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-slide-in-left animation-delay-300">
                      <button
                        className="group relative px-8 py-4 bg-[#029fae] hover:bg-[#027a87] text-white rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl flex items-center gap-3 overflow-hidden"
                        style={{ backgroundColor: product.accentColor }}
                      >
                        <span className="relative z-10">Shop Now</span>
                        <MoveRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                      </button>

                      <button className="px-8 py-4 bg-white/80 backdrop-blur-sm hover:bg-white text-[#272343] rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
                        View Collection
                      </button>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap items-center gap-6 pt-4 animate-slide-in-left animation-delay-400">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xs lg:text-sm text-[#636270] font-medium">
                          Free Shipping
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse animation-delay-200"></div>
                        <span className="text-xs lg:text-sm text-[#636270] font-medium">
                          Quality Guaranteed
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse animation-delay-400"></div>
                        <span className="text-xs lg:text-sm text-[#636270] font-medium">
                          Easy Returns
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Banner Image */}
                  <div
                    className="banner_image relative flex items-center justify-center lg:justify-end animate-slide-in-right"
                    style={{
                      animation: `scaleIn 0.8s ease-out ${index === activeSlide ? "forwards" : ""}`,
                    }}
                  >
                    {/* Circular background effect */}
                    <div className="absolute inset-0 flex items-center justify-center lg:justify-end">
                      <div
                        className="w-64 h-64 sm:w-96 sm:h-96 lg:w-[500px] lg:h-[500px] xl:w-[600px] xl:h-[600px] rounded-full animate-pulse-gentle"
                        style={{
                          background: `radial-gradient(circle, ${product.accentColor}15 0%, transparent 70%)`,
                        }}
                      ></div>
                    </div>

                    {/* Product Image */}
                    <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
                      <img
                        src={product?.image}
                        alt={product?.title}
                        className="w-full h-auto max-w-sm lg:max-w-lg xl:max-w-xl drop-shadow-2xl animate-float"
                      />
                      
                      {/* Decorative elements */}
                      <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-white/40 to-transparent rounded-full blur-xl animate-pulse-slow"></div>
                      <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-tr from-white/30 to-transparent rounded-full blur-xl animate-pulse-slow animation-delay-500"></div>
                    </div>

                    {/* Floating badge */}
                    <div className="absolute top-4 right-4 lg:top-8 lg:right-8 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg animate-bounce-gentle">
                      <p className="text-xs lg:text-sm font-bold text-[#029fae]">
                        New Arrival
                      </p>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/30">
                  <div
                    className="h-full bg-[#029fae] transition-all duration-300"
                    style={{
                      width: index === activeSlide && !isHovered ? "100%" : "0%",
                      transition: `width ${isHovered ? "0s" : "5s"} linear`,
                      backgroundColor: product.accentColor,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Slide counter */}
        <div className="absolute top-4 left-4 lg:top-8 lg:left-8 z-20 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
          <p className="text-sm font-bold text-[#272343]">
            {activeSlide + 1} / {products.length}
          </p>
        </div>
      </div>

      {/* Social Proof Section */}
      <div className="mt-8 lg:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
          <p className="text-3xl lg:text-4xl font-bold text-[#029fae] mb-2">10K+</p>
          <p className="text-sm text-[#636270]">Happy Customers</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
          <p className="text-3xl lg:text-4xl font-bold text-[#029fae] mb-2">500+</p>
          <p className="text-sm text-[#636270]">Products</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
          <p className="text-3xl lg:text-4xl font-bold text-[#029fae] mb-2">50+</p>
          <p className="text-sm text-[#636270]">Brands</p>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow text-center">
          <p className="text-3xl lg:text-4xl font-bold text-[#029fae] mb-2">99%</p>
          <p className="text-sm text-[#636270]">Satisfaction</p>
        </div>
      </div>
    </div>
  );
};

export default Banner;