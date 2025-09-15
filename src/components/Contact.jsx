import toast from "react-hot-toast";
import assets from "../assets/assets";
import Title from "./Title";
import { motion } from "motion/react";

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "d52ffc03-6f86-41f7-b0a5-aeebfe5b3210");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        toast.success("Thank you for your submission!");
        event.target.reset();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.2 }}
      viewport={{ once: true }}
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 
    lg:px-24 xl:px-40 pt-30 text-gray-700 "
    >
      <Title
        title={"Reach out to us"}
        desc={
          "Ready to grow your brand? Let’s connect and build something exceptional together."
        }
      />
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        onSubmit={onSubmit}
        className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full"
      >
        <div>
          <p className="mb-2 text-sm font-medium">Your name</p>
          <div className="flex p-3 rounded-lg border border-gray-300">
            <img src={assets.person_icon} alt="" />
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 text-sm outline-none"
              name="name"
              required
            />
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Email Id</p>
          <div className="flex p-3 rounded-lg border border-gray-300">
            <img src={assets.email_icon} alt="" />
            <input
              type="email"
              placeholder="Enter your Email"
              className="w-full p-3 text-sm outline-none"
              name="email"
              required
            />
          </div>
        </div>
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Massage</p>
          <textarea
            rows={8}
            placeholder="Enter your message"
            className="w-full 
          p-3 text-sm outline-none rounded-lg border border-gray-300"
            name="message"
            required
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-max flex gap-2 bg-primary text-white 
        text-sm px-10 py-3 rounded-full cursor-pointer hover:scale-105 transition-all"
        >
          Submit <img src={assets.arrow_icon} alt="" className="w-4" />
        </button>
      </motion.form>
    </motion.div>
  );
};

export default Contact;
