import React from "react";
import { PiPackageThin } from "react-icons/pi";
import { BsShieldCheck } from "react-icons/bs";
import { IoChatbubbleOutline } from "react-icons/io5";
import { PiFlowerLight } from "react-icons/pi";
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { TiStarburst } from "react-icons/ti";
import { BsChatTextFill } from "react-icons/bs";
import {Link} from 'react-router-dom';
import { IoPlaySharp } from "react-icons/io5";



import Footer from "../components/Footer";





export default function HeroSection() {

  const categories = [
    {
      title: "SkinCare Products",
      image: "/skin.jpg",
    },
    {
      title: "HairCare Products",
      image: "/hair.jpg",
    },
    {
      title: "Mother & BabyCare Products",
      image: "/mother.jpg",
    },
    {
      title: "HealthCare Products",
      image: "/health.jpg",
    },
  ];



  const features = [
    { icon: <PiPackageThin className="text-green-700 w-10 h-10" />, text: (<> Free Shipping <br /> & Returns </>) },
    { icon: <BsShieldCheck className="text-green-700 w-8 h-8" />, text: (<> Secure <br />Payment</>) },
    { icon: <IoChatbubbleOutline className="text-green-700 w-8 h-8" />, text: (<> Top <br /> Customer</>) },
    { icon: <PiFlowerLight className="text-green-700 w-8 h-8" />, text: (<> Real Organic <br />Herbal</>) },
  ];

  const products = [
    {
      title: (<>Amrit Kalash <br />Ambrosia Tablets</>),
      desc: (<>Maharishi Amrit Kalash <br /> Ambrosia Tablets is a <br /> revolutionary formulation.</>),
      image: "/amrit.png",
    },
    {
      title: (<>Murivenna Ayurvedic <br /> Oil </>),
      desc: (<>Our team of highly skilled and <br /> compassionate dentists has <br /> decades of combined experience.</>),
      image: "/muri.png",
    },
    {
      title: (<>Ayurvedic Weight <br /> Loss Supplements</>),
      desc: (<>We prioritize open <br /> communication and patient <br /> education, ensuring.</>),
      image: "/ayurvedic.png",
    },
    {
      title: (<>Authentic Ayurvedic <br /> Online,</>),
      desc: (<>From routine check-ups to <br /> advanced cosmetic and <br />restorative procedures.</>),
      image: "/authentic.png",
    },
  ];
  const testimonials = {
    quote: "The latest equipment, high-precision digital technologies and the best achievements of modern world medicine have allowed us to create a completely new, unprecedented level of painlessness, safety and comfort for patients.",
    author: "Dr.Irina Petrova",
    rating: 5, 
    authorImage: '/irina.png', 
  };



  const avatarImages = [
    '/a1.jpg',
    '/a2.png',
    '/a3.jpg',
    '/a4.png',
    '/a5.jpg',
    '/a6.png',
    '/a7.jpg',
    '/a8.png',
    '/a9.jpg',
    '/a10.png',
    '/a11.jpg'


  ];

  return (
    <>
      {/* ---------------- HERO SECTION ---------------- */}
      <section className="relative h-screen bg-[url('/bg.png')] bg-cover bg-center bg-no-repeat flex items-center justify-start">
  <div className="absolute "></div>

  <div className="relative z-10 px-6 md:pl-24 text-white font-manrope font-semibold text-left max-w-3xl">
    <h1 className="text-4xl md:text-6xl leading-tight drop-shadow-lg font-heading">
      Your Path to <br /> Mental Wellness <br /> Starts Here
    </h1>

    <div className="mt-6 w-full h-[2px] bg-white/60"></div>

    <p className="mt-4 text-lg text-white/80 max-w-2xl font-manrope leading-relaxed">
      Experience natural healing and holistic wellness at our Ayurvedic <br /> Clinic — 
      where traditional therapies meet modern care for a healthier,<br /> balanced life.
    </p>

    <div className="mt-8 flex flex-col sm:flex-row gap-4">
      <button className="px-6 py-4 rounded-full bg-[#D8FF9A] text-black font-marcellus transition hover:bg-[#BEE39C]">
        LEARN MORE
      </button>
    </div>



   
  </div>
  <div className="flex items-center gap-1 mb-85 ml-90">
        <div className="w-[50px] h-[50px] rounded-full border-[2px] border-white overflow-hidden">
          <img
            src="/med.jpg"
            alt="Person meditating"
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-white text-sm font-manrope font-light tracking-wide">
          Watch Our Story
        </h2>

        
              <div className="bg-[#D8FF9A] p-2 rounded-full hover:bg-[#9AD14B] ml-10 transition cursor-pointer">
                <IoPlaySharp className="text-gray-800" size={10} />
              </div>
            
      </div>
</section>

      
    
      
    

<div className="absolute bottom-8 right-8 z-20"> 
  <Link 
          to="/helpcenter"
    className="
      flex items-center justify-center
      px-4 py-3 
      mr-2 mb-2
      bg-[#679F35]
      text-white 
      font-semibold 
      text-xl 
      rounded-xl 
      shadow-xl 
      hover:bg-green-700 
      transition duration-150 
      focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50
    "
  >
    <BsChatTextFill className="w-8 h-8 mr-3" /> 
    
    Help Center
  </Link>
</div>

      {/* ---------------- SCROLLING BRAND SECTION ---------------- */}
<section className="bg-[#B7D098] py-5 flex justify-center items-center gap-16">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex items-center space-x-3">
          <img
            src="/logo.png"
            alt="MindVeda Logo"
            className="w-15 h-15 object-contain"
          />
          <span
            className="text-3xl font-[Marcellus]"
            style={{ color: "rgba(103, 159, 53, 0.5)" }}
          >
            MindVeda
          </span>
        </div>
      ))}
    </section>





      {/* ---------------- MASSAGE THERAPIES SECTION ---------------- */}
      <section className="flex flex-col md:flex-row items-center justify-center gap-12  py-20 bg-white">
        <div className="flex flex-col gap-6">
          <div className="relative rounded-[30px] overflow-hidden w-64 h-70 shadow-md">
            <img
              src="/1.jpg"
              alt="Back Massage"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-10 right-10  text-white border border-white text-center text-sm rounded-full py-1 ">
              Back Massage
            </div>
          </div>

          <div className="relative rounded-[30px] overflow-hidden w-64 h-60 shadow-md">
            <img
              src="/3.avif"
              alt="Aroma Therapy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="relative flex flex-col items-center">
          <div className="relative rounded-[30px] mb-20 overflow-hidden w-64 h-30 translate-y-10 opacity-90 shadow-md">
            <img
              src="/4.png"
              alt="Scrub Therapy"
              className="w-full h-full "
            />
          </div>

          <div className="relative rounded-[30px]  overflow-hidden w-64 h-70 z-10 -translate-y-8 shadow-lg">
            <img
              src="face.jpg"
              alt="Head Massage"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-10 right-10  border border-white text-white text-center text-sm rounded-full py-1 font-body">
              Head Massage
            </div>
          </div>

          <div className="relative mt-10 rounded-[30px] overflow-hidden w-64 h-30 -translate-y-14 opacity-90 shadow-md">
            <img
              src="/6.jpg"
              alt="Leaf Decor"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text Section */}
        <div className="max-w-xl text-center mb-23 md:text-left">
          <h2 className="text-3xl md:text-4xl font-lato italic text-[#39764D] leading-snug">
            Authentic Ayurvedic <br /> Massage Therapies...
          </h2>

          <p className="mt-4 text-[#557632] text-lg font-lato leading-[2]">
            Rejuvenate your mind, body, and soul with the healing <br /> touch of Ayurveda.
            Our traditional therapies use pure <br /> herbal oils and age-old techniques to
            restore balance, <br /> relieve stress, and promote natural wellness. 🌿
          </p>

          <div className="flex flex-wrap gap-4 justify-center mt-16 md:justify-start">
            <button className="px-6 py-3 rounded-full bg-[#39764D] text-white font-lato">
              Make Appointment
            </button>
            <button className="px-9 py-3 rounded-full border border-black text-black font-lato ">
              Learn More..
            </button>
          </div>
        </div>
      </section>
      {/* ---------------- AYURVEDIC TREATMENTS SECTION ---------------- */}
      <section className="bg-[#F4FEE1] py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading text-[#679F35] font-bold">
              Best Ayurvedic Treatment
            </h2>
            <button className="px-6 py-3 rounded-full bg-[#679F35] text-white text-sm font-medium flex items-center gap-2 hover:bg-green-800 transition">
              Make An Appointment
              <span className="text-lg">↗</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* CARD 1 */}
            <div className="bg-white rounded-3xl shadow-sm w-70 p-6 hover:shadow-lg transition flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-[#EAF2FF] p-2 rounded-md flex items-center justify-center w-8 h-8">
                    <img src="/tooth.png" alt="Tooth icon" width={100} height={110} />

                  </div>

                  <h3 className="font-bold text-[#598527]">Stress Management</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  Find balance and calm with effective stress management techniques —
                  <span className="text-[#2652A5] cursor-pointer">More</span>
                </p>
                <img
                  src="/stress.jpg"
                  alt="Stress Management"
                  className="w-full h-52 object-cover rounded-2xl"
                />
              </div>
              <a
                href="#"
                className="mt-4 inline-block text-sm text-[#2652A5] font-medium hover:underline"
              >
                Make An Appointment ↗
              </a>
            </div>

            {/* CARD 2 */}
            <div className="bg-white rounded-3xl shadow-sm p-6 w-70 hover:shadow-lg transition flex flex-col  justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-[#EAF2FF] p-2 rounded-md flex items-center justify-center w-8 h-8">
                    <img src="/tooth.png" alt="Tooth icon" width={100} height={110} />

                  </div>
                  <h3 className="font-bold text-[#598527]">Weight Management</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  Achieve a healthy balance through proper diet, exercise, and
                  lifestyle habits
                  <span className="text-[#2652A5] cursor-pointer"> More</span>
                </p>
                <img
                  src="/weight.jpg"
                  alt="Weight Management"
                  className="w-full h-52 object-cover rounded-2xl"
                />
              </div>
              <a
                href="#"
                className="mt-4 inline-block text-sm text-[#2652A5] font-medium hover:underline"
              >
                Make An Appointment ↗
              </a>
            </div>

            {/* CARD 3 */}
            <div className="bg-white rounded-3xl shadow-sm p-6 w-70 hover:shadow-lg transition flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-[#EAF2FF] p-2 rounded-md flex items-center justify-center w-8 h-8">
                    <img src="/tooth1.png" alt="Tooth icon" width={100} height={110} />

                  </div>
                  <h3 className="font-bold text-[#598527]">Postnatal Care</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  omprehensive care for mothers after child birth to ensure nourishment,
                  and<span className="text-[#2652A5] cursor-pointer"> More</span>
                </p>
                <img
                  src="/post.jpg"
                  alt="Postnatal Care"
                  className="w-full h-52 object-cover rounded-2xl"
                />
              </div>
              <a
                href="#"
                className="mt-4 inline-block text-sm text-[#2652A5] font-medium hover:underline"
              >
                Make An Appointment ↗
              </a>
            </div>

            {/* CARD 4 */}
            <div className="bg-white rounded-3xl shadow-sm p-6 w-70  transition flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-blue-100  rounded-md">
                    <img src="/tooth1.png" alt="icon" className="w-5 h-5" />
                  </div>
                  <div className="flex items-baseline gap-1">
                    <h3 className="font-bold text-[#598527]">Panchakarma</h3>
                    <span className="text-[#598527] font-semibold text-sm">Detoxification</span>
                  </div>
                </div>
                <p className="text-gray-400 text-sm mb-4">
                  Ancient Ayurvedic cleansing therapy that detoxifies the body
                  <span className="text-[#2652A5] cursor-pointer"> More</span>
                </p>
                <img
                  src="/panch.jpg"
                  alt="Panchakarma Detoxification"
                  className="w-full h-52 object-cover rounded-2xl"
                />
              </div>
              <a
                href="#"
                className="mt-4 inline-block text-sm text-[#2652A5] font-medium hover:underline"
              >
                Make An Appointment ↗
              </a>
            </div>
          </div>
        </div>

      </section>
      <section className="relative h-screen bg-[url('/bg2.jpg')] bg-cover bg-center bg-no-repeat flex items-center justify-center">
        <div className="absolute"></div>

        <div className="relative z-10 px-6 text-white text-center max-w-4xl mx-auto">


          <p className="text-lg  tracking-widest font-marcellus  uppercase flex items-center justify-center mb-4">
            <TiStarburst className="mr-2 text-xl text-[#6BA50F] pb-1 align-middle"/>
                          
                       
            START YOUR JOURNEY
          </p>

          <h1 className="text-4xl md:text-6xl leading-tight drop-shadow-lg font-heading font-bold">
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

      <div className="min-h-screen bg-[#F4FEE1] flex justify-center items-center  p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full">
          {categories.map((cat, index) => (
            <div
              key={index}
              className={`relative rounded-2xl overflow-hidden group shadow-md hover:shadow-xl transition-all duration-300 ${index === 1 || index === 3 ? "lg:translate-y-25" : ""
                }`}
            >
              <img
                src={cat.image}
                alt={cat.title}
                className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex flex-col justify-end p-6">
                <span className="text-[#6CFF00] text-sm font-semibold">Shop Now</span>
                <h3 className="text-white text-lg font-semibold">{cat.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className=" py-5 px-8 flex flex-col items-center">
        {/* Heading */}
        <div className="text-center max-w-3xl">
          <p className="text-[#679F35] text-lg font-lato tracking-wide">ABOUT US</p>
          <h2 className="text-3xl font-marcellus text-[#557632] mt-2 mb-4">
            About mindveda
          </h2>
          <p className="text-[#557632] text-lg text-left font-kotta-one  leading-relaxed">
            Mind Veda Ayurvedic Clinic offers authentic Ayurvedic healing rooted in traditional wisdom and holistic care.
            Located in Kerala, we focus on restoring balance to body, mind, and spirit through personalized treatments,
            natural therapies, and expert guidance. Our experienced doctors therapists provide customized care for stress,
            lifestyle disorders, and overall wellness.
          </p>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center mt-10">
          {features.map((item, i) => (
            <div key={i} className="flex items-center ml-12 justify-center">
              <div className="text-4xl text-[#557632] mr-3" >{item.icon}</div>
              <p className="text-[#557632] font-lato text-base font-medium leading-tight text-left">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10  items-center max-w-7xl w-full mx-auto">
          {/* Left image box */}
          <div className="relative rounded-3xl overflow-hidden h-full">
            <img
              src="/fav.jpg"
              alt="Turmeric"
              className="w-full h-200 object-cover"
            />

            <div className="absolute inset-0 flex flex-col p-6 
                    bg-gradient-to-t from-black/50 via-transparent to-transparent">

              <div className="relative w-full mb-auto"> 
                <button
                  className="bg-[#619448] text-white 
                         px-8 py-3 md:py-4 
                         text-base font-semibold 
                         rounded-[60%_40%_70%_30%_/_30%_70%_30%_70%] 
                         flex items-center space-x-2 
                         hover:bg-[#52823c] transition duration-200 
                         -mt-5 -ml-5"
                >
                  <span>See All</span>
                  <svg  className="w-5 h-5"></svg>
                </button>
              </div>

              <div className="  mb-110 bg-white rounded-3xl w-80 pl-6 font-kotta-one pt-4 py-2 ml-80 pr-2"> 
                <p className="  text-2xl mb-1  text-[#679F35]">
                  Our Favorite      <span className="ml-16"> 🍀</span>
                </p>
                <p className="font-kotta-one text-xl md:text-2xl font-light text-[#39764D]">
                  This Season Products
                </p>
              </div>

              <div className="text-white">
                <button className="bg-white text-[#679F35] text-lg px-5 rounded-2xl text-left ml-115 py-4 w-40 font-kotta-one mb-3">
                  Explore Now
                </button>
                <p className="font-playwrite text-xl text-[#557632] mb-25 ml-10 leading-tight">
                  The herbal choice is a <br />
                  <span className=" text-[#557632]">Healthy choice.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Product Cards */}

          <div className="grid grid-cols-1 w-120 sm:grid-cols-2 gap-6">
            {products.map((prod, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition-all duration-300"
              >
                <img
                  src={prod.image}
                  alt={prod.title}
                  className="w-full h-[190px] object-cover mb-4"
                />
                <h3 className="text-[#1F2937] font-bold mb-2">
                  {prod.title}
                </h3>
                <p className="text-[#9CA3AF] text-sm">{prod.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ---------------- TESTIMONIAL SECTION ---------------- */}


      <section className="relative py-16 md:py-24 bg-[#9FDC5E] rounded-[40px] md:rounded-[60px] mx-auto max-w-7xl w-full  px-6 md:px-12 mt-20">
        <div className="absolute left-35 bottom-44 w-[130px] h-[280px] bg-[#679F35] rounded-bl-[60px] rounded-tr-[60px]  -translate-x-1/4 translate-y-1/4 hidden lg:block"></div>
        <div className="absolute left-80 top-135 w-[160px] h-[100px] bg-[#679F35] rounded-tl-[50px] rounded-br-[40px] -translate-x-1/3 -translate-y-1/2 hidden lg:block"></div>


        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div className="relative h-[400px] lg:h-[500px] flex items-center justify-center">
            <img
              src={avatarImages[0]}
              alt="Central Avatar"
              className="absolute w-24 h-24 rounded-full object-cover shadow-lg"
              style={{ top: '15%', left: '2%' }} 
            />
            
            <img src={avatarImages[1]} alt="Avatar" className="absolute w-24 h-24 rounded-full object-cover shadow-md" style={{ top: '1%', left: '20%' }} />
            <img src={avatarImages[2]} alt="Avatar" className="absolute w-24 h-24 rounded-full object-cover shadow-md opacity-90" style={{ top: '-15%', right: '43%' }} />
            <img src={avatarImages[3]} alt="Avatar" className="absolute w-34 h-34 rounded-full object-cover shadow-lg" style={{ top: '-5%', right: '17%' }} />
            <img src={avatarImages[4]} alt="Avatar" className="absolute w-24 h-24 rounded-full object-cover shadow-sm" style={{ bottom: '90%', left: '90%' }} />
            <img src={avatarImages[5]} alt="Avatar" className="absolute w-38 h-38 rounded-full object-cover shadow-md" style={{ bottom: '45%', right: '35%' }} />
            <img src={avatarImages[6]} alt="Avatar" className="absolute w-24 h-24 rounded-full object-cover shadow-lg" style={{ bottom: '54%', left: '70%' }} />
            <img src={avatarImages[7]} alt="Avatar" className="absolute w-24 h-24 rounded-full object-cover shadow-md" style={{ top: '20%', left: '90%' }} />
            <img src={avatarImages[8]} alt="Avatar" className="absolute w-24 h-24 rounded-full object-cover shadow-sm" style={{ top: '56%', left: '50%' }} />
            <img src={avatarImages[9]} alt="Avatar" className="absolute w-24 h-24 rounded-full object-cover shadow-md" style={{ bottom: '30%', right: '10%' }} />
            <img src={avatarImages[10]} alt="Avatar" className="absolute w-24 h-24 rounded-full object-cover shadow-lg" style={{ bottom: '20%', left: '95%' }} />

          </div>

          <div>
            <p className="text-[#679F35] ml-20  font-semibold text-lg uppercase mb-2 ">TESTIMONIALS</p>
            <h2 className="text-white text-4xl  ml-20 font-bold mb-6 leading-tight">
              Check what our patients <br /> say about us
            </h2>

            {/* Testimonial Card */}
            <div className="bg-[#D4FFA6] rounded-2xl p-6 md:p-8 shadow-lg ml-20 flex flex-col space-y-4">
              <FaQuoteLeft className="text-white text-4xl mb-2" />
              <p className="text-[#39764D] text-base font-manrope text-sm ">
                {testimonials.quote}
              </p>
              <div className="flex items-center space-x-4 mt-4">
                <img
                  src={testimonials.authorImage}
                  alt={testimonials.author}
                  className="w-12 h-12 rounded-full object-cover shadow-md"
                />
                <div>
                  <p className="text-gray-800 font-semibold font-lato">{testimonials.author}</p>
                  <div className="flex text-yellow-500 space-x-2">
                    {Array.from({ length: testimonials.rating }).map((_, index) => (
                      <FaStar key={index} className="w-4 h-4 " />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ---------------- FREE CONSULTATION FORM SECTION ---------------- */}


      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 mt-16">
        <div
          className="grid grid-cols-1 lg:grid-cols-2 rounded-[30px] shadow-lg overflow-hidden"
          style={{ backgroundColor: '#ECFFD9' }} 
        >

<div 
  className="relative h-[400px] w-full lg:h-auto lg:w-auto 
            
             rounded-tr-[30px] rounded-br-[30px] 
             rounded-tl-none rounded-bl-none
             ml-12 my-1 overflow-hidden" 
>            <img
              src="/free.jpg"
              alt="Woman receiving consultation"
              className="w-[420px] h-full object-cover rounded-tr-[30px] rounded-br-[30px] 
             rounded-tl-none rounded-bl-none"
            />
          </div>

          <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">

            <h2 className="text-[#39764D]  text-3xl font-semibold font-poppins ml-28 mb-8 ">
              Free Consultation
            </h2>

            <form className="grid grid-cols-2 gap-4 md:gap-6">

              {['Full Name*', 'I\'m interested in*', 'Email*', 'Phone Number*'].map((placeholder, index) => (
                <input
                  key={index}
                  type={placeholder.includes('Phone') ? 'tel' : 'text'}
                  placeholder={placeholder}
                  required
                  className="col-span-1 py-4 px-5 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#619448] placeholder-gray-400 font-poppins text-base"
                />
              ))}

              <div className="col-span-2 mt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-[12px] font-poppins text-white text-lg font-semibold  
                      bg-[#89DB7B]  flex items-center justify-center space-x-2 shadow-md"
                >
                  <span>Get a Free Consultation</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="25"
                    height="25"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 7l10 10M17 17V7M17 17H7" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
      {/* ---------------- BLOG SECTION ---------------- */}

      <section className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 mt-24">
      
      {/* HEADER */}
      <div className="flex items-center justify-center mb-12">
        
        
        <h2 className="font-kotta-one text-4xl md:text-5xl " style={{ color: '#679F35' }}> 
          Look at the Latest Blogs
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-100">
          <img
            src="/mass.jpg" 
            alt="Njavarakkizhi treatment"
            className="w-full h-auto object-cover"
          />
          <div className="p-5">
            
            <p className="text-black   font-lato mb-3">
              Njavarakkizhi is a time-tested Ayurvedic treatment that uses warm bundles of  Njavara rice soaked in herbal decoctions. This gentle massage therapy helps relieve joint pain, strengthen muscles, improve circulation
            </p>
            <p className="text-sm font-inter " style={{ color: '#557632' }}> 
              TIPS May 1, 2021
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-8">
          
          <div className="grid grid-cols-3 gap-4 p-5 rounded-2xl shadow-md bg-white border border-gray-100">
            <img
              src="/11.jpg" 
              alt="Blood contamination prevention"
              className="col-span-1 w-full h-full object-cover rounded-md"
            />
            <div className="col-span-2 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-marcellus   mb-1 leading-snug">
                  How can blood <br />contamination be <br /> prevented? <br /> Gloves, masks, gowns, <br /> and eye protection <br /> when handling blood <br /> or body fluids.
                </h3>
              </div>
              <p className="text-sm font-inter mr--45" style={{ color: '#557632' }}> 
                TIPS August 1, 2021
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 p-5 rounded-2xl shadow-md bg-white border border-gray-100">
            <img
              src="/12.jpg" 
              alt="Trained therapist"
              className="col-span-1 w-full h-full object-cover rounded-md"
            />
            <div className="col-span-2 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-inter text-black  mb-1 leading-snug">
                  When done by a trained <br /> therapist, it's generally safe <br />Minor skin sensitivity may <br /> occur in rare cases. When <br />performed by a rained <br />therapist, the treatment <br /> is generally safe. In rare <br /> cases, minor skin sensitivity
                </h3>
              </div>
              <p className="text-sm font-inter  mr-45" style={{ color: '#679F35' }}> 
                TIPS OCTOBER 1, 2021
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </section>

    {/* ---------------- HERO BANNER SECTION ---------------- */}



    <section className="relative mt-30 w-full h-[600px] overflow-hidden">
      
      <div className="absolute inset-0">
        <img
          src="/banner.png" 
          alt="Woman's face with a large wet leaf covering half, set against a green gradient background"
          className="w-full h-full object-cover"
        />
        
       
      </div>
    </section>

    

    </>
  );
}
