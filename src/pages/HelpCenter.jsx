import React from 'react'
import { TiStarburst } from "react-icons/ti";
import { IoArrowDown, IoArrowUpOutline } from "react-icons/io5";
import { useState } from "react";
import { PiQuestionMark } from "react-icons/pi";
import { LuPhone, LuClock3, LuMapPin } from "react-icons/lu";
import { IoArrowDownOutline } from "react-icons/io5";




export default function HelpCenter() {
  const [openIndex, setOpenIndex] = useState(0);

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

const cards = [
    {
      title: "How to Schedule an Appointment",
      desc: "Id nisl lacus penatibu s bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    },
    {
      title: "Services Offered at MindVeda",
      desc: "Id nisl lacus penatibu s bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    },
    {
      title: "Understanding Mental Health Conditions",
      desc: "Id nisl lacus penatibu s bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    },
  ];
const sections = [
    {
      title: "Therapy Sessions",
      items: [
        "What types of therapy do you offer?",
        "How long does each therapy session last?",
      ],
    },
    {
      title: "Psychiatric Consultations",
      items: [
        "What happens during a psychiatric consultation?",
        "Do I need a referral for a psychiatric consultation?",
      ],
    },
    {
      title: "Mindfulness Workshops",
      items: [
        "What should I bring to a mindfulness workshop?",
        "Do I need prior experience in meditation to attend the workshops?",
      ],
    },
    {
      title: "Teletherapy Services",
      items: [
        "How do teletherapy sessions work?",
        "Are teletherapy sessions as effective as in-person sessions?",
      ],
    },
  ];





  return (
    <div>
      {/* ---------- HERO SECTION ---------- */}
      <section
        className="relative h-[90vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: "url('/help-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="relative z-10 max-w-3xl px-4">
          <h1 className="text-6xl font-manrope font-semibold mb-4">
            
            Help Center
          </h1>

                     <div className="w-140 h-[2px] bg-white/70   mb-4"></div>


          <p className="text-lg text-white/80 font-manrope leading-relaxed">
            Odio cras proin proin sit quis fringilla aliquet. Consectetur
            elementum <br />
            viverra egestas egestas nulla ullamcorper varius quam.
          </p>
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
                  src="/helpfag.jpg"
                  alt="Stacked Stones"
                  className="w-full h-[600px] object-cover rounded-3xl"
                />
      
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#D8FF9A] rounded-tl-full opacity-30"></div>
                <div className="absolute bottom-0 right-0 w-52 h-52 bg-[#D8FF9A] rounded-tl-full opacity-40"></div>
              </div>
            </section>
      {/* ---------- HELP TOPICS CARDS SECTION ---------- */}

            <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-[#F8F8F8] p-10 rounded-3xl shadow-sm hover:shadow-md transition-all"
          >
            {/* Icon */}
            <div className="w-14 h-14 rounded-full bg-[#6BA50F] flex items-center justify-center mb-6">
              <PiQuestionMark className="text-white text-2xl" />
            </div>

            {/* Title */}
            <h3 className="text-2xl font-manrope mb-4 text-gray-900 leading-snug">
              {card.title}
            </h3>

            {/* Description */}
            <p className="text-[#909090] font-manrope font-light leading-relaxed text-sm">
              {card.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
      {/* ---------- CONTACT INFO SECTION ---------- */}

     <section className="py-16 px-6">
      <div className="bg-[#EFF5F0] rounded-[40px] p-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* LEFT SIDE */}
          <div>
          
            <div className="flex items-center gap-2 mb-6">
              <TiStarburst className="text-[#6FA236]" size={20} />
              <span className="tracking-widest font-marcellus text-sm">
                GET IN TOUCH
              </span>
            </div>

            {/* Title */}
            <h2 className="text-5xl font-manrope leading-tight mb-6">
              We’d Love to Hear <br /> From You
            </h2>

            {/* Description */}
            <p className="font-manrope font-light leading-relaxed max-w-lg">
              Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel
              sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida <br />
              placerat viverra purus sed ac ultricies sem nulla.
            </p>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-10">

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#6FA236] flex items-center justify-center">
                <LuPhone className="text-white" size={22} />
              </div>
              <div className="flex-1 border-b border-gray-200 pb-6">
                <h4 className="text-xl font-manrope ">
                  Phone Number
                </h4>
                <p className="text-[#909090] font-manrope font-light mt-1">+987 654 3210</p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#6FA236] flex items-center justify-center">
                <LuClock3 className="text-white" size={22} />
              </div>
              <div className="flex-1 border-b border-gray-200 pb-6">
                <h4 className="text-xl font-manrope">
                  Business Hours
                </h4>
                <p className="text-[#909090] font-manrope font-light mt-1">Mon-Fri, 07.00–16.00</p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-[#6FA236] flex items-center justify-center">
                <LuMapPin className="text-white" size={22} />
              </div>
              <div className="">
                <h4 className="text-xl font-manrope">Address</h4>
                <p className="text-[#909090] font-manrope font-light mt-1">
                  7676 Arden Avenue, Ginashire
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
      {/* ---------- ADDITIONAL FAQ SECTIONS ---------- */}

    <section className="py-16 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">

        {sections.map((section, index) => (
          <div key={index}>
           
            <h2 className="text-2xl font-manrope mb-8">{section.title}</h2>

            {/* FAQ Items */}
            <div className="space-y-4">
              {section.items.map((q, i) => (
                <div
                  key={i}
                  className="bg-[#F5F6F4] rounded-xl py-4 px-6 flex items-center justify-between shadow-sm"
                >
                  <span className="text-gray-800">{q}</span>
                  <IoArrowDownOutline className=" text-[#6BA50F] font-bold" size={20} />
                </div>
              ))}
            </div>
          </div>
        ))}

      </div>
    </section>
      
      
    </div>
  )
}


