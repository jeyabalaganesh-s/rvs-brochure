import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LidarSurvey() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative bg-[#050505] text-white py-32 overflow-hidden">

      {/* Glow */}
      <div className="absolute top-20 right-20 w-80 h-80 bg-orange-500/10 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Content */}
          <div>

            <p className="text-orange-500 uppercase tracking-[4px] text-sm">
              LiDAR Survey
            </p>

            <h2 className="mt-6 text-5xl lg:text-7xl font-light leading-tight">
              Capture Every
              <br />
              Detail
            </h2>

            <p className="mt-6 text-gray-400 text-lg max-w-lg leading-8">
              High-density laser scanning for terrain mapping,
              elevation analysis and engineering-grade
              topographic surveys.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-12">

              <div>
                <h3 className="text-4xl font-light text-orange-500">
                  10M+
                </h3>
                <p className="text-gray-500 text-sm mt-2">
                  Points
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-light text-orange-500">
                  5cm
                </h3>
                <p className="text-gray-500 text-sm mt-2">
                  Accuracy
                </p>
              </div>

              <div>
                <h3 className="text-4xl font-light text-orange-500">
                  3D
                </h3>
                <p className="text-gray-500 text-sm mt-2">
                  Models
                </p>
              </div>

            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-10">

              <button
                className="
                  px-6 py-3
                  rounded-full
                  bg-orange-500
                  hover:bg-orange-600
                  transition
                "
              >
                Request Survey
              </button>

              <button
                onClick={() => setOpen(true)}
                className="
                  px-6 py-3
                  rounded-full
                  border border-white/10
                  hover:border-orange-500
                  transition
                "
              >
                View Details
              </button>

            </div>

          </div>

          {/* Image */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative"
          >
            <img
              src="/services/lidar.jpg"
              alt="LiDAR Survey"
              className="
                w-full
                h-[550px]
                object-cover
                rounded-[32px]
                border
                border-white/10
              "
            />

            <div className="absolute inset-0 rounded-[32px] bg-gradient-to-t from-black/40 to-transparent" />
          </motion.div>

        </div>

      </div>

      {/* Modal */}
      <AnimatePresence>

        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="
              fixed inset-0
              z-50
              bg-black/80
              backdrop-blur-md
              flex items-center justify-center
              p-6
            "
          >

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="
                max-w-4xl
                w-full
                bg-zinc-900
                border border-white/10
                rounded-[32px]
                p-10
              "
            >

              <div className="flex justify-between items-start">

                <div>
                  <p className="text-orange-500 uppercase tracking-[4px] text-xs">
                    LiDAR Survey
                  </p>

                  <h3 className="text-4xl font-light mt-4">
                    Topographic Mapping Solutions
                  </h3>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="text-2xl text-gray-400"
                >
                  ×
                </button>

              </div>

              <p className="mt-8 text-gray-400 leading-8">
                LiDAR technology uses laser pulses to collect
                millions of precise measurements, creating
                highly accurate terrain models and topographic
                maps even in challenging environments.
              </p>

              <div className="grid md:grid-cols-2 gap-5 mt-10">

                {[
                  "Contour Mapping",
                  "Road & Highway Planning",
                  "Railway Corridor Surveys",
                  "Flood Risk Assessment",
                  "Land Development",
                  "Elevation Analysis",
                ].map((item) => (
                  <div
                    key={item}
                    className="
                      p-5
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.02]
                    "
                  >
                    {item}
                  </div>
                ))}

              </div>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </section>
  );
}