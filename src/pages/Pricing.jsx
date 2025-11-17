import React from "react";
import { TiStarburst } from "react-icons/ti";
import { FaCheckCircle } from "react-icons/fa";
import { GrStar } from "react-icons/gr";
import { GoArrowRight } from "react-icons/go";





const Pricing = () => {
  const plans = [
    {
      name: "Standard Plan",
      price: "$200",
      duration: "/month",
      bg: "bg-[#F8F8F8]",
      features: [
        "Sessions: 4 sessions /month",
        "Duration: 60 minutes",
        "Individual Therapy",
        "Features: Online Resources",
      ],
    },
    {
      name: "Premium Plan",
      price: "$500",
      duration: "/month",
      bg: "bg-[#F0FFD9]",
      features: [
        "Sessions: Unlimited sessions",
        "Duration: 60 minutes",
        "Individual & Group",
        "Features: 24/7 Support",
      ],
    },
    {
      name: "Family Plan",
      price: "$600",
      duration: "/month",
      bg: "bg-[#F8F8F8]",
      features: [
        "Sessions: 8 sessions /month",
        "Duration: 90 minutes",
        "Family & Group",
        "Features: Group Workshops",
      ],
    },
  ];


  const steps = [
    {
      id: 1,
      step: "STEP 1",
      title: "Consultation and Assessment",
      icon: <GrStar className="text-white text-xl" />,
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
      title: (<> Therapeutic <br /> Interventions</>),
      icon: <TiStarburst className="text-white text-sm" />,
    },
    {
      id: 4,
      step: "STEP 4",
      title: "Ongoing Support and Progress",
      icon: <TiStarburst className="text-white text-sm" />,
    },
  ];

  return (

    <div className="bg-white">

      <section className="bg-white">
        {/* Hero Section */}
        <div
          className="relative bg-cover bg-center h-[800px] flex items-center justify-center"
          style={{
            backgroundImage: "url('/pricing-bg.jpg')",
          }}

        >
          <div className="relative text-center text-white px-6">
            <h1 className="text-5xl font-light mb-4">Pricing</h1>
            <div className="w-116 h-[2px] bg-white/70   mb-4"></div>

            <p className="max-w-xl mx-auto font-manrope text-[#FDFDFD]">
              Odio cras proin sit quis fringilla aliquet. Consectetur elementum <br />
              viverra egestas egestas nulla ullamcorper vel.
            </p>
          </div>
        </div>

        {/* Pricing Section */}
        <div className="text-center py-20 px-6 md:px-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <TiStarburst className="text-[#6BA50F] text-lg" />
            <p className="text-sm tracking-widest font-marcellus ml-2 uppercase">
              Pricing Plans
            </p>
          </div>
          <h2 className="text-4xl md:text-5xl font-light text-gray-800 mb-4">
            Affordable Care Packages
          </h2>
          <p className="text-gray-500 font-manrope font-light max-w-3xl mx-auto mb-16">
            Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel
            sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida
            placerat viverra purus sed ac ultrices sem nulla.
          </p>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`${plan.bg} rounded-2xl shadow-md p-10 text-left hover:shadow-lg transition`}
              >
                <h3 className="text-xl font-manrope mb-2">
                  {plan.name}
                </h3>
                <p className="text-[#909090] font-manrope font-light text-sm mb-6">
                  Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor
                  vel
                </p>

                <div className="flex items-end gap-2 mb-6">
                  <h4 className="text-3xl font-manrope text-[#6BA50F]">
                    {plan.price}
                  </h4>
                  <span className="font-manrope font-light text-sm mb-2">
                    {plan.duration}
                  </span>
                </div>


                <p className="font-marcellus  mb-2">
                  Service Included:
                </p>
                <div className="w-70 h-[1px] bg-[#DDEADE] mt-4 mb-6"></div>

                <ul className="space-y-2 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center font-light gap-2 font-manrope text-[#909090]">
                      <FaCheckCircle className="text-[#6BA50F]  text-lg" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-black text-[#B8FF48] py-3 rounded-full font-marcellus hover:bg-gray-800 transition">
                  GET STARTED
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>





      {/* ---------------- OUR VALUE SECTION ---------------- */}
      <section className="bg-[#EFF5F0] py-16 px-6 md:px-20 rounded-3xl">
        <div className="grid md:grid-cols-2 gap-10 items-center mb-24">
          {/* Left Content */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TiStarburst className="text-[#6BA50F] text-sm" />
              <p className="uppercase tracking-wide text-sm font-marcellus ">
                Our Value
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl font-manrope mb-8 leading-snug">
              The MindVeda <br /> Guiding Principles
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { title: "Compassion" },
                { title: "Integrity" },
                { title: "Excellence" },
                { title: "Collaboration" },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="bg-[#6BA50F] p-2 rounded-full">
                    <GrStar className="text-white text-xl" />
                  </div>
                  <div>
                    <h3 className="font-manrope font-medium text-xl">
                      {item.title}
                    </h3>
                    <p className="text-[#909090] mt-5 text-sm font-manrope font-light leading-relaxed">
                      Vulputate bibendum erat morbi interdum diam sit. Eu sit
                      dolor vel sodales sed nibh ut.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <img
              src="/massage.jpg"
              alt="Massage therapy"
              className="rounded-3xl w-[420px] h-[420px] object-cover"
            />
            <div className="absolute bottom-0 left-0 w-60 h-60 bg-[#D8FF9A] rounded-tr-full opacity-30"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#D8FF9A] rounded-tr-full opacity-40"></div>
       



            <div className="absolute top-12 right-124 bg-white rounded-full px-6 py-3 shadow-md flex items-center gap-3">
              <span className="text-4xl  font-marcellus">25+</span>
              <p className="text-xs font-marcellus text-[#909090]">
                Qualified <br /> Professionals
              </p>
            </div>

          </div>
        </div>
      </section>
      {/* ---- WHY CHOOSE US SECTION ---- */}
      <section className="py-22  px-6 md:px-20" >
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left Image */}
          <div className="relative">
            <img
              src="/massage2.jpg"
              alt="Massage session"
              className="rounded-3xl w-[520px] h-[520px] object-cover"
            />

            <div className="absolute bottom-0 right-25 w-60 h-60 bg-[#D8FF9A] rounded-tl-full opacity-30"></div>
          <div className="absolute bottom-0 right-25 w-40 h-40 bg-[#D8FF9A] rounded-tl-full opacity-40"></div>
       
          </div>

          {/* Right Content */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TiStarburst className="text-[#85b96b] text-lg" />
              <p className="uppercase tracking-wide text-sm font-marcellus">
                Why Choose Us
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl  font-manrope mb-6 leading-snug">
              Why Trust Us with <br /> Your Mental Health
            </h2>

            <p className="text-[#909090] font-manrope font-light mb-6">
              Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel <br />
              sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida <br />
              placerat viverra purus sed ac ultricies sem nulla.
            </p>

            <ul className="space-y-3 mb-8 font-manrope">
              {[
                "Expert Team of Professionals",
                "Personalized Treatment Plans",
                "Holistic Approach to Wellness",
                "Comprehensive Range of Services",
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-700">
                  <span className="text-[#6BA50F] ">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <button className="bg-[#1b1b1b] font-marcellus text-[#B8FF48] uppercase px-6 py-3  rounded-full font-medium hover:bg-[#3b3b3b] transition">
              Get Started Today
            </button>
          </div>
        </div>
      </section>
      {/* ---------------- HOW IT WORKS SECTION ---------------- */}



      <section className="bg-[#DDEADE] rounded-[2.5rem] mb-15 py-26 px-6 md:px-16 ">
        {/* Top Section */}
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
              src="/img9.jpg"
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
      {/* ---------------- TESTIMONIALS SECTION ---------------- */}


      <section className="py-16 px-6 md:px-12 max-w-7xl mx-auto">

        <div className="flex items-center justify-between mb-12">
          <h2 className="text-4xl font-manrope font-light"> 
            Real Stories, Real Impact
          </h2>

          <button className="px-6 py-4 bg-black text-[#B8FF48] font-marcellus mr-30 rounded-full text-sm">
            SEE ALL
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-[#D8FF9A] rounded-full flex items-center justify-center text-black">
                ▶
              </div>
              <p className="text-gray-800 font-manrope leading-tight">
                Overcoming Anxiety and<br />Finding Peace
              </p>
            </div>

            <div className="relative">
              <img
                src="/yoga1.jpg"
                className="rounded-2xl  w-[460px] h-[260px] object-cover"
                alt=""
              />

              <div className="absolute bottom-4  left-4 text-white">
                <p className="text-xl font-manrope ml-65">Sarah Johnson</p>
                <p className="text-xs mt-1 mb-3 font-marcellus ml-72 opacity-80">Marketing Manager</p>
              </div>
            </div>

          </div>

          <div className="space-y-6">

            <div className="relative">
              <img
                src="/yoga2.jpg"
                className="rounded-2xl w-[460px] h-[260px] object-cover"
                alt=""
              />

              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-xl font-manrope ml-47">Emily and James Parker</p>
                <p className="text-xs mt-1 mb-3 font-marcellus ml-60 opacity-80">Teacher and Graphic Designer</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-lime-300 rounded-full flex items-center justify-center text-black">
                ▶
              </div>
              <p className="text-gray-800  font-manrope leading-tight">
                Strengthening Our<br />Relationship
              </p>
            </div>

          </div>

        </div>

      </section>
      {/* ---------------- CALL TO ACTION SECTION ---------------- */}

      <section className="relative h-screen bg-[url('/back.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center">
        <div className="absolute"></div>

        <div className="relative z-10 px-6 text-white text-center max-w-4xl mx-auto">


          <p className="text-lg  tracking-widest font-marcellus  uppercase flex items-center justify-center mb-4">
            <TiStarburst className="mr-2 text-xl text-[#6BA50F] pb-1 align-middle"/>
            
            
            START YOUR JOURNEY
          </p>

          <h1 className="text-4xl md:text-6xl leading-tight drop-shadow-lg font-light font-manrope">
            Begin Your Path to Wellness
          </h1>

          <p className="mt-4 text-lg text-white/70 mx-auto font-manrope ">
            Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor vel sodales sed nibh ut. Ac fringilla fames eget a aliquet. Gravida placerat viverra purus sed ac ultricies sem nulla.
          </p>

          <div className="mt-8 flex flex-col items-center  gap-4 justify-center">
            <button className="px-8 py-4 rounded-full bg-[#D8FF9A] text-black font-marcellus  ">
              SCHEDULE A CONSULTATION
            </button>

            <button className="px-8 py-4 rounded-full bg-[#222222] text-[#B8FF48] font-marcellus  border border-white/20">
              CONTACT US
            </button>
          </div>
        </div>
      </section>

      




    </div>





  );
};

export default Pricing;
