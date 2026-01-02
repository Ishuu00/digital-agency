"use client";
import Image from "next/image";
import { teamData } from "@/assets/assets";

const Teamdata = () => {
  return (
    <section className="p-5 md:p-20 bg-white">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-semibold text-slate-800">
          Meet the team
        </h2>
        <p className="mt-4 text-slate-500 text-[18px]">
          A passionate team of digital experts dedicated to your brand’s
          success.
        </p>
      </div>

      {/* Team grid */}
      <div className="mt-16 max-w-6xl mx-auto px-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {teamData.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-4 p-4 rounded-xl border border-gray-300 bg-white hover:shadow-lg transition-shadow duration-300"
          >
            {/* Avatar */}
            <div className="h-12 w-12 rounded-full overflow-hidden bg-slate-100">
              <Image
                src={member.image}
                alt={member.name}
                className="object-cover h-auto w-auto"
              />
            </div>

            {/* Info */}
            <div>
              <h4 className="text-sm font-semibold text-slate-800">
                {member.name}
              </h4>
              <p className="text-xs text-slate-500">{member.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Teamdata;

