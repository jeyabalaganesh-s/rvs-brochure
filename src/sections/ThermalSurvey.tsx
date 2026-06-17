import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DroneModel from "./DroneModel";

export default function ThermalSurvey() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative bg-black text-white py-32 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-orange-500 uppercase tracking-[4px] text-sm"
          >
            Thermal Drone Survey
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="
              mt-6
              text-5xl
              lg:text-7xl
              font-light
              leading-tight
            "
          >
            Detect What
            <br />
            Others Miss
          </motion.h2>

          <p className="mt-6 text-gray-400 text-lg max-w-xl mx-auto">
            Advanced infrared imaging for thermal inspection,
            hotspot detection and infrastructure monitoring.
          </p>

        </div>

        {/* Drone */}
        <div className="relative h-[500px] mt-10">
          <DroneModel />
        </div>

        {/* Tags */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">

          {[
            "Solar Inspection",
            "Powerlines",
            "Leak Detection",
            "Asset Monitoring",
          ].map((item) => (
            <div
              key={item}
              className="
                px-5
                py-2
                rounded-full
                border
                border-white/10
                bg-white/[0.02]
                text-sm
                text-gray-300
              "
            >
              {item}
            </div>
          ))}

        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-10">

          <button
            className="
              px-6
              py-3
              rounded-full
              bg-orange-500
              hover:bg-orange-600
              transition
            "
          >
            Request Quote
          </button>

          <button
            onClick={() => setOpen(true)}
            className="
              px-6
              py-3
              rounded-full
              border
              border-white/10
              hover:border-orange-500
              transition
            "
          >
            View Details
          </button>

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
              fixed
              inset-0
              z-50
              bg-black/80
              backdrop-blur-md
              flex
              items-center
              justify-center
              p-6
            "
          >

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="
                max-w-4xl
                w-full
                bg-zinc-900
                border
                border-white/10
                rounded-[32px]
                p-10
              "
            >

              <div className="flex justify-between items-start">

                <div>
                  <p className="text-orange-500 uppercase tracking-[4px] text-xs">
                    Thermal Survey
                  </p>

                  <h3 className="text-4xl font-light mt-4">
                    Thermal Inspection Solutions
                  </h3>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="
                    text-gray-400
                    hover:text-white
                    text-2xl
                  "
                >
                  ×
                </button>

              </div>

              <p className="mt-8 text-gray-400 leading-8">
                Thermal drone surveys use advanced infrared sensors
                to detect temperature variations invisible to the
                human eye. This technology helps identify equipment
                failures, heat loss, electrical faults, water leaks,
                solar panel defects and infrastructure risks before
                they become costly problems.
              </p>

              <div className="grid md:grid-cols-2 gap-5 mt-10">

                {[
                  "Solar Panel Inspection",
                  "Powerline Monitoring",
                  "Water Leakage Detection",
                  "Building Heat Loss Assessment",
                  "Industrial Equipment Inspection",
                  "Environmental Monitoring",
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

              <div className="mt-10 flex gap-4">

                <button
                  className="
                    px-6
                    py-3
                    rounded-full
                    bg-orange-500
                    hover:bg-orange-600
                    transition
                  "
                >
                  Request Survey
                </button>

                <button
                  onClick={() => setOpen(false)}
                  className="
                    px-6
                    py-3
                    rounded-full
                    border
                    border-white/10
                  "
                >
                  Close
                </button>

              </div>

            </motion.div>

          </motion.div>
        )}

      </AnimatePresence>

    </section>
  );
}