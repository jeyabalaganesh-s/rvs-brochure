import DroneModel from "./DroneModel";

export default function DroneSurveySection() {
  return (
    <section className="bg-black text-white py-32">

      <div className="max-w-7xl mx-auto px-8 text-center">

        <p className="text-orange-500 uppercase tracking-[4px] text-sm">
          Drone Survey
        </p>

        <h2 className="mt-6 text-5xl lg:text-7xl font-light">
          Survey From
          <br />
          Above
        </h2>

        <p className="mt-6 max-w-xl mx-auto text-gray-400">
          Rapid aerial surveying with engineering-grade
          accuracy and fast project delivery.
        </p>

        <div className="h-[500px] mt-10">
          <DroneModel />
        </div>

        <div className="flex justify-center gap-4 mt-4 flex-wrap">

          {[
            "Construction",
            "Mining",
            "Road Projects",
            "Land Development"
          ].map((item) => (
            <div
              key={item}
              className="
                px-5 py-2
                rounded-full
                border border-white/10
              "
            >
              {item}
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}