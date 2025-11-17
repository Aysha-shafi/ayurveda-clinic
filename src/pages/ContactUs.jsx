import React, { useState } from "react";
import ContactForm from "../components/ContactForm";
import { FiPhone, FiClock, FiMapPin } from "react-icons/fi";
import { TiStarburst } from "react-icons/ti";
import { IoArrowUpOutline } from "react-icons/io5";
import { IoArrowDown } from "react-icons/io5";
import { HiOutlineLocationMarker } from "react-icons/hi";
import { FiPhoneCall } from "react-icons/fi";
import { RiMailSendLine } from "react-icons/ri";
import { TbClockHour4 } from "react-icons/tb";


const stats = [
  { number: "1500+", label: "SATISFIED CLIENTS" },
  { number: "1200+", label: "POSITIVE REVIEWS" },
  { number: "200+", label: "WORKSHOPS HELD" },
  { number: "1800+", label: "THERAPY SESSIONS" },
];




const faqs = [
  {
    question: "How can I schedule an appointment?",
    answer:
      "Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida placerat viverra purus sed ac ultricies sem nulla.",
  },
  {
    question: "Do you accept insurance?",
    answer: "",
  },
  {
    question: "What types of payment do you accept?",
    answer: "",
  },
  {
    question: "Are your services confidential?",
    answer: "",
  },
];

export default function ContactUs() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
      {/* ---------- HERO SECTION ---------- */}
      <section
        className="relative h-[90vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: "url('/contact-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 max-w-3xl px-4">
          <h1 className="text-6xl font-manrope font-semibold mb-4">
            
            Contact Us
          </h1>

                     <div className="w-140 h-[2px] bg-white/70   mb-4"></div>


          <p className="text-lg text-white/80 font-manrope leading-relaxed">
            Odio cras proin proin sit quis fringilla aliquet. Consectetur
            elementum <br />
            viverra egestas egestas nulla ullamcorper varius quam.
          </p>
        </div>
      </section>

      {/* ---------- CONTACT INFO & FORM SECTION ---------- */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-14">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#6BA50F] text-xl">✺</span>
            <span className="tracking-widest font-marcellus text-sm">
              GET IN TOUCH
            </span>
          </div>

          <h2 className="text-5xl font-manrope leading-tight text-gray-900 mb-6">
            We’d Love to Hear
            <br /> From You
          </h2>

          <p className="text-gray-500 font-manrope font-light max-w-md mb-12">
            Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel
            sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida
            placerat viverra purus sed ac ultricies sem nulla.
          </p>

          <div className="space-y-10">
            {/* Phone */}
            <div className="flex items-start gap-4 pb-4 border-b">
              <div className="w-10 h-10 bg-[#6BA50F] rounded-full flex items-center justify-center text-white text-xl">
                <FiPhone />
              </div>
              <div>
                <h4 className="text-lg font-manrope">Phone Number</h4>
                <p className="text-[#909090] font-manrope text-sm">
                  +987 654 3210
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4 pb-4 border-b">
              <div className="w-10 h-10 bg-[#6BA50F] rounded-full flex items-center justify-center text-white text-xl">
                <FiClock />
              </div>
              <div>
                <h4 className="text-lg font-manrope">Business Hours</h4>
                <p className="text-[#909090] font-manrope text-sm">
                  Mon–Fri, 07.00–16.00
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#6BA50F] rounded-full flex items-center justify-center text-white text-xl">
                <FiMapPin />
              </div>
              <div>
                <h4 className="text-lg font-manrope">Address</h4>
                <p className="text-[#909090] font-manrope text-sm">
                  7676 Arden Avenue, Ginashire
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="bg-[#EFF5F0] rounded-3xl p-10">
          <label className="block mb-3 text-gray-700 font-manrope">
            Your Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            className="w-full mb-6 p-4 pl-6 rounded-xl font-manrope text-xs bg-white border border-gray-200 focus:outline-none"
          />

          <label className="block mb-3 font-manrope text-gray-700 font-medium">
            Your Email
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full mb-6  p-4 pl-6 font-manrope text-xs rounded-xl bg-white border border-gray-200 focus:outline-none"
          />

          <label className="block mb-3 font-manrope text-gray-700 font-medium">
            Your Message
          </label>
          <textarea
            placeholder="Enter your message"
            rows="5"
            className="w-full mb-6 p-4 pl-6 font-manrope text-xs rounded-xl bg-white border border-gray-200 focus:outline-none"
          ></textarea>

          <button className="bg-[#D8FF9A] px-10 py-3 rounded-full font-marcellus">
            SEND MESSAGE
          </button>
        </div>
      </section>
      {/* ---------- STATISTICS SECTION ---------- */}


      <section className=" mx-auto pl-40 bg-[#F8F8F8] py-30 grid grid-cols-1 md:grid-cols-2  ">
            <div className="relative">
              <img
                src="/yoga.jpg" 
                alt="Meditation"
                className="rounded-3xl w-110 h-115 object-cover"
              />

              <div className="absolute bottom-2 right-50 w-60 h-60 bg-[#D8FF9A] rounded-tl-full opacity-30"></div>
          <div className="absolute bottom-2 right-50 w-40 h-40 bg-[#D8FF9A] rounded-tl-full opacity-40"></div>
       
             
            </div>
      
            <div className="mr-40">
              <div className="flex items-center space-x-2 mb-4">
                <TiStarburst className="text-[#9AD14B]" size={18} />
                <span className="uppercase tracking-widest  font-marcellus text-sm ">
                  Statistic
                </span>
              </div>
      
              <h2 className="text-4xl md:text-5xl  font-manrope mb-6 leading-snug">
                Mental Health by the <br /> Numbers
              </h2>
      
              <p className="text-gray-500 mb-10 font-manrope font-light leading-relaxed">
                Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel
                sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida
                placerat viverra purus sed ac ultricies sem nulla.
              </p>
      
              <div className="grid grid-cols-2 gap-x-10 gap-y-8">
                {stats.map((item, index) => (
                  <div key={index}>
                    <h3 className="text-3xl md:text-4xl font-marcellus text-gray-900 mb-1">
                      {item.number}
                    </h3>
                    <p className=" tracking-wide font-marcellus text-sm uppercase">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
      

      {/* ---------- FAQ SECTION ---------- */}
      <section className="max-w-7xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16">
        {/* LEFT */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <TiStarburst className="text-[#6BA50F] text-sm" />
            <span className="text-sm font-marcellus tracking-wide">FAQ</span>
          </div>

          <h2 className="text-5xl font-manrope leading-tight font-light mb-10">
            Your Questions <br /> Answered
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i}>
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className={`w-full flex justify-between items-center px-6 py-4 rounded-xl text-left border transition 
                    ${
                      openIndex === i
                        ? "bg-[#F0FFD9] border-transparent"
                        : "bg-[#F8F8F8] border-gray-200"
                    }`}
                >
                  <span className="text-lg font-manrope ">
                    {faq.question}
                  </span>

                  {openIndex === i ? (
                    <IoArrowUpOutline className="text-2xl" />
                  ) : (
                    <IoArrowDown className="text-2xl text-[#6BA50F]" />
                  )}
                </button>

                {openIndex === i && faq.answer && (
                  <p className="mt-4 text-[#909090] font-light ml-3 mr-15 font-manrope text-sm max-w-xl px-2">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <img
            src="/pebbles.jpg"
            alt="Stacked Stones"
            className="w-full h-[600px] object-cover rounded-3xl"
          />

          <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#D8FF9A] rounded-tl-full opacity-30"></div>
          <div className="absolute bottom-0 right-0 w-52 h-52 bg-[#D8FF9A] rounded-tl-full opacity-40"></div>
        </div>
      </section>

       <section className="relative w-full h-[500px] mt-10">
      
      {/* MAP IMAGE */}
      <img
        src="/map.png" 
        alt="Map"
        className="w-[1440px] h-[620px] object-cover"
      />

      {/* CONTACT CARD */}
      <div className="absolute top-32 left-33 bg-[#679F35] text-white p-8 w-[300px] rounded-3xl shadow-lg">

        <h3 className="text-lg font-manrope font-bold mb-6">Contacts</h3>

        {/* Address */}
        <div className="flex font-manrope font-light  items-start gap-3 mb-4">
          <HiOutlineLocationMarker size={20} />
          <p className="text-sm">MindVeda</p>
        </div>

        {/* Phone */}
        <div className="flex font-manrope font-light items-start gap-3 mb-4">
          <FiPhoneCall size={20} />
          <p className="text-sm">010-10928888</p>
        </div>

        {/* Email */}
        <div className="flex font-manrope font-light items-start gap-3 mb-4">
          <RiMailSendLine size={20} />
          <p className="text-sm">mindveda@email.com</p>
        </div>

        {/* Working Hours */}
        <div className="flex items-start font-light gap-3">
          <TbClockHour4 size={20} />
          <div className="text-sm font-manrope ">
            <p>Mon–Fri 08.00–20.00</p>
            <p>Sat 09.00–18.00</p>
            <p>Sun 09.00–18.00</p>
          </div>
        </div>

      </div>

    </section>
    </>
  );
}
