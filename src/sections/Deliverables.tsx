import {
  Map,
  Layers,
  Box,
  Database,
  Mountain,
  FileText,
  Globe,
  Cuboid,
} from "lucide-react";

const deliverables = [
  {
    title: "Orthomosaic Maps",
    icon: Map,
  },
  {
    title: "DTM",
    icon: Mountain,
  },
  {
    title: "DSM",
    icon: Layers,
  },
  {
    title: "Contours",
    icon: Globe,
  },
  {
    title: "CAD Drawings",
    icon: FileText,
  },
  {
    title: "3D Models",
    icon: Cuboid,
  },
  {
    title: "Point Clouds",
    icon: Box,
  },
  {
    title: "GIS Database",
    icon: Database,
  },
];

export default function Deliverables() {
  return (
    <section className="relative bg-black text-white py-32 overflow-hidden">

      {/* Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[180px]" />

      <div className="max-w-7xl mx-auto px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">

          <p className="text-orange-500 uppercase tracking-[4px] text-sm">
            Project Deliverables
          </p>

          <h2 className="mt-6 text-5xl lg:text-7xl font-light">
            Everything You Need
          </h2>

          <p className="mt-6 text-gray-400 text-lg">
            Industry-standard outputs ready for engineering,
            planning, GIS and construction workflows.
          </p>

        </div>

        {/* Deliverables Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">

          {deliverables.map((item) => (
            <div
              key={item.title}
              className="
                group
                p-8
                rounded-[28px]
                border
                border-white/10
                bg-white/[0.02]
                hover:border-orange-500/30
                hover:bg-white/[0.04]
                transition-all
                duration-300
              "
            >

              <item.icon
                size={32}
                className="
                  text-orange-500
                  group-hover:scale-110
                  transition
                "
              />

              <h3 className="mt-6 text-lg font-medium">
                {item.title}
              </h3>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}