"use client";
import Image from "next/image";
import assets from "@/assets/assets";
import { easeOut, motion } from "motion/react";
const Hero = () => {
  return (
    <>
      <div className="w-screen mt-20 bg-[radial-gradient(ellipse_at_right,rgba(59,130,246,0.35)_0%,rgba(219,234,254,0.8)_35%,#ffffff_70%)]  grid place-content-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.5 }}
          viewport={{ once: true }}
          className=" flex mb-8 m-auto items-center rounded-4xl px-0.5 border-2  border-gray-300"
        >
          <div>
            <Image
              src={assets.group_profile}
              alt="group profile"
              className="h-8 w-auto object-contain"
            />
          </div>
          <small>Trusted by 10k+ people</small>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-gray-700 text-3xl font-semibold sm:text-4xl md:text-7xl md:leading-20"
        >
          <h1>
            Turning imagination into <br />
            <span className="bg-linear-to-r from-indigo-400 via-blue-500 to-sky-400 bg-clip-text text-transparent">
              digital
            </span>
            <span> impact</span>
          </h1>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOut, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 mt-8  sm:text-[20px]"
        >
          Creating meaningful connections and turning big ideas into <br />
          interactive digital experiences.
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1 }}
        viewport={{ once: true }}
        className="grid place-content-center-safe"
      >
        <Image
          src={assets.hero_img}
          alt="hero"
          className="p-5 sm:p-7 md:p-10 md:w-6xl h-auto"
        />
      </motion.div>
    </>
  );
};

export default Hero;
