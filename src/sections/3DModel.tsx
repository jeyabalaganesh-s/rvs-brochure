import { useEffect, useState } from "react";

export default function ModelingSection() {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  function setOpen(value: boolean): void {
    setIsOpen(value);
  }

  return (
    <section className="bg-black text-white py-32">
      <div className="max-w-7xl mx-auto px-8">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          <div>
            <p className="text-orange-500 uppercase tracking-[4px] text-sm">
              3D Modeling
            </p>

            <h2 className="mt-6 text-5xl lg:text-7xl font-light">
              Digital
              <br />
              Twin Creation
            </h2>

            <p className="mt-6 text-gray-400 text-lg leading-8">
              High-resolution 3D models generated from drone
              imagery and LiDAR point clouds.
            </p>

            <button
              onClick={() => setOpen(true)}
              className="mt-10 px-6 py-3 bg-orange-500 rounded-full"
            >
              View Details
            </button>
          </div>

          <img
            src="/services/model.jpg"
            className="rounded-[32px] h-[550px] object-cover"
          />
        </div>

      </div>
    </section>
  );
}