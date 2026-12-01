import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  BookOpen,
  User,
  X,
} from "lucide-react";

const blogCategories = [
  "All",
  "Market Trends",
  "Spices & Sourcing",
  "Export Standards",
];

// Single source of truth: Sustainability ya Home page par bhi isi ko import kar lena
export const blogPosts = [
  {
    id: 1,
    slug: "global-rice-trade-outlook-2026",
    title: "Global Rice Trade Outlook 2026: Supply Chains & Demand Shifts",
    excerpt:
      "An overview of international demand patterns, freight dynamics, and Indian grain export readiness across Middle Eastern and European markets.",
    category: "Market Trends",
    date: "July 24, 2026",
    readTime: "3 min read",
    author: "Ravi K. Tiwari",
    authorRole: "Co-founder",
    image:
      "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=1600&auto=format&fit=crop",
    featured: true,
    content: [
      "Global demand for Indian agricultural staples continues to shift toward traceable, pre-inspected bulk shipments. Importers across the Middle East, Europe, and Southeast Asia are prioritizing consistent grain length, controlled moisture levels, and predictable transit schedules over spot-market pricing.",
      "With port congestion and container availability fluctuating across key maritime corridors, early shipment planning and clear Incoterms (FOB/CIF) have become essential for protecting buyer margins.",
      "At Global Planet Products Export Pvt. Ltd., we align direct farm-gate sourcing with standardized cleaning, sorting, and pre-shipment documentation so buyers receive export-ready cargo without customs delays.",
    ],
  },
  {
    id: 2,
    slug: "export-grade-indian-spices-quality-benchmarks",
    title:
      "Sourcing Export-Grade Indian Spices: Cumin, Turmeric & Coriander Benchmarks",
    excerpt:
      "What international buyers check before finalizing a container—from machine-clean purity and moisture limits to volatile oil retention.",
    category: "Spices & Sourcing",
    date: "July 10, 2026",
    readTime: "3 min read",
    author: "Ravi K. Tiwari",
    authorRole: "Co-founder",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1600&auto=format&fit=crop",
    featured: false,
    content: [
      "India remains the primary global origin for whole spices such as Cumin Seeds, Turmeric Fingers, and Coriander. However, passing destination port inspections requires strict control over purity (99% to 99.5% Sortex/Machine Clean), moisture percentage, and admixture limits.",
      "For Turmeric and Cumin, buyers also evaluate curcumin percentage and essential oil content alongside pesticide residue compliance suited to EU, US, and GCC norms.",
      "Working directly with Madhya Pradesh and Gujarat mandis and verified cleaning units allows us to match batch-specific lab reports with buyer specifications prior to stuffing.",
    ],
  },
  {
    id: 3,
    slug: "container-readiness-export-documentation-guide",
    title:
      "Export Documentation & Pre-Shipment QC: Ensuring Smooth Customs Clearance",
    excerpt:
      "A quick checklist of lab reports, phytosanitary certificates, and moisture-safe packing required for hassle-free international delivery.",
    category: "Export Standards",
    date: "June 22, 2026",
    readTime: "2 min read",
    author: "Ravi K. Tiwari",
    authorRole: "Co-founder",
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1600&auto=format&fit=crop",
    featured: false,
    content: [
      "Even the finest agricultural cargo can face costly demurrage if export documentation is incomplete. Every international shipment requires accurate Commercial Invoices, Packing Lists, Certificates of Origin, and Phytosanitary Certificates.",
      "Equally important is container-level quality control—using export-grade PP or paper bags, moisture desiccants, and third-party inspection when requested by the buyer.",
      "Our export desk coordinates lab testing, stuffing supervision, and digital document verification ahead of vessel departure to keep your supply chain predictable.",
    ],
  },
];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState(null);

  // Lock background scroll & support ESC key when modal is open
  useEffect(() => {
    if (!selectedPost) return;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPost(null);
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPost]);

  const featuredPost = blogPosts.find((post) => post.featured);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" || post.category === activeCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full bg-[#f8fafc] min-h-screen pb-32 font-sans selection:bg-green-500 selection:text-white relative overflow-hidden">
      {/* Background Soft Orbs */}
      <div className="absolute top-0 left-0 w-full h-[60vh] bg-gradient-to-b from-green-50/50 to-transparent pointer-events-none"></div>
      <div className="absolute top-40 right-[-10%] w-[500px] h-[500px] bg-teal-200/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-20 left-[-10%] w-[400px] h-[400px] bg-green-200/20 rounded-full blur-[100px] pointer-events-none"></div>

      {/* 1. Hero Section */}
      <section className="relative min-h-[70vh] py-24 flex items-center justify-center overflow-hidden rounded-b-[3rem] mx-2 sm:mx-4 mt-4 shadow-2xl bg-gray-950">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1800&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/90 z-10" />

        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-black text-white font-heading mb-6 tracking-tight leading-tight"
          >
            Insights &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">
              Perspectives
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light leading-relaxed"
          >
            Practical insights on Indian agricultural exports, spice quality
            benchmarks, and international shipment compliance.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-30">
        {/* 2. Floating Filter & Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, type: "spring" }}
          className="bg-white/90 backdrop-blur-2xl rounded-[2rem] lg:rounded-full p-3 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-gray-100 flex flex-col lg:flex-row justify-between items-center gap-4 -mt-12 mb-16 max-w-5xl mx-auto relative z-30"
        >
          {/* Category Tabs */}
          <div className="flex overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-full lg:w-auto p-1 gap-2">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-6 py-3 rounded-full font-bold text-sm transition-all duration-300 whitespace-nowrap overflow-hidden flex-shrink-0 ${
                  activeCategory === cat
                    ? "text-white shadow-md"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/50"
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeBlogTab"
                    className="absolute inset-0 bg-gradient-to-r from-green-600 to-teal-600 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-80 flex-shrink-0">
            <input
              type="text"
              placeholder="Search insights..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 hover:bg-gray-100/80 border border-gray-200 text-gray-900 font-medium rounded-full py-3.5 pl-12 pr-6 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500 transition-all"
            />
            <Search className="absolute left-4 top-4 text-gray-400 w-5 h-5" />
          </div>
        </motion.div>

        {/* 3. Featured Main Article Banner */}
        {!searchQuery && activeCategory === "All" && featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div
              onClick={() => setSelectedPost(featuredPost)}
              className="bg-gradient-to-br from-emerald-50 via-teal-50/30 to-white border border-teal-200/60 rounded-[3rem] p-8 lg:p-12 shadow-xl grid lg:grid-cols-12 gap-10 items-center group cursor-pointer hover:shadow-2xl transition-all duration-500"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] rounded-[2rem] overflow-hidden shadow-md">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between h-full py-2">
                <div>
                  <div className="flex items-center gap-4 text-xs font-bold text-teal-700 uppercase tracking-widest mb-4">
                    <span className="bg-teal-100 px-3 py-1 rounded-full">
                      {featuredPost.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} /> {featuredPost.readTime}
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl font-black font-heading text-gray-950 mb-6 leading-tight group-hover:text-green-600 transition-colors">
                    {featuredPost.title}
                  </h2>

                  <p className="text-gray-600 leading-relaxed font-light mb-8 text-lg">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-teal-100 pt-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center shrink-0">
                      {featuredPost.author.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">
                        {featuredPost.author}
                      </h4>
                      <p className="text-xs text-gray-500 font-medium">
                        {featuredPost.authorRole}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPost(featuredPost);
                    }}
                    className="bg-gray-950 group-hover:bg-green-600 text-white px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors"
                  >
                    Read Article
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* 4. Blog Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="py-24 text-center bg-white rounded-[3rem] border border-dashed border-gray-200">
            <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              No articles found
            </h3>
            <p className="text-gray-500">
              Try adjusting your category selection or search term.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 [perspective:1200px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredPosts.map((post, idx) => (
                <motion.div
                  layout
                  key={post.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                  }}
                  onClick={() => setSelectedPost(post)}
                  className="group preserve-3d"
                >
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="bg-white rounded-[2.5rem] overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 flex flex-col h-full cursor-pointer relative"
                  >
                    {/* Image Header */}
                    <div className="relative h-60 overflow-hidden bg-gray-100">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60"></div>

                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-gray-900 shadow-sm">
                        {post.category}
                      </div>

                      <div className="absolute bottom-4 left-4 text-white/90 text-xs font-semibold flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <Calendar size={13} /> {post.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock size={13} /> {post.readTime}
                        </span>
                      </div>
                    </div>

                    {/* Article Content */}
                    <div className="p-8 flex flex-col flex-grow bg-white">
                      <h3 className="text-2xl font-bold font-heading text-gray-950 mb-4 group-hover:text-green-600 transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h3>

                      <p className="text-gray-500 text-sm mb-8 flex-grow line-clamp-3 leading-relaxed font-medium">
                        {post.excerpt}
                      </p>

                      {/* Author & Read More */}
                      <div className="border-t border-gray-100 pt-5 flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-2">
                          <User size={16} className="text-green-600 shrink-0" />
                          <div>
                            <span className="text-xs font-bold text-gray-800 block leading-tight">
                              {post.author}
                            </span>
                            <span className="text-[11px] text-gray-400 font-medium">
                              {post.authorRole}
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedPost(post);
                          }}
                          className="text-xs font-bold uppercase tracking-widest text-green-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                        >
                          Read Article <ArrowRight size={14} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* 5. Article Reader Modal (Rendered via Portal above Navbar) */}
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedPost && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedPost(null)}
                className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-8"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 24 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  onClick={(e) => e.stopPropagation()}
                  className="bg-white rounded-[2rem] max-w-3xl w-full max-h-[88vh] shadow-2xl relative flex flex-col overflow-hidden"
                >
                  {/* Always-visible Close Button */}
                  <button
                    onClick={() => setSelectedPost(null)}
                    aria-label="Close article"
                    className="absolute top-4 right-4 z-20 bg-white/95 hover:bg-gray-900 hover:text-white text-gray-800 p-2.5 rounded-full shadow-lg border border-gray-200/70 transition-all cursor-pointer"
                  >
                    <X size={20} />
                  </button>

                  {/* Inner Scrollable Area */}
                  <div className="overflow-y-auto flex-1 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-gray-300 [&::-webkit-scrollbar-thumb]:rounded-full">
                    {/* Hero Image */}
                    <div className="h-56 sm:h-72 w-full overflow-hidden bg-gray-100 shrink-0">
                      <img
                        src={selectedPost.image}
                        alt={selectedPost.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Article Body */}
                    <div className="p-6 sm:p-10">
                      <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-teal-700 uppercase tracking-wider mb-4">
                        <span className="bg-teal-50 px-3 py-1 rounded-full border border-teal-100">
                          {selectedPost.category}
                        </span>
                        <span className="text-gray-400 flex items-center gap-1">
                          <Calendar size={14} /> {selectedPost.date}
                        </span>
                        <span className="text-gray-400 flex items-center gap-1">
                          <Clock size={14} /> {selectedPost.readTime}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-black font-heading text-gray-950 mb-6 leading-tight">
                        {selectedPost.title}
                      </h2>

                      <div className="flex items-center gap-3 pb-6 mb-6 border-b border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-green-600 text-white font-bold flex items-center justify-center shrink-0">
                          {selectedPost.author.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-gray-900">
                            {selectedPost.author}
                          </p>
                          <p className="text-xs text-gray-500 font-medium">
                            {selectedPost.authorRole}, Global Planet Products
                            Export Pvt. Ltd.
                          </p>
                        </div>
                      </div>

                      <div className="space-y-5 text-gray-700 leading-relaxed text-base pb-4">
                        {selectedPost.content.map((para, index) => (
                          <p key={index}>{para}</p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
};

export default Blog;