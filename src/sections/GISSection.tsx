import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function GISSection() {
  const [open, setOpen] = useState(false);

  return (
    <section className="relative bg-black text-white py-32 overflow-hidden">

      {/* Glow */}
      <div className="absolute left-20 top-20 w-80 h-80 bg-orange-500/10 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Image */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="relative"
          >
            <img
              src="/services/gis.jpg"
              alt="GIS Platform"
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

          {/* Content */}
          <div>

            <p className="text-orange-500 uppercase tracking-[4px] text-sm">
              GIS Solutions
            </p>

            <h2 className="mt-6 text-5xl lg:text-7xl font-light leading-tight">
              Spatial
              <br />
              Intelligence
            </h2>

            <p className="mt-6 text-gray-400 text-lg leading-8 max-w-lg">
              Transform survey data into actionable insights
              with Web GIS platforms, asset management,
              utility mapping and spatial analytics.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-10">

              {[
                "Web GIS",
                "Asset Mapping",
                "Utility Mapping",
                "Spatial Database",
                "Land Records",
                "Infrastructure"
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
                Explore GIS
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

        </div>

      </div>

      {/* Details Modal */}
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
                    GIS Solutions
                  </p>

                  <h3 className="text-4xl font-light mt-4">
                    Spatial Intelligence Platform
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
                GIS integrates survey, LiDAR and drone data into
                a centralized platform for visualization,
                analysis and decision-making. Organizations can
                manage assets, utilities, land information and
                infrastructure from a single spatial database.
              </p>

              <div className="grid md:grid-cols-2 gap-5 mt-10">

                {[
                  "Web GIS Platforms",
                  "Asset Management",
                  "Utility Network Mapping",
                  "Land Information Systems",
                  "Spatial Database Design",
                  "Infrastructure Monitoring",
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