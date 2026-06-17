import {
  Phone,
  Mail,
  Globe,
  ArrowRight,
} from "lucide-react";

export default function Contact() {
  return (
    <section className="relative bg-black text-white py-32 overflow-hidden">

      {/* Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/10 blur-[180px]" />

      <div className="max-w-5xl mx-auto px-8">

        <div
          className="
            relative
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-white/[0.02]
            backdrop-blur-xl
            p-12
            lg:p-16
            text-center
          "
        >

          <p className="text-orange-500 uppercase tracking-[4px] text-sm">
            Let's Work Together
          </p>

          <h2 className="mt-6 text-5xl lg:text-7xl font-light leading-tight">
            Ready For Your
            <br />
            Next Survey Project?
          </h2>

          <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
            From Drone Surveys and LiDAR Mapping to GIS
            Intelligence and 3D Modeling, we're ready to
            deliver accurate geospatial solutions.
          </p>

          {/* Contact Info */}
          <div className="grid md:grid-cols-3 gap-6 mt-16">

            <div
              className="
                border
                border-white/10
                rounded-3xl
                p-6
                bg-white/[0.02]
              "
            >
              <Phone
                size={28}
                className="mx-auto text-orange-500"
              />

              <p className="mt-4 text-gray-400 text-sm">
                Call Us
              </p>

              <p className="mt-2 font-medium">
                +91 9600535855
              </p>
            </div>

            <div
              className="
                border
                border-white/10
                rounded-3xl
                p-6
                bg-white/[0.02]
              "
            >
              <Mail
                size={28}
                className="mx-auto text-orange-500"
              />

              <p className="mt-4 text-gray-400 text-sm">
                Email
              </p>

              <p className="mt-2 font-medium">
                helpdesk@rvsls.com
              </p>
            </div>

            <div
              className="
                border
                border-white/10
                rounded-3xl
                p-6
                bg-white/[0.02]
              "
            >
              <Globe
                size={28}
                className="mx-auto text-orange-500"
              />

              <p className="mt-4 text-gray-400 text-sm">
                Website
              </p>

              <p className="mt-2 font-medium">
                rvslandsurveyors.com
              </p>
            </div>

          </div>

          {/* CTA */}
          <div className="mt-12">

            <a
              href="tel:+919600535855"
              className="
                inline-flex
                items-center
                gap-3
                px-8
                py-4
                rounded-full
                bg-orange-500
                hover:bg-orange-600
                transition
              "
            >
              Request Survey Quote
              <ArrowRight size={18} />
            </a>

          </div>

        </div>

      </div>
    </section>
  );
}