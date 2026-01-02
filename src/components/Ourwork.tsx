"use client";
import Image from "next/image";
import { projects } from "@/assets/assets";

const Projects = () => {
  return (
    <section className="p-5">
      <div className="text-center">
        <h1 className="text-4xl md:text-5xl text-gray-700 font-semibold">
          Our latest work
        </h1>
        <p className="text-[18px] my-5 text-gray-500">
          From strategy to execution, we craft digital solutions that move your
          business forward.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 grid gap-10 md:grid-cols-3">
        {projects.map((item) => (
          <div key={item.id} className="group">
            {/* Image card */}
            <div
              className="rounded-2xl bg-slate-100 p-4 transition-transform duration-300 group-hover:-translate-y-2"
            >
              <Image src={item.image} alt={item.title} className="rounded-xl" />
            </div>

            {/* Text */}
            <h3 className="mt-6 text-lg font-semibold text-slate-800">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
