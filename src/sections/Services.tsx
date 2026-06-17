import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";

const services = [
  {
    title: "LiDAR Mapping",
    image: "/services/lidar.jpg",
    description:
      "High-accuracy terrain mapping and point cloud processing.",
  },
  {
    title: "Drone Survey",
    image: "/services/drone.jpg",
    description:
      "Fast aerial surveying for infrastructure projects.",
  },
  {
    title: "Thermal Inspection",
    image: "/services/thermal.jpg",
    description:
      "Heat detection and industrial inspections.",
  },
  {
    title: "GIS Solutions",
    image: "/services/gis.jpg",
    description:
      "Spatial intelligence and asset management.",
  },
  {
    title: "3D Modeling",
    image: "/services/model.jpg",
    description:
      "Digital twins and terrain visualization.",
  },
  {
    title: "Volume Analysis",
    image: "/services/volume.jpg",
    description:
      "Cut-fill and stockpile calculations.",
  },
];

export default function Services() {
  const [active, setActive] = useState(services[0]);

  return (
    <section className="bg-black py-24 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <span className="text-orange-500 uppercase tracking-[4px] text-sm">
            Our Services
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Survey Solutions
          </h2>
        </div>

        <Swiper
          modules={[EffectCoverflow, Autoplay]}
          effect="coverflow"
          centeredSlides
          loop
          grabCursor
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 180,
            modifier: 2,
            scale: 0.9,
            slideShadows: false,
          }}
          breakpoints={{
            320: { slidesPerView: 1.2 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
          onSlideChange={(swiper) =>
            setActive(services[swiper.realIndex])
          }
        >
          {services.map((service) => (
            <SwiperSlide key={service.title}>
              <div className="relative h-[450px] rounded-3xl overflow-hidden border border-white/10">

                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute bottom-0 p-8">
                  <h3 className="text-3xl font-bold">
                    {service.title}
                  </h3>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Details Panel */}

        <div className="mt-14 max-w-4xl mx-auto text-center">

          <h3 className="text-3xl font-bold text-orange-500">
            {active.title}
          </h3>

          <p className="mt-5 text-gray-400 text-lg leading-8">
            {active.description}
          </p>

          <button className="mt-8 px-8 py-3 rounded-full bg-orange-500 hover:bg-orange-600 transition">
            Learn More
          </button>

        </div>

      </div>
    </section>
  );
}