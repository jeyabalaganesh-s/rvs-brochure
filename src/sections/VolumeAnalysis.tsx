import { useState } from "react";

export default function VolumeAnalysisSection() {
  const [, setOpen] = useState(false);

  return (
    <section className="bg-black text-white py-32">

      <div className="max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <img
            src="/services/volume.jpg"
            className="rounded-[32px] h-[550px] object-cover"
          />

          <div>

            <p className="text-orange-500 uppercase tracking-[4px] text-sm">
              Volume Analysis
            </p>

            <h2 className="mt-6 text-5xl lg:text-7xl font-light">
              Accurate
              <br />
              Earthwork Data
            </h2>

            <p className="mt-6 text-gray-400 text-lg leading-8">
              Calculate stockpile volumes, cut-fill quantities
              and earthwork measurements with precision.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-10">

              <div className="border border-white/10 rounded-2xl p-5">
                Stockpile Analysis
              </div>

              <div className="border border-white/10 rounded-2xl p-5">
                Cut & Fill
              </div>

              <div className="border border-white/10 rounded-2xl p-5">
                Mining Survey
              </div>

              <div className="border border-white/10 rounded-2xl p-5">
                Quarry Monitoring
              </div>

            </div>

            <button
              onClick={() => setOpen(true)}
              className="mt-10 px-6 py-3 bg-orange-500 rounded-full"
            >
              View Details
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}