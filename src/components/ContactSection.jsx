import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="py-12 px-10 bg-[#F8F9FA] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1 h-full opacity-20 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop"
          alt="Map Overlay"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 max-w-[1300px] relative z-10">
        <div
          className="
  grid
  lg:grid-cols-2
  gap-14
  bg-white
  rounded-[40px]
  p-10
  md:p-14
  shadow-[0_20px_60px_rgba(0,0,0,0.08)]
  border
  border-gray-100
  "
        >
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-slate-800"
          >
            <h2
              className="
  text-5xl
  md:text-6xl
  font-bold
  text-[#062B3D]
  mb-6
  leading-tight
  "
            >
              Let's Plan Your
              <br />
              Dream Trip
            </h2>
            <p className=" text-gray-600 mb-14 text-xl leading-relaxed max-w-lg ">
              Connect with our travel experts and receive personalized tour
              packages, flight bookings, hotel reservations and complete travel
              assistance.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-[#18D8FF] group-hover:bg-[#18D8FF] group-hover:text-[#062B3D] transition-colors border">
                  <Phone size={28} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Call / WhatsApp</p>
                  <p className="text-2xl font-bold">+91 92851 17911</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-[#18D8FF] group-hover:bg-[#18D8FF] group-hover:text-[#062B3D] transition-colors border">
                  <Mail size={28} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Email Address</p>
                  <p className="text-xl font-bold">
                    praphullrajak1988@
                    <br />
                    gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-[#18D8FF] group-hover:bg-[#18D8FF] group-hover:text-[#062B3D] transition-colors shrink-0 border">
                  <MapPin size={28} />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Office Location</p>
                  <p className="text-lg font-bold">
                    Near Imperilla Hotel, Shastri Bridge, Napier Town, Jabalpur,
                    MP – 482001
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
              className="
  bg-[#FBFDFF]
  border
  border-gray-100
  p-8
  md:p-10
  rounded-[32px]
  flex
  flex-col
  gap-6
  shadow-lg
  h-full
  "
            >
              <h3 className="  text-4xl  font-bold text-[#062B3D] mb-4 ">
                Request A Free Quote
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full bg-white/10 border border-gray-200 text-white placeholder-gray-400 p-4 rounded-lg focus:outline-none focus:border-[#3b4243]"
                />
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  className="w-full bg-white/10 border border-gray-200 text-white placeholder-gray-400 p-4 rounded-lg focus:outline-none focus:border-[#3b4243]"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Travel Date"
                  onFocus={(e) => (e.target.type = "date")}
                  onBlur={(e) => {
                    if (!e.target.value) e.target.type = "text";
                  }}
                  className="
      w-full
      bg-white
      border
      border-gray-200
      text-gray-700
      p-4
      rounded-xl
      focus:outline-none
      focus:border-[#05B7D8]
    "
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Travel Destination"
                  className="w-full bg-white/10 border border-gray-200 text-white placeholder-gray-400 p-4 rounded-lg focus:outline-none focus:border-[#3b4243]"
                />
                <div className="relative">
                  <select
                    className="
      w-full
      p-4
      pr-12
      rounded-xl
      border
      border-gray-300
      bg-white
      text-gray-700
      focus:outline-none
      focus:ring-2
      focus:ring-[#041D29]
      focus:border-[#041D29]
      appearance-none
      cursor-pointer
    "
                  >
                    <option value="">Service Required</option>
                    <option value="flight">Flight Booking</option>
                    <option value="tour">Tour Package</option>
                    <option value="hotel">Hotel Booking</option>
                  </select>

                  <svg
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
              <textarea
                placeholder="Additional Requirements"
                rows="4"
                className="w-full bg-white/10 border border-gray-200 text-white placeholder-gray-400 p-4 rounded-lg focus:outline-none focus:border-[#3b4243]"
              ></textarea>
              <button
                type="button"
                className=" w-full py-5 bg-[#FF7A1A] hover:bg-[#E96B13] text-white text-lg font-bold rounded-xl transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl "
              >
                Submit Inquiry
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
