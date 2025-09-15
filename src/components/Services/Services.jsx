import assets from "../../assets/assets";
import Title from "../Title";
import ServicesCard from "./ServicesCard";
import { motion } from "motion/react";
const Services = () => {
  const ServicesData = [
    {
      title: "Advertising",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: assets.ads_icon,
      borderColor: "border-blue-500",
    },
    {
      title: "Content marketing",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage and...",
      icon: assets.marketing_icon,
      borderColor: "border-purple-500",
    },
    {
      title: "Content writing",
      description:
        "We turn bold ideas into powerful digital solutions that connect...",
      icon: assets.content_icon,
      borderColor: "border-pink-400",
    },
    {
      title: "Social media",
      description:
        "We turn bold ideas into powerful digital solutions that connect, engage...",
      icon: assets.social_icon,
      borderColor: "border-gray-400",
    },
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="services"
      className="relative flex flex-col items-center gap-7 px-4 
      sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700"
    >
      <img
        src={assets.bgImage1}
        alt=""
        className="absolute -top-110 -left-70 -z-1"
      />
      <Title
        title="How can we help?"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 w-full max-w-5xl">
        {ServicesData.map((service, index) => (
          <ServicesCard
            key={index}
            title={service.title}
            description={service.description}
            icon={service.icon}
            borderColor={service.borderColor}
            index={index}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Services;
