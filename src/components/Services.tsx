"use client";
import assets, { teamData } from "@/assets/assets";
import React from "react";
import Image from "next/image";
import { services } from "@/assets/assets";
import { easeOut, motion } from "motion/react";

const Services = () => {
  return (
    <>
      <div className=" p-5 md:p-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl  text-gray-700 font-semibold">
            How can we help?
          </h1>
          <p className="text-[18px] mt-2 text-gray-500">
            From strategy to execution, we craft digital solutions that move
            your business forward.
          </p>
        </div>

        <div>
          <section className="md:py-10">
            <div className="max-w-6xl mx-auto px-4 grid gap-6 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="flex gap-4 p-6 bg-white rounded-2xl border-0 shadow-sm hover:shadow-lg transition-shadow"
                >
                  {/* Icon */}
                  <div className="h-14 w-auto flex items-center justify-center rounded-full bg-slate-100 text-2xl">
                    <Image src={service.icon} alt="icons" />
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-slate-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Services;
