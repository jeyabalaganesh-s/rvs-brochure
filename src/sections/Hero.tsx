import { motion } from "framer-motion";
import DroneModel from "./DroneModel";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] text-white">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-white/10 blur-[180px]" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/10 blur-[180px]" />

      {/* Background Grid */}
      <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Floor Perspective Grid */}
      <div
        className="
          absolute
          bottom-0
          left-0
          right-0
          h-[350px]
          opacity-20
          bg-[linear-gradient(to_right,#ffffff10_1px,transparent_1px),linear-gradient(to_bottom,#ffffff10_1px,transparent_1px)]
          bg-[size:60px_60px]
          [transform:perspective(900px)_rotateX(75deg)]
          origin-bottom
        "
      />

   

      {/* Center Content */}
      <div className="relative z-20 max-w-7xl mx-auto min-h-screen flex items-center px-8">

        <div className="max-w-4xl">

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="
              uppercase
              tracking-[0.4em]
              text-orange-500
              text-xs
              mb-8
            "
          >
            Advanced GIS & Drone Mapping
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="
              text-[20px]
              md:text-[90px]
              lg:text-[120px]
              font-light
              leading-[0.8]
              tracking-tight
            "
          >
            We Deliver
            <br />
            Precision
            <br />
            Geospatial Data
          </motion.h1>


          <div className="flex gap-4 mt-10">

            <button
              className="
                px-6
                py-3
                bg-orange-500
                hover:bg-orange-600
                rounded-full
                text-sm
                font-medium
                transition
              "
            >
              Explore Services
            </button>

            <button
              className="
                px-6
                py-3
                border
                border-white/10
                hover:border-orange-500
                rounded-full
                text-sm
                transition
              "
            >
              View Projects
            </button>

          </div>

        </div>

      </div>

      {/* Center Drone */}
      <div
        className="
          absolute
          inset-0
          z-10
          pointer-events-auto
        "
      >
        <DroneModel />
      </div>

      {/* Right Side Stats */}
      <div
        className="
          hidden
          lg:flex
          flex-col
          gap-14
          absolute
          right-20
          top-1/2
          -translate-y-1/2
          z-20
        "
      >

        <div>
          <h3 className="text-5xl font-light">
            500+
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            Projects Completed
          </p>
        </div>

        <div>
          <h3 className="text-5xl font-light">
            5cm
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            Survey Accuracy
          </p>
        </div>

        <div>
          <h3 className="text-5xl font-light">
            24hr
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            Fast Delivery
          </p>
        </div>

      </div>

      

    </section>
  );
}