import SectionTitle from "../SectionTitle/SectionTitle";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../Context/CartContext";
import { FEATURED_PRODUCTS } from "../../data/products";

const Features = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640,  settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div>
      <div className="lg:container mx-auto">
        <SectionTitle title="Featured Products" mb="mb-11" />
        <div className="slider-container features_slider w-full h-full">
          <Slider {...settings}>
            {FEATURED_PRODUCTS.map((product) => (
              <div key={product.id} className="p-4">
                <div className="feature_image mb-4 relative cursor-pointer" onClick={() => navigate(`/product/${product.id}`)}>
                  <img className="w-full h-full object-cover rounded-lg" src={product.image} alt={product.title} />
                  {product.status && (
                    <div className="absolute top-4 left-4 bg-[#007580] text-white px-2 py-1 rounded-lg">
                      <span className="text-sm font-inter font-normal">{product.status}</span>
                    </div>
                  )}
                </div>
                <div className="feature_content">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base text-[#007580] capitalize font-inter font-normal mb-4 cursor-pointer hover:underline" onClick={() => navigate(`/product/${product.id}`)}>
                      {product.title}
                    </h4>
                    <button onClick={() => addToCart(product)} className="bg-[#007580] h-[44px] w-[44px] rounded-lg flex items-center justify-center hover:bg-[#029fae] transition-colors" aria-label="Add to cart">
                      <ShoppingCart size="1.5rem" color="#fff" />
                    </button>
                  </div>
                  <p className="text-xl flex items-center gap-2 text-[#272343] font-semibold font-inter">
                    ${product.currentPrice ?? product.price}
                    {product.currentPrice && (
                      <span className="text-sm text-[#9a9caa] font-inter font-normal line-through">${product.price}</span>
                    )}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Features;
