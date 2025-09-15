import React from "react";
import Title from "./Title";
import { teamData } from "../assets/assets";
import { motion } from "motion/react";

const Teams = () => {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-800"
    >
      <Title
        title={"Meet the team"}
        desc={`A passionate team of digital experts dedicated to your
brand’s success.`}
      />
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {teamData.map((member, index) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            viewport={{ once: true }}
            key={index}
            className="flex max-sm:flex-col items-center gap-5
                p-4 rounded-xl border border-gray-100 bg-white
                shadow-xl shadow-gray-100 hover:scale-105 transition-all duration-400"
          >
            <img src={member.image} className="w-12 h-12 rounded-full" alt="" />
            <div className="flex-1">
              <h4 className="font-bold text-sm">{member.name}</h4>
              <h5 className="text-xs opacity-60">{member.title}</h5>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Teams;
