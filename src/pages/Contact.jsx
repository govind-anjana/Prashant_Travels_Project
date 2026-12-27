import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div
  className="pt-32 pb-24 min-h-screen bg-gradient-to-b from-white via-[#F7FBFD] to-[#EDF5F8]"
     >
      <div className=" mx-auto px-4 max-w-[1300px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#062B3D] mb-4">
            Contact Us
          </h1>
          <p className="text-gray-600 text-lg">
            We are here to assist you with all your travel needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          {[
            {
              icon: <Phone size={32} />,
              title: "Call Us",
              detail: "+91 92851 17911",
              action: "tel:+919285117911",
            },
            {
              icon: <Mail size={32} />,
              title: "Email Us",
              detail: "praphullrajak1988@gmail.com",
              action: "mailto:praphullrajak1988@gmail.com",
            },
            {
              icon: <MapPin size={32} />,
              title: "Visit Us",
              detail: "Near Imperilla Hotel, Napier Town, Jabalpur",
              action: "#",
            },
          ].map((item, idx) => (
            <motion.a
              href={item.action}
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="
bg-white
p-8
rounded-3xl
shadow-[0_20px_60px_rgba(0,0,0,0.08)]
border
border-gray-100
flex
flex-col
items-center
text-center
hover:-translate-y-3
hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)]
transition-all
duration-500
group
"
            >
              <div
  className="
  w-20
  h-20
  bg-[#062B3D]
  text-[#18D8FF]
  rounded-full
  flex
  items-center
  justify-center
  mb-6
  group-hover:scale-110
  transition-all
  duration-500
  "
>
                {item.icon}
              </div>
              <h3 className="text-2xl font-bold text-[#062B3D] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.detail}</p>
            </motion.a>
          ))}
        </div>

        {/* Inquiry */}

        <div className="pt-18 min-h-screen bg-gradient-to-b from-[#F8FBFD] to-[#EDF5F8]">
          <div className="max-w-[1300px] mx-auto px-6 md:px-10">
            {/* Heading */}

            <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  className="text-center mb-16"
>

  <span
    className="
    inline-block
    px-5
    py-2
    rounded-full
    bg-cyan-100
    text-cyan-700
    font-semibold
    text-sm
    tracking-wider
    uppercase
    "
  >
    Travel Planning
  </span>

  <h1
    className="
    text-4xl
    md:text-6xl
    font-bold
    text-[#062B3D]
    mt-5
    "
  >
    Travel Enquiry
  </h1>

  <p
    className="
    text-gray-600
    text-lg
    mt-5
    max-w-3xl
    mx-auto
    leading-relaxed
    "
  >
    Fill out the details below and our travel experts
    will contact you with the best travel packages
    tailored to your requirements.
  </p>

</motion.div>

            {/* Form Card */}

            {/* Map + Form Section */}

            <div
  className="
  grid
  lg:grid-cols-2
  gap-10
  items-stretch
  bg-white/70
  backdrop-blur-sm
  rounded-[40px]
  p-8
  md:p-10
  shadow-[0_25px_80px_rgba(0,0,0,0.08)]
  border
  border-white
  "
>
              {/* MAP */}

              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="
overflow-hidden
rounded-[32px]
shadow-[0_20px_60px_rgba(0,0,0,0.08)]
border
border-gray-100
bg-white
min-h-[750px]
hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)]
transition-all
duration-500
"
              >
                <div className="p-6 border-b border-gray-100">
                  <h3 className="text-2xl font-bold text-[#062B3D] mb-2">
                    Our Location
                  </h3>

                  <p className="text-gray-600">
                    Near Imperilla Hotel, Napier Town, Jabalpur
                  </p>
                </div>

                <iframe
                  title="Prashant Tours & Travels Location"
                  src="https://www.google.com/maps?q=Napier+Town+Jabalpur&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  className="w-full h-[680px]"
                />
              </motion.div>

              {/* FORM */}

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
              >
                <form
                  className="
bg-white
rounded-[32px]
shadow-[0_20px_60px_rgba(0,0,0,0.08)]
border
border-gray-100
p-8
md:p-12
h-full
"
                >
                  {/* Row 1 */}

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block mb-2 font-semibold text-[#062B3D]">
                        Full Name
                      </label>

                      <input
                        type="text"
                        placeholder="Enter your full name"
                        className="w-full p-4 rounded-xl border border-gray-200 bg-[#F8FBFD] focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <label className="block mb-2 font-semibold text-[#062B3D]">
                        Mobile Number
                      </label>

                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        className="w-full p-4 rounded-xl border border-gray-200 bg-[#F8FBFD] focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>

                  {/* Row 2 */}


<div className="mb-6">
  <label className="block mb-2 font-semibold text-[#062B3D]">
    Travel Destination
  </label>

  <input
    type="text"
    placeholder="Dubai, Bali, Kashmir..."
    className="
      w-full
      h-[58px]
      px-4
      rounded-xl
      border
      border-gray-200
      bg-[#F8FBFD]
      focus:outline-none
      focus:border-cyan-500
    "
  />
</div>

                  {/* Row 3 */}

                  {/* Service Required */}

<div className="mb-6">
  <label className="block mb-2 font-semibold text-[#062B3D]">
    Service Required
  </label>

  <div className="relative">

    <select
      className="
        w-full
        h-[58px]
        px-4
        pr-12
        rounded-xl
        border
        border-gray-200
        bg-[#F8FBFD]
        text-[#062B3D]
        appearance-none
        focus:outline-none
        focus:border-cyan-500
      "
    >
      <option value="">Select Service</option>
      <option>Tour Package</option>
      <option>Flight Booking</option>
      <option>Hotel Booking</option>
      <option>Honeymoon Package</option>
      <option>Corporate Travel</option>
      <option>Custom Itinerary</option>
    </select>

    <svg
      className="
        absolute
        right-4
        top-1/2
        -translate-y-1/2
        w-5
        h-5
        text-gray-500
        pointer-events-none
      "
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M19 9l-7 7-7-7"
      />
    </svg>

  </div>
</div>

                  {/* Row 4 */}

                  <div className="mb-6">
                    <label className="block mb-2 font-semibold text-[#062B3D]">
                      Travel Date
                    </label>

                    <input
                      type="date"
                      className="w-full p-4 rounded-xl border border-gray-200 bg-[#F8FBFD] focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  {/* Message */}

                  <div className="mb-8">
                    <label className="block mb-2 font-semibold text-[#062B3D]">
                      Additional Requirements
                    </label>

                    <textarea
                      rows="5"
                      placeholder="Tell us about your travel plans..."
                      className="
            w-full
            p-4
            rounded-xl
            border
            border-gray-200
            bg-[#F8FBFD]
            focus:outline-none
            focus:border-cyan-500
            resize-none
          "
                    />
                  </div>

                  <button
                    type="submit"
                    className="
w-full
py-5
rounded-xl
bg-[#FF7A1A]
text-white
font-bold
text-lg
shadow-lg
hover:bg-[#E96B13]
hover:-translate-y-1
hover:shadow-xl
transition-all
duration-300
"
                  >
                    Submit Travel Inquiry
                  </button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
