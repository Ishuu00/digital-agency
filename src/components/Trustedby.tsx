"use client";
import React from "react";
import Image from "next/image";
import assets, { company_logos } from "@/assets/assets";
import { easeOut, motion } from "motion/react";

const Trustedby = () => {
  return (
    <div className="relative p-10">
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="text-center font-semibold text-gray-700 mt-8  sm:text-[18px]"
      >
        Trusted by Leading Companies
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="flex flex-wrap gap-5 p-5 lg:mt-10  justify-center-safe"
      >
        {company_logos.map((item, id) => (
          <Image
            src={item}
            alt="brands"
            key={id}
            width={96}
            height={48}
            className="w-20 sm:w-24 md:w-28 lg:w-32 object-contain"
          />
        ))}
      </motion.div>
      <div className=" absolute -top-50 right-0 -z-100">
        <Image src={assets.bgImage2} alt="bg" className="h-dvh w-dvw" />
      </div>
    </div>
  );
};

export default Trustedby;
