import SectionTitle from "../SectionTitle/SectionTitle";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Star, User } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    description: "The quality of my new lounge chair exceeded every expectation. It arrived well-packaged, assembled in minutes, and has become my favourite spot in the house. The craftsmanship is exceptional for the price.",
    name: "Sarah Johnson",
    position: "Interior Designer",
    rating: 5,
  },
  {
    id: 2,
    description: "I was skeptical about buying furniture online but Comforty completely changed my mind. The fabric feels premium, the colour matches the photos perfectly, and delivery was faster than promised.",
    name: "Marcus Thompson",
    position: "Homeowner",
    rating: 5,
  },
  {
    id: 3,
    description: "After three months of daily use my ergonomic desk chair is still as comfortable as day one. My back pain has noticeably improved. I've already recommended Comforty to four colleagues.",
    name: "Priya Mehta",
    position: "Software Engineer",
    rating: 5,
  },
  {
    id: 4,
    description: "Stunning mid-century armchair that looks even better in person than in the photos. The solid wood legs and tight upholstery speak to real quality. Customer support was also incredibly helpful.",
    name: "David O'Brien",
    position: "Architect",
    rating: 5,
  },
];

const Client = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    responsive: [{ breakpoint: 768, settings: { slidesToShow: 1 } }],
  };

  return (
    <div className="lg:container mx-auto">
      <SectionTitle title="What our clients say" mb="mb-11" />
      <div className="slider-container w-full h-full">
        <Slider {...settings}>
          {TESTIMONIALS.map((client) => (
            <div key={client.id} className="p-4">
              <div className="p-8 border border-[#e1e1e3] rounded-2xl h-full bg-white">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(client.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-base mb-6 text-[#636270] font-inter font-normal client_say_description leading-relaxed">
                  "{client.description}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#f0f2f3] rounded-full flex items-center justify-center">
                    <User className="w-6 h-6 text-[#9a9caa]" />
                  </div>
                  <div>
                    <h4 className="text-base text-[#272343] font-inter font-semibold">{client.name}</h4>
                    <p className="text-sm text-[#9a9caa] font-inter">{client.position}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Client;
