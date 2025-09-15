import { useState } from "react";
import { motion } from "motion/react";

const ServicesCard = ({ title, description, icon, index }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      className="relative flex items-start gap-4 p-6 rounded-2xl border border-gray-200 bg-white shadow-md transition"
    >
      {/* border effect */}
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl border-3 border-transparent"
        style={{
          background: `radial-gradient(circle at ${position.x}px ${position.y}px, rgba(59,130,246,0.5), transparent 70%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "destination-out",
          maskComposite: "exclude",
        }}
      ></div>

      <div className="bg-gray-100 rounded-full p-3 flex items-center justify-center">
        <img src={icon} alt={title} className="w-8 h-8" />
      </div>
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-gray-500 mt-2">{description}</p>
      </div>
    </motion.div>
  );
};

export default ServicesCard;
