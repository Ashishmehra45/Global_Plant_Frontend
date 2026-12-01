import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Phone,
  Send,
  Globe,
  MessageSquare,
  Anchor,
  Loader2,
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import api from "../api/api";

const initialFormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  country: "",
  product: "Spices",
  grade: "",
  quantity: "",
  destinationPort: "",
  incoterm: "FOB",
  sampleNeeded: "No",
  message: "",
};

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(initialFormState);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const loadingToast = toast.loading("Sending your enquiry...");

    try {
      await api.post("/products/contact/submit", formData);

      toast.dismiss(loadingToast);
      toast.success("Thank you! Your enquiry has been submitted successfully.");

      setFormData(initialFormState);
    } catch (error) {
      console.error("Form Submit Error:", error);
      toast.dismiss(loadingToast);
      toast.error("Failed to submit. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen pb-32 font-sans selection:bg-green-500 selection:text-white relative overflow-hidden">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-green-50/50 to-transparent pointer-events-none"></div>
      <div className="absolute top-40 right-[-10%] w-[500px] h-[500px] bg-teal-200/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* 1. Immersive Hero Banner */}
      <section className="relative min-h-[50vh] py-24 flex items-center justify-center overflow-hidden rounded-b-[3rem] mx-2 sm:mx-4 mt-4">
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-black font-heading mb-6 tracking-tight leading-tight"
          >
            Contact{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">
              Us
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-black max-w-2xl mx-auto font-light leading-relaxed"
          >
            Speak with our trade team about sourcing, quotations, and shipment
            planning.
          </motion.p>
        </div>
      </section>

      {/* 2. Contact Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30 -mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left Column: Contact Information */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 space-y-6"
          >
            {/* Address Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[2rem] p-8 shadow-lg border border-gray-100 group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-green-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-green-500 transition-colors">
                <MapPin
                  className="text-green-600 group-hover:text-white transition-colors"
                  size={28}
                />
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">
                Registered Office Address
              </h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                10/18, Yeshwant Niwas Road, Near Ankur Hospital, Indore, Madhya
                Pradesh, 452003
              </p>
            </motion.div>

            {/* Email & Phone Card */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[2rem] p-6 shadow-lg border border-gray-100 group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-6"
            >
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-teal-50 rounded-xl flex items-center justify-center group-hover:bg-teal-500 transition-colors shrink-0">
                  <Mail
                    className="text-teal-600 group-hover:text-white transition-colors"
                    size={24}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-black text-gray-900 mb-1">
                    Email Us
                  </h3>
                  <a
                    href="mailto:exports@globalplanet.in"
                    className="text-gray-500 font-medium hover:text-teal-600 transition-colors break-all"
                  >
                    exports@globalplanet.in
                  </a>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center group-hover:bg-emerald-500 transition-colors shrink-0">
                  <Phone
                    className="text-emerald-600 group-hover:text-white transition-colors"
                    size={24}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-black text-gray-900 mb-1">
                    Call / WhatsApp
                  </h3>
                  <a
                    href="tel:+917987360432"
                    className="text-gray-500 font-medium hover:text-emerald-600 transition-colors"
                  >
                    +91 7987360432
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Google Map Embed */}
            <motion.div
              variants={fadeInUp}
              className="bg-white rounded-[2rem] p-4 shadow-lg border border-gray-100 h-64 relative overflow-hidden"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10083.620104335405!2d75.87089242426089!3d22.73006962924902!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fd699a2f8253%3A0x24361c32b92f9f90!2s10%2C%20Yeshwant%20Niwas%20Rd%2C%20opposite%20Chandragupta%20Talkies%2C%20Near%20Ankur%20Hospital%2C%20Maan%20Sarovar%2C%20Indore%2C%20Madhya%20Pradesh%20452003!5e1!3m2!1sen!2sin!4v1786363618714!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "1.5rem" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              ></iframe>
            </motion.div>
          </motion.div>

          {/* Right Column: Complete Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
            className="lg:col-span-7"
          >
            <div className="bg-white/80 backdrop-blur-2xl rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-[80px] -z-10 pointer-events-none"></div>

              <div className="flex items-center gap-3 mb-8">
                <MessageSquare className="text-green-600" size={28} />
                <h2 className="text-3xl font-black text-gray-900 font-heading tracking-tight">
                  Enquiry Form
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                {/* Row 1: Name & Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="buyer@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50"
                    />
                  </div>
                </div>

                {/* Row 2: Phone/WhatsApp & Company */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +971 50 123 4567"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your Company Ltd."
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50"
                    />
                  </div>
                </div>

                {/* Row 3: Country & Destination Port */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Country *
                    </label>
                    <div className="relative">
                      <Globe
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        size={18}
                      />
                      <input
                        type="text"
                        required
                        placeholder="e.g. United Arab Emirates"
                        value={formData.country}
                        onChange={(e) =>
                          setFormData({ ...formData, country: e.target.value })
                        }
                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl pl-11 pr-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Destination Port
                    </label>
                    <div className="relative">
                      <Anchor
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                        size={18}
                      />
                      <input
                        type="text"
                        placeholder="e.g. Jebel Ali / Rotterdam"
                        value={formData.destinationPort}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            destinationPort: e.target.value,
                          })
                        }
                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl pl-11 pr-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50"
                      />
                    </div>
                  </div>
                </div>

                {/* Row 4: Product & Grade */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Product(s) of Interest *
                    </label>
                    <select
                      value={formData.product}
                      onChange={(e) =>
                        setFormData({ ...formData, product: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50 cursor-pointer"
                    >
                      <option value="Spices">Spices</option>
                      <option value="Rice">Rice</option>
                      <option value="Soy Products">Soy Products</option>
                      <option value="Oilseeds">Oilseeds</option>
                      <option value="Pulses / Chickpeas">
                        Pulses / Chickpeas
                      </option>
                      <option value="Other Products">Other Products</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Grade / Purity
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 99% Machine Clean / Sortex"
                      value={formData.grade}
                      onChange={(e) =>
                        setFormData({ ...formData, grade: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50"
                    />
                  </div>
                </div>

                {/* Row 5: Quantity, Incoterm & Sample Needed */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Order Quantity *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 20 MT / 1x20ft"
                      value={formData.quantity}
                      onChange={(e) =>
                        setFormData({ ...formData, quantity: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Incoterm
                    </label>
                    <select
                      value={formData.incoterm}
                      onChange={(e) =>
                        setFormData({ ...formData, incoterm: e.target.value })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50 cursor-pointer"
                    >
                      <option value="FOB">FOB</option>
                      <option value="CIF">CIF</option>
                      <option value="CFR">CFR</option>
                      <option value="EXW">EXW</option>
                      <option value="Not Decided">Not Decided</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700 ml-1">
                      Sample Needed?
                    </label>
                    <select
                      value={formData.sampleNeeded}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          sampleNeeded: e.target.value,
                        })
                      }
                      className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50 cursor-pointer"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </div>
                </div>

                {/* Row 6: Message Textarea */}
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">
                    Message *
                  </label>
                  <textarea
                    required
                    rows="4"
                    placeholder="Provide additional details about your sourcing, packaging, or shipment requirements..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 font-medium rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all shadow-inner hover:bg-gray-100/50 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gray-900 text-white px-10 py-4 rounded-xl font-bold hover:bg-green-600 transition-all duration-300 shadow-xl hover:shadow-green-500/30 flex items-center justify-center gap-3 group disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    "Submit Enquiry"
                  )}
                  {!isSubmitting && (
                    <Send
                      size={18}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;