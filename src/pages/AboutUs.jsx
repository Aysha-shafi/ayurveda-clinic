import React from "react";
import { TiStarburst } from "react-icons/ti";
import { IoPlaySharp } from "react-icons/io5";
import { GrStar } from "react-icons/gr";
import { GoArrowRight } from "react-icons/go";
import { LiaLinkedinIn } from "react-icons/lia";




export default function About() {
  const logos = [
    "/img1.png",
    "/img2.png",
    "/img3.png",
    "/img4.png",
    "/img5.png",
  ];

  const timeline = [
    {
      year: "2010",
      title: "Inception of MindVeda",
      desc: "Zenlift was founded in 2010 with a mission to revolutionize mental health care by providing compassionate and personalized services to our community. Our journey began with a vision to create a safe space for individuals to prioritize their mental well-being.",
    },
    {
      year: "2017",
      title: "Expanding Our Services",
      desc: "In 2013, we expanded our offerings to include a comprehensive range of therapy sessions, psychiatric consultations, and mindfulness workshops. This expansion allowed us to better meet the diverse needs of our clients and promote holistic mental wellness.",
    },
    {
      year: "2020",
      title: "Embracing Digital Innovation",
      desc: "In 2020, Zenlift embraced digital innovation by introducing teletherapy services, providing convenient and accessible mental health care to individuals in need. This step forward reflected our commitment to evolving with the times while maintaining our core values of empathy and effectiveness.",
    },
  ];



  const stats = [
    { number: "1500+", label: "SATISFIED CLIENTS" },
    { number: "1200+", label: "POSITIVE REVIEWS" },
    { number: "200+", label: "WORKSHOPS HELD" },
    { number: "1800+", label: "THERAPY SESSIONS" },
  ];


   const steps = [
    {
      id: 1,
      step: "STEP 1",
      title: "Consultation and Assessment",
      icon: <GrStar className="text-white text-lg" />,
    },
    {
      id: 2,
      step: "STEP 2",
      title: (<>Personalized <br /> Treatment Plan</>),
      icon: <TiStarburst className="text-white text-sm" />,
    },
    {
      id: 3,
      step: "STEP 3",
      title:(<> Therapeutic <br /> Interventions</>),
      icon: <TiStarburst className="text-white text-sm" />,
    },
    {
      id: 4,
      step: "STEP 4",
      title: "Ongoing Support and Progress",
      icon: <TiStarburst className="text-white text-sm" />,
    },
  ];


  const teamMembers = [
  {
    name: "Militan Parker",
    role: "Co-Founder",
    image:"/militan.jpg" 
   },
  {
    name: "Renee Wilkinson",
    role: "Clinical Psychologist",
    image:"/renee.jpg" 
   },
  {
    name: "Wilbert Larkin",
    role: "Clinical Psychologist",
    image:"/wibert.jpg" 
   },
];

const cards = [
    {
      title: "Our Comprehensive Services",
      description:
        "Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel sodales sed nibh ut. Ac fringilla fames eget a aliquet.",
      image:'/lm1.jpg'    },
    {
      title: "Our Community Impact",
      description:
        "Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel sodales sed nibh ut. Ac fringilla fames eget a aliquet.",
      image:"/lm2.jpg"    },
  ];




  return (
    <>
      {/* ---------- HERO SECTION ---------- */}
      <section
        className="relative h-[90vh] flex items-center justify-center text-center text-white"
        style={{
          backgroundImage: "url('/about-bg.jpg')", 
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute "></div>

        <div className="relative z-10 max-w-3xl px-4">
          <h1 className="text-6xl font-manrope font-extrabold mb-4">
            About Us
          </h1>
          <div className="w-143 h-[2px] bg-white/70 mx-auto mb-6"></div>
          <p className="text-lg text-white/80 font-manrope leading-relaxed">
            Odio cras proin proin sit quis fringilla aliquet. Consectetur
            elementum <br />
            viverra egestas egestas nulla ullamcorper varius quam.
          </p>
        </div>
      </section>

      {/* ---------- ABOUT DETAILS SECTION ---------- */}
      <section className="max-w-7xl mx-auto px-6 pt-20">
        <div className="flex items-center gap-2 mb-4">
          <TiStarburst className="text-[#679F35]" size={18} />
          <span className="uppercase tracking-wide text-sm text-gray-800 font-marcellus">
            About Us
          </span>
        </div>

        <h2 className="text-5xl md:text-6xl  font-manrope text-gray-900 mb-12 leading-tight">
          Transforming Lives <br /> Through Care
        </h2>

       <div className="grid md:grid-cols-[1.9fr_0.9fr] gap-10 items-start max-w-6xl mx-auto py-12">
  <div className="flex flex-col">
    <div className="flex flex-col md:flex-row items-stretch bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm h-[320px]">
      <div className="md:w-1/2 w-full overflow-hidden">
        <img
          src="/ceo.jpg"
          alt="CEO"
          className="w-80 h-full object-cover rounded-tr-2xl rounded-br-2xl "
        />
      </div>

      <div className="md:w-1/2  p-6 flex flex-col justify-center">
        <h3 className="text-xl font-manrope text-black">
          Welcome Message from Our CEO
        </h3>
        <p className="text-[#909090] font-manrope mt-2 mb-4 text-[15px] leading-relaxed">
          Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel
          sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida
          placerat viverra purus sed ac ultricies sem nulla.
        </p>
        <p className="font-manrope text-black">Joseph Doolenan</p>
        <p className="text-[#6BA50F] text-sm">CEO, Zenlift</p>
      </div>
    </div>
  </div>




          <div className="flex flex-col -mt-60 ">
            <div className="bg-[#F0FFD9] rounded-2xl inline-block px-7 py-5 mb-8  ml-[-40px]">
              <h3 className="text-lg font-manrope font-medium text-xl ">Our Mission</h3>
            </div>

            <div className="space-y-12 ">
              {[
                {
                  title: "Promoting Mental Wellness",
                  desc: "Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel sodales sed nibh ut. Ac fringilla fames eget a aliquet.",
                },
                {
                  title: "Empowering Individuals",
                  desc: "Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel sodales sed nibh ut. Ac fringilla fames eget a aliquet.",
                },
                {
                  title: "Supporting Personal Growth",
                  desc: "Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel sodales sed nibh ut. Ac fringilla fames eget a aliquet.",
                },
              ].map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center gap-2 mb-2">
                    <TiStarburst className="text-[#679F35]" size={18} />
                    <h4 className="text-lg  font-manrope font-medium leading-relaxed">
                      {item.title}
                    </h4>
                  </div>
                  <p className="text-[#909090] font-manrope font-regular">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* ---------- BRANDS SECTION ---------- */}
      <section className="pb-5 bg-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center flex-wrap gap-8 px-6">
        {logos.map((logo, idx) => (
          <img
            key={idx}
            src={logo}
            alt={`Brand logo ${idx + 1}`}
            className="h-22 object-contain "
          />
        ))}
      </div>
    </section>

    {/* ---------- TIMELINE SECTION ---------- */}





    <section className="max-w-6xl mx-auto px-6  pt-20">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-4xl md:text-5xl ml-20 font-manrope font-regular ">
          Our Story
        </h2>
        <button className="bg-[#9FDC5E] text-white mr-30 text-sm font-semibold font-inter px-6 py-4 rounded-full hover:bg-[#7fb53f] transition">
          LEARN MORE
        </button>
      </div>

      <div className="bg-[#EFF5F0] rounded-3xl mt-15 p-8 md:p-12 space-y-8">
        {timeline.map((item, idx) => (
          <div
            key={idx}
            className={`flex flex-col md:flex-row justify-between items-start md:items-center pb-6 ${
              idx !== timeline.length  ? "border-b border-gray-300/50" : ""
            }`}
          >
            <p className="text-2xl md:text-3xl font-manrope  mr-22 mb-19 w-24 ">
              {item.year}
            </p>

            <div className="flex-1 md:px-8">
              <h3 className="text-3xl  font-manrope  mb-2">
                {item.title}
              </h3>
              <p className="text-[#909090] font-manrope text-sm md:text-base leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="mt-4 md:mt-0 flex justify-end  mb-19">
              <div className="bg-[#D8FF9A] p-3 rounded-full hover:bg-[#9AD14B] ml-10 transition cursor-pointer">
                <IoPlaySharp className="text-gray-800" size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

      {/* ---------- STATISTICS SECTION ---------- */}



    <section className=" mx-auto pl-40  py-30 grid grid-cols-1 md:grid-cols-2  ">
      <div className="relative">
        <img
          src="/meditation.jpg" 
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

        <p className="text-gray-500 mb-10 font-manrope leading-relaxed">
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

    {/* ---------- HOW IT WORKS SECTION ---------- */}



    <section className="bg-[#DDEADE] rounded-[2.5rem] mb-15 py-16 px-6 md:px-16 ">
      <div className="grid md:grid-cols-2 items-center gap-10 mb-16 ml-30">
        <div>
          <p className="flex items-center gap-3  uppercase tracking-wide font-marcellus text-sm mb-2">
            <TiStarburst className="text-[#6BA50F]" />
            How it Works
          </p>
          <h2 className="text-4xl font-manrope text-gray-900 mb-4 leading-snug">
            Understanding Our <br />Approach
          </h2>
          <p className="text-gray-500 font-manrope leading-relaxed max-w-md">
            Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel
            sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida
            placerat viverra purus sed ac ultricies sem nulla.
          </p>
        </div>

        <div>
          <img
            src="/therapy.jpg"
            alt="Therapy session"
            className="rounded-2xl w-120 h-[260px] object-cover "
          />
        </div>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {steps.map((item, index) => (
          <React.Fragment key={item.id}>
            <div className="flex flex-col items-center text-center w-[200px]">
              <div className="bg-[#6BA50F] w-12 h-12 flex items-center justify-center rounded-full mb-3">
                {item.icon}
              </div>
              <p className="uppercase font-marcellus text-sm text-gray-400 mb-1">
                {item.step}
              </p>
              <h4 className="font-manrope ">
                {item.title}
              </h4>
            </div>

            {index < steps.length - 1 && (
              <GoArrowRight className=" text-2xl  hidden md:block" />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>

    {/* ---------- TEAM SECTION ---------- */}


    <section className="bg-white py-16 px-6 md:px-16  ">
      <div className="flex  gap-2 mb-4 ml-25">
        <TiStarburst className="text-[#6BA50F] text-lg" />
        <span className="uppercase tracking-widest text-sm  font-marcellus">
          Our Team
        </span>
      </div>

      <h2 className="text-4xl md:text-5xl font-manrope mb-10  ml-25 leading-tight">
        Team of Compassionate <br className="hidden sm:block" /> Experts
      </h2>

     <div className="flex justify-end -mt-33 mr-30 mb-25">
       <button className="bg-[#9FDC5E] text-white px-6 py-4  rounded-full font-inter uppercase shadow hover:bg-lime-600 transition ">
        Join Our Team
      </button>
     </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 p-4"
          >
            <img
              src={member.image}
              alt={member.name}
              className="rounded-2xl w-full h-80 object-cover mb-4"
            />
            <h3 className="text-xl font-manrope ">
              {member.name}
            </h3>
            <p className="text-[#909090] font-marcellus text-sm mb-3">{member.role}</p>
            <div className="flex justify-end -mt-13" >
              <div className="bg-[#6BA50F] hover:bg-lime-600 text-white rounded-full p-2 w-8 h-8 flex  cursor-pointer transition">
                <LiaLinkedinIn size={18} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* ---------- ADDITIONAL INFO CARDS SECTION ---------- */}

    <section className="bg-white py-20 px-6 md:px-16 text-center">
      <h2 className="text-4xl md:text-5xl font-light font-manrope  mb-16">
        Learn More About Us
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
        {cards.map((card, index) => (
          <div key={index} className="text-center">
            <img
              src={card.image}
              alt={card.title}
              className="rounded-2xl w-full h-72 object-cover mb-6 shadow-sm"
            />
            <h3 className="text-xl font-manrope  mb-2">
              {card.title}
            </h3>
            <p className="text-[#909090] font-light font-manrope text-sm mb-6 max-w-md mx-auto">
              {card.description}
            </p>
            <button className="bg-[#679F35] text-sm uppercase font-marcellus text-white px-7 py-4 rounded-full font-light shadow hover:bg-lime-600 transition">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>
 


    </>
  );
}
