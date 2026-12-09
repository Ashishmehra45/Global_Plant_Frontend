import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Package,
  PlusCircle,
  MessageSquare,
  LayoutDashboard,
  LogOut,
  Search,
  MoreVertical,
  Loader2,
  Image as ImageIcon,
  Lock,
  Calendar,
  Mail,
  Phone,
  TrendingUp,
  Users,
  Globe,
  Anchor,
  FileText,
  PenTool,
  Trash2,
  Star,
  Clock,
} from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import api from "../api/api";

const AdminDashboard = () => {
  // --- AUTHENTICATION STATES ---
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState("dashboard");
  const [imagePreview, setImagePreview] = useState(null);
  const [blogImagePreview, setBlogImagePreview] = useState(null);

  // --- DATA STATES ---
  const [products, setProducts] = useState([]);
  const [queries, setQueries] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [blogs, setBlogs] = useState([]);

  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Product Form State
  const [newProduct, setNewProduct] = useState({
    name: "",
    category: "Spices",
    image: "",
    desc: "",
  });

  // Blog Form State
  const [newBlog, setNewBlog] = useState({
    title: "",
    category: "",
    excerpt: "",
    date: "",
    readTime: "3 min read",
    author: "Global Planet Products Export Pvt. Ltd.",
    authorRole: "Export Desk",
    featured: false,
    content: "",
    image: null,
  });

  // Existing blog categories for autocomplete suggestions
  const existingBlogCategories = useMemo(() => {
    const defaults = [
      "Spices & Sourcing",
      "Trust & Credibility",
      "Market Trends",
      "Export Standards",
    ];
    const fromDb = blogs.map((b) => b.category).filter(Boolean);
    return Array.from(new Set([...defaults, ...fromDb]));
  }, [blogs]);

  // --- API CALLS (Only run if authenticated) ---
  useEffect(() => {
    if (isAuthenticated) {
      fetchProducts();
      fetchQueries();
      fetchContacts();
      fetchBlogs();
    }
  }, [isAuthenticated]);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await api.get("/products/getAllProducts");
      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchQueries = async () => {
    try {
      setIsLoading(true);
      const response = await api.get("/products/product/inquiries");
      setQueries(response.data);
    } catch (error) {
      console.error("Error fetching queries:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchContacts = async () => {
    try {
      setIsLoading(true);
      const response = await api.get("/products/contact/submissions");
      setContacts(response.data.data || response.data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      toast.error("Failed to fetch contact submissions!");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchBlogs = async () => {
    try {
      setIsLoading(true);
      const response = await api.get("/blogs/getAll");
      setBlogs(response.data.blogs || response.data || []);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // --- PRODUCT FORM SUBMIT HANDLER ---
  const handleAddProduct = async (e) => {
    e.preventDefault();

    if (
      !newProduct.name ||
      !newProduct.category ||
      !newProduct.image ||
      !newProduct.desc
    ) {
      toast.error("Please fill all fields!");
      return;
    }

    const loadingToast = toast.loading("Publishing product...");

    try {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("name", newProduct.name);
      formData.append("category", newProduct.category);
      formData.append("desc", newProduct.desc);
      formData.append("image", newProduct.image);

      const response = await api.post("/products/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.dismiss(loadingToast);
      toast.success("🎉 Product added successfully!");

      setProducts([...products, response.data.product]);
      setNewProduct({ name: "", category: "Spices", image: "", desc: "" });
      setImagePreview(null);
      setActiveTab("products");
    } catch (error) {
      console.error("Error adding product:", error);
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.message || "❌ Failed to add product!");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- BLOG FORM SUBMIT HANDLER ---
  const handleAddBlog = async (e) => {
    e.preventDefault();

    if (
      !newBlog.title.trim() ||
      !newBlog.category.trim() ||
      !newBlog.excerpt.trim() ||
      !newBlog.content.trim() ||
      !newBlog.image
    ) {
      toast.error("Please fill all required blog fields and upload an image!");
      return;
    }

    const loadingToast = toast.loading("Publishing blog article...");

    try {
      setIsSubmitting(true);
      const formData = new FormData();
      formData.append("title", newBlog.title.trim());
      formData.append("category", newBlog.category.trim());
      formData.append("excerpt", newBlog.excerpt.trim());
      if (newBlog.date.trim()) formData.append("date", newBlog.date.trim());
      formData.append("readTime", newBlog.readTime.trim() || "3 min read");
      formData.append(
        "author",
        newBlog.author.trim() || "Global Planet Products Export Pvt. Ltd."
      );
      formData.append("authorRole", newBlog.authorRole.trim() || "Export Desk");
      formData.append("featured", String(newBlog.featured));
      formData.append("content", newBlog.content);
      formData.append("image", newBlog.image);

      const response = await api.post("/blogs/create", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.dismiss(loadingToast);
      toast.success("🎉 Blog published successfully!");

      const createdBlog = response.data.blog;
      setBlogs((prev) => {
        const updatedPrev = createdBlog.featured
          ? prev.map((b) => ({ ...b, featured: false }))
          : prev;
        return [createdBlog, ...updatedPrev];
      });

      setNewBlog({
        title: "",
        category: "",
        excerpt: "",
        date: "",
        readTime: "3 min read",
        author: "Global Planet Products Export Pvt. Ltd.",
        authorRole: "Export Desk",
        featured: false,
        content: "",
        image: null,
      });
      setBlogImagePreview(null);
      setActiveTab("blogs");
    } catch (error) {
      console.error("Error adding blog:", error);
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.message || "❌ Failed to publish blog!");
    } finally {
      setIsSubmitting(false);
    }
  };

  // --- DELETE BLOG HANDLER ---
  const handleDeleteBlog = async (blogId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog article?"
    );
    if (!confirmDelete) return;

    const loadingToast = toast.loading("Deleting blog...");
    try {
      await api.delete(`/blogs/${blogId}`);
      setBlogs((prev) => prev.filter((b) => b._id !== blogId));
      toast.dismiss(loadingToast);
      toast.success("Blog deleted successfully!");
    } catch (error) {
      console.error("Error deleting blog:", error);
      toast.dismiss(loadingToast);
      toast.error(error.response?.data?.message || "Failed to delete blog!");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewProduct((prev) => ({ ...prev, image: file }));
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleBlogImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewBlog((prev) => ({ ...prev, image: file }));
      setBlogImagePreview(URL.createObjectURL(file));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlogInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewBlog((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // --- LOGIN HANDLER ---
  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput === "admin123") {
      setIsAuthenticated(true);
      toast.success("Welcome back, Admin!");
    } else {
      setLoginError("Incorrect password!");
      setPasswordInput("");
    }
  };

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
  };

  // ==========================================
  // LOCK SCREEN VIEW
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 selection:bg-green-500 selection:text-white font-sans relative overflow-hidden">
        <Toaster position="top-right" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-[100px] pointer-events-none"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="bg-white p-10 rounded-[2.5rem] shadow-2xl w-full max-w-md border border-gray-100 relative z-10"
        >
          <div className="w-20 h-20 bg-green-50 rounded-3xl flex items-center justify-center mb-8 mx-auto shadow-inner border border-green-100">
            <Lock className="w-10 h-10 text-green-600" />
          </div>

          <h2 className="text-3xl font-black text-center text-gray-900 mb-2 font-heading tracking-tight">
            Admin Access
          </h2>
          <p className="text-center text-gray-500 mb-8 font-medium">
            Enter your secure password to continue
          </p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <input
                type="password"
                placeholder="Enter password..."
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setLoginError("");
                }}
                className={`w-full bg-gray-50 border ${
                  loginError
                    ? "border-red-400 focus:ring-red-500/50"
                    : "border-gray-200 focus:ring-green-500/50"
                } text-gray-900 font-bold rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 transition-all text-center tracking-[0.2em] placeholder:tracking-normal placeholder:font-medium`}
                autoFocus
              />
              {loginError && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-500 text-sm text-center mt-3 font-bold"
                >
                  {loginError}
                </motion.p>
              )}
            </div>
            <button
              type="submit"
              className="w-full bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-green-600 transition-all duration-300 shadow-xl hover:shadow-green-500/30"
            >
              Unlock Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  // ==========================================
  // MAIN DASHBOARD VIEW
  // ==========================================
  return (
    <div className="flex h-screen bg-gray-50 font-sans overflow-hidden selection:bg-green-500 selection:text-white">
      <Toaster position="top-right" reverseOrder={false} />

      {/* --- SIDEBAR --- */}
      <aside className="w-72 bg-gray-950 text-gray-300 flex flex-col shadow-2xl relative z-20">
        <div className="h-24 flex items-center px-8 border-b border-gray-800">
          <span className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-teal-500 rounded-lg flex items-center justify-center text-gray-950">
              <LayoutDashboard size={18} />
            </div>
            AdminPanel
          </span>
        </div>

        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto">
          <SidebarButton
            icon={LayoutDashboard}
            label="Overview"
            isActive={activeTab === "dashboard"}
            onClick={() => setActiveTab("dashboard")}
          />
          <SidebarButton
            icon={Package}
            label="My Products"
            isActive={activeTab === "products"}
            onClick={() => setActiveTab("products")}
          />
          <SidebarButton
            icon={PlusCircle}
            label="Create Product"
            isActive={activeTab === "create"}
            onClick={() => setActiveTab("create")}
          />
          <SidebarButton
            icon={FileText}
            label="Manage Blogs"
            isActive={activeTab === "blogs"}
            onClick={() => setActiveTab("blogs")}
          />
          <SidebarButton
            icon={PenTool}
            label="Write Blog"
            isActive={activeTab === "create-blog"}
            onClick={() => setActiveTab("create-blog")}
          />
          <SidebarButton
            icon={MessageSquare}
            label="Product Queries"
            isActive={activeTab === "queries"}
            onClick={() => setActiveTab("queries")}
          />
          <SidebarButton
            icon={Users}
            label="Contact Responses"
            isActive={activeTab === "contacts"}
            onClick={() => setActiveTab("contacts")}
          />
        </nav>

        <div className="p-4 border-t border-gray-800">
          <button
            onClick={() => setIsAuthenticated(false)}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-bold text-gray-400 hover:text-white hover:bg-red-500/10 rounded-xl transition-all"
          >
            <LogOut size={18} />
            Secure Logout
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <main className="flex-1 flex flex-col relative overflow-y-auto">
        {/* Top Header */}
        <header className="h-24 bg-white/80 backdrop-blur-md border-b border-gray-200 flex items-center justify-between px-10 sticky top-0 z-10">
          <h2 className="text-2xl font-black text-gray-800 capitalize tracking-tight">
            {activeTab.replace("-", " ")}
          </h2>
          <div className="flex items-center gap-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Search database..."
                className="bg-gray-100 border-none text-sm rounded-full py-2.5 pl-10 pr-6 w-64 focus:ring-2 focus:ring-green-500/50 outline-none transition-all"
              />
              <Search className="absolute left-4 top-2.5 text-gray-400 w-4 h-4" />
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-600 to-teal-600 border-2 border-white shadow-md cursor-pointer"></div>
          </div>
        </header>

        {/* Dynamic Views */}
        <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            {/* ======================================= */}
            {/* VIEW 0: OVERVIEW / DASHBOARD            */}
            {/* ======================================= */}
            {activeTab === "dashboard" && (
              <motion.div
                key="dashboard"
                variants={pageVariants}
                initial="initial"
                animate="in"
                exit="out"
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                  <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
                      <Package size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Total Products
                      </p>
                      <h3 className="text-3xl font-black text-gray-900">
                        {products.length}
                      </h3>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-4">
                      <FileText size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Published Blogs
                      </p>
                      <h3 className="text-3xl font-black text-gray-900">
                        {blogs.length}
                      </h3>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-4">
                      <MessageSquare size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Product Queries
                      </p>
                      <h3 className="text-3xl font-black text-gray-900">
                        {queries.length}
                      </h3>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-4">
                      <Users size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Contact Forms
                      </p>
                      <h3 className="text-3xl font-black text-gray-900">
                        {contacts.length}
                      </h3>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
                    <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-4">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                        Total Leads
                      </p>
                      <h3 className="text-3xl font-black text-gray-900">
                        {queries.length + contacts.length}
                      </h3>
                    </div>
                  </div>
                </div>

                {/* Welcome Banner */}
                <div className="bg-[#f8fafa] rounded-[2.5rem] p-10 text-black border border-gray-200 relative overflow-hidden shadow-xl">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-green-500/20 rounded-full blur-[100px] pointer-events-none"></div>
                  <div className="relative z-10">
                    <h2 className="text-3xl font-black mb-3 font-heading">
                      Welcome to the Command Center
                    </h2>
                    <p className="text-gray-500 max-w-xl text-lg mb-8 leading-relaxed font-medium">
                      Manage your entire global export catalog, publish insight
                      articles, and monitor client leads seamlessly from this
                      unified dashboard.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button
                        onClick={() => setActiveTab("create")}
                        className="bg-green-500 hover:bg-green-600 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg hover:shadow-green-500/30 flex items-center gap-2"
                      >
                        <PlusCircle size={18} /> Add Product
                      </button>
                      <button
                        onClick={() => setActiveTab("create-blog")}
                        className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg hover:shadow-teal-500/30 flex items-center gap-2"
                      >
                        <PenTool size={18} /> Write Blog
                      </button>
                      <button
                        onClick={() => setActiveTab("queries")}
                        className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3.5 rounded-xl font-bold transition-all"
                      >
                        View Queries
                      </button>
                      <button
                        onClick={() => setActiveTab("contacts")}
                        className="bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 px-8 py-3.5 rounded-xl font-bold transition-all"
                      >
                        Contact Submissions
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ======================================= */}
            {/* VIEW 1: MY PRODUCTS                     */}
            {/* ======================================= */}
            {activeTab === "products" && (
              <motion.div
                key="products"
                variants={pageVariants}
                initial="initial"
                animate="in"
                exit="out"
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <h3 className="font-bold text-lg text-gray-800">
                      Active Catalogue
                    </h3>
                    <button
                      onClick={() => setActiveTab("create")}
                      className="text-sm bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full font-bold transition-colors"
                    >
                      + Add New
                    </button>
                  </div>

                  {isLoading ? (
                    <div className="p-10 flex justify-center text-gray-400">
                      Loading products...
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-white border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
                            <th className="p-4 pl-6 w-16">Image</th>
                            <th className="p-4">Commodity Name</th>
                            <th className="p-4">Category</th>
                            <th className="p-4 text-right pr-6">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {products.map((item) => (
                            <tr
                              key={item.id || item._id}
                              className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors group"
                            >
                              <td className="p-4 pl-6 text-gray-400 text-sm font-medium">
                                {item.image ? (
                                  <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-10 h-10 rounded-lg object-cover border border-gray-200 shadow-sm"
                                  />
                                ) : (
                                  <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center border border-gray-200">
                                    <ImageIcon
                                      size={16}
                                      className="text-gray-400"
                                    />
                                  </div>
                                )}
                              </td>
                              <td className="p-4 text-gray-900 font-bold">
                                {item.name}
                                <span className="block text-xs font-normal text-gray-400 truncate w-48 mt-0.5">
                                  {item.desc}
                                </span>
                              </td>
                              <td className="p-4">
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
                                  {item.category}
                                </span>
                              </td>
                              <td className="p-4 text-right pr-6">
                                <button className="text-gray-400 hover:text-green-600 p-2 transition-colors">
                                  <MoreVertical size={18} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ======================================= */}
            {/* VIEW 2: CREATE PRODUCT                  */}
            {/* ======================================= */}
            {activeTab === "create" && (
              <motion.div
                key="create"
                variants={pageVariants}
                initial="initial"
                animate="in"
                exit="out"
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 max-w-3xl">
                  <h3 className="font-black text-2xl text-gray-900 mb-6 font-heading">
                    Add New Commodity
                  </h3>
                  <form className="space-y-6" onSubmit={handleAddProduct}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">
                          Product Name
                        </label>
                        <input
                          required
                          name="name"
                          value={newProduct.name}
                          onChange={handleInputChange}
                          type="text"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                          placeholder="e.g., Premium Saffron"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">
                          Category
                        </label>
                        <select
                          required
                          name="category"
                          value={newProduct.category}
                          onChange={handleInputChange}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 text-gray-600 transition-all"
                        >
                          <option value="Spices">Spices</option>
                          <option value="Rice">Rice</option>
                          <option value="Soy Products">Soy Products</option>
                          <option value="Oilseeds">Oilseeds</option>
                          <option value="Other">Other Products</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">
                        Upload Product Image
                      </label>
                      <div className="flex items-center gap-4">
                        {imagePreview ? (
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-16 h-16 rounded-xl object-cover border border-gray-200 shadow-sm shrink-0"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center border border-dashed border-gray-300 shrink-0 text-gray-400">
                            <ImageIcon size={24} />
                          </div>
                        )}
                        <input
                          required
                          name="image"
                          onChange={handleImageChange}
                          type="file"
                          accept="image/*"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">
                        Description (Desc)
                      </label>
                      <textarea
                        required
                        name="desc"
                        value={newProduct.desc}
                        onChange={handleInputChange}
                        rows="4"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all resize-none"
                        placeholder="Enter product details..."
                      ></textarea>
                    </div>

                    <div className="pt-4 flex justify-end gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveTab("products")}
                        className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors shadow-lg disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : null}
                        {isSubmitting ? "Publishing..." : "Publish Product"}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {/* ======================================= */}
            {/* VIEW 3: MANAGE BLOGS                    */}
            {/* ======================================= */}
            {activeTab === "blogs" && (
              <motion.div
                key="blogs"
                variants={pageVariants}
                initial="initial"
                animate="in"
                exit="out"
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">
                        Published Articles
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Categories on the website auto-update from these blogs.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("create-blog")}
                      className="text-sm bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full font-bold transition-colors"
                    >
                      + Write New Blog
                    </button>
                  </div>

                  {isLoading ? (
                    <div className="p-12 flex flex-col items-center justify-center text-gray-400">
                      <Loader2 className="w-8 h-8 animate-spin text-green-500 mb-2" />
                      Loading blogs...
                    </div>
                  ) : blogs.length === 0 ? (
                    <div className="p-12 text-center text-gray-400 font-medium">
                      No blogs published yet. Click &quot;Write New Blog&quot; to add one.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-white border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
                            <th className="p-4 pl-6 w-20">Cover</th>
                            <th className="p-4">Article Title</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Date &amp; Read Time</th>
                            <th className="p-4">Featured</th>
                            <th className="p-4 text-right pr-6">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {blogs.map((blog) => (
                            <tr
                              key={blog._id}
                              className="hover:bg-gray-50/50 transition-colors"
                            >
                              <td className="p-4 pl-6">
                                {blog.image ? (
                                  <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-14 h-10 rounded-lg object-cover border border-gray-200 shadow-sm"
                                  />
                                ) : (
                                  <div className="w-14 h-10 rounded-lg bg-gray-100 flex items-center justify-center border border-gray-200">
                                    <ImageIcon
                                      size={16}
                                      className="text-gray-400"
                                    />
                                  </div>
                                )}
                              </td>
                              <td className="p-4 max-w-md">
                                <p className="text-gray-900 font-bold line-clamp-1">
                                  {blog.title}
                                </p>
                                <p className="text-xs text-gray-400 line-clamp-1 mt-0.5">
                                  {blog.excerpt}
                                </p>
                              </td>
                              <td className="p-4 whitespace-nowrap">
                                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-50 text-teal-700 border border-teal-100">
                                  {blog.category}
                                </span>
                              </td>
                              <td className="p-4 whitespace-nowrap text-xs text-gray-500 font-medium">
                                <div className="flex items-center gap-1.5">
                                  <Calendar size={13} className="text-gray-400" />
                                  {blog.date}
                                </div>
                                <div className="flex items-center gap-1.5 text-gray-400 mt-1">
                                  <Clock size={12} />
                                  {blog.readTime}
                                </div>
                              </td>
                              <td className="p-4 whitespace-nowrap">
                                {blog.featured ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                                    <Star size={12} className="fill-amber-500" />
                                    Featured
                                  </span>
                                ) : (
                                  <span className="text-xs text-gray-400">
                                    Standard
                                  </span>
                                )}
                              </td>
                              <td className="p-4 text-right pr-6">
                                <button
                                  onClick={() => handleDeleteBlog(blog._id)}
                                  title="Delete blog"
                                  className="text-gray-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                                >
                                  <Trash2 size={18} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* ======================================= */}
            {/* VIEW 4: CREATE BLOG                     */}
            {/* ======================================= */}
            {activeTab === "create-blog" && (
              <motion.div
                key="create-blog"
                variants={pageVariants}
                initial="initial"
                animate="in"
                exit="out"
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8 max-w-4xl">
                  <h3 className="font-black text-2xl text-gray-900 mb-2 font-heading">
                    Publish New Blog Article
                  </h3>
                  <p className="text-sm text-gray-500 mb-6">
                    Enter a new category name anytime—it will automatically
                    appear in the website filter tabs.
                  </p>

                  <form className="space-y-6" onSubmit={handleAddBlog}>
                    {/* Title */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">
                        Article Title *
                      </label>
                      <input
                        required
                        name="title"
                        value={newBlog.title}
                        onChange={handleBlogInputChange}
                        type="text"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                        placeholder="e.g., How to Export Spices from India: A First-Shipment Guide"
                      />
                    </div>

                    {/* Category, Date, Read Time */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">
                          Category *
                        </label>
                        <input
                          required
                          list="blog-category-suggestions"
                          name="category"
                          value={newBlog.category}
                          onChange={handleBlogInputChange}
                          type="text"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                          placeholder="e.g., Spices & Sourcing"
                        />
                        <datalist id="blog-category-suggestions">
                          {existingBlogCategories.map((cat) => (
                            <option key={cat} value={cat} />
                          ))}
                        </datalist>
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">
                          Publish Date (Optional)
                        </label>
                        <input
                          name="date"
                          value={newBlog.date}
                          onChange={handleBlogInputChange}
                          type="text"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                          placeholder="e.g., 7 December 2026"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">
                          Read Time
                        </label>
                        <input
                          name="readTime"
                          value={newBlog.readTime}
                          onChange={handleBlogInputChange}
                          type="text"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                          placeholder="e.g., 3 min read"
                        />
                      </div>
                    </div>

                    {/* Author & Role */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">
                          Author Name
                        </label>
                        <input
                          name="author"
                          value={newBlog.author}
                          onChange={handleBlogInputChange}
                          type="text"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">
                          Author Role
                        </label>
                        <input
                          name="authorRole"
                          value={newBlog.authorRole}
                          onChange={handleBlogInputChange}
                          type="text"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                        />
                      </div>
                    </div>

                    {/* Cover Image */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">
                        Upload Cover Image *
                      </label>
                      <div className="flex items-center gap-4">
                        {blogImagePreview ? (
                          <img
                            src={blogImagePreview}
                            alt="Blog Cover Preview"
                            className="w-24 h-16 rounded-xl object-cover border border-gray-200 shadow-sm shrink-0"
                          />
                        ) : (
                          <div className="w-24 h-16 rounded-xl bg-gray-100 flex items-center justify-center border border-dashed border-gray-300 shrink-0 text-gray-400">
                            <ImageIcon size={24} />
                          </div>
                        )}
                        <input
                          required
                          name="image"
                          onChange={handleBlogImageChange}
                          type="file"
                          accept="image/*"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                        />
                      </div>
                    </div>

                    {/* Excerpt */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">
                        Short Summary (Excerpt) *
                      </label>
                      <textarea
                        required
                        name="excerpt"
                        value={newBlog.excerpt}
                        onChange={handleBlogInputChange}
                        rows="2"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all resize-none"
                        placeholder="A crisp 1-2 sentence preview shown on the blog card..."
                      ></textarea>
                    </div>

                    {/* Full Content */}
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">
                        Full Article Content *{" "}
                        <span className="text-xs font-normal text-gray-400">
                          (Press Enter between paragraphs)
                        </span>
                      </label>
                      <textarea
                        required
                        name="content"
                        value={newBlog.content}
                        onChange={handleBlogInputChange}
                        rows="8"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                        placeholder="Paste or write your full article paragraphs here..."
                      ></textarea>
                    </div>

                    {/* Featured Checkbox */}
                    <label className="flex items-center gap-3 cursor-pointer w-max">
                      <input
                        type="checkbox"
                        name="featured"
                        checked={newBlog.featured}
                        onChange={handleBlogInputChange}
                        className="w-5 h-5 rounded accent-green-600 cursor-pointer"
                      />
                      <span className="text-sm font-bold text-gray-700">
                        Mark as Featured Banner Article
                      </span>
                    </label>

                    <div className="pt-4 flex justify-end gap-4">
                      <button
                        type="button"
                        onClick={() => setActiveTab("blogs")}
                        className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex items-center gap-2 bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-600 transition-colors shadow-lg disabled:opacity-70"
                      >
                        {isSubmitting ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : null}
                        {isSubmitting ? "Publishing..." : "Publish Article"}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {/* ======================================= */}
            {/* VIEW 5: PRODUCT QUERIES                 */}
            {/* ======================================= */}
            {activeTab === "queries" && (
              <motion.div
                key="queries"
                variants={pageVariants}
                initial="initial"
                animate="in"
                exit="out"
                transition={{ duration: 0.3 }}
              >
                <div className="flex flex-col gap-6">
                  {isLoading ? (
                    <div className="text-center p-12 text-gray-400 font-medium bg-white rounded-3xl border border-dashed border-gray-200">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-green-500" />
                      Loading your leads...
                    </div>
                  ) : queries.length === 0 ? (
                    <div className="text-center p-12 text-gray-400 font-medium bg-white rounded-3xl border border-dashed border-gray-200">
                      No queries found.
                    </div>
                  ) : (
                    queries.map((query) => (
                      <div
                        key={query._id}
                        className="bg-white rounded-[1.5rem] p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-lg hover:border-green-100 transition-all duration-300 group"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-50">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-2xl font-black text-gray-900 font-heading">
                                {query.name}
                              </h4>
                              {query.company && (
                                <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-md">
                                  {query.company}
                                </span>
                              )}
                            </div>
                            <p className="text-sm font-medium text-gray-400 flex items-center gap-1.5">
                              <Calendar size={14} />
                              {new Date(query.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                }
                              )}
                            </p>
                          </div>
                          <div className="flex-shrink-0">
                            <span
                              className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-full flex items-center gap-2 w-max ${
                                query.status === "New"
                                  ? "bg-blue-50 text-blue-600 border border-blue-100"
                                  : query.status === "In Progress"
                                  ? "bg-amber-50 text-amber-600 border border-amber-100"
                                  : "bg-gray-50 text-gray-600 border border-gray-200"
                              }`}
                            >
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  query.status === "New"
                                    ? "bg-blue-500"
                                    : query.status === "In Progress"
                                    ? "bg-amber-500"
                                    : "bg-gray-400"
                                }`}
                              ></span>
                              {query.status || "NEW"}
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                          <div className="space-y-4">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                              Contact Details
                            </p>
                            <div className="space-y-3">
                              <div className="flex items-center gap-3 text-sm text-gray-700 font-medium bg-gray-50/50 p-3 rounded-xl border border-gray-50">
                                <Mail size={16} className="text-gray-400" />
                                {query.email}
                              </div>
                              <div className="flex items-center gap-3 text-sm text-gray-700 font-medium bg-gray-50/50 p-3 rounded-xl border border-gray-50">
                                <Phone size={16} className="text-gray-400" />
                                {query.phone ? (
                                  query.phone
                                ) : (
                                  <span className="text-gray-400 italic">
                                    Not provided
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="space-y-4">
                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                              Product Interest
                            </p>
                            <div className="flex items-center gap-4 bg-green-50/50 p-4 rounded-xl border border-green-100 group-hover:bg-green-50 transition-colors">
                              <div className="bg-white p-2.5 rounded-lg shadow-sm border border-green-50">
                                <Package size={20} className="text-green-600" />
                              </div>
                              <div className="flex flex-col">
                                <span className="text-xs font-bold text-green-600 uppercase mb-0.5">
                                  {query.productCategory || "Product"}
                                </span>
                                <span className="text-base font-black text-gray-900">
                                  {query.productName}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 relative">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                            <MessageSquare size={14} /> Client Message
                          </p>
                          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap font-medium">
                            {query.message}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}

            {/* ======================================= */}
            {/* VIEW 6: CONTACT US RESPONSES (TABULAR)  */}
            {/* ======================================= */}
            {activeTab === "contacts" && (
              <motion.div
                key="contacts"
                variants={pageVariants}
                initial="initial"
                animate="in"
                exit="out"
                transition={{ duration: 0.3 }}
              >
                <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800">
                        Contact Form Submissions
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Total Enquiries: {contacts.length}
                      </p>
                    </div>
                    <button
                      onClick={fetchContacts}
                      className="text-xs bg-gray-900 hover:bg-green-600 text-white px-4 py-2 rounded-full font-bold transition-colors"
                    >
                      Refresh
                    </button>
                  </div>

                  {isLoading ? (
                    <div className="text-center p-12 text-gray-400 font-medium">
                      <Loader2 className="w-8 h-8 animate-spin mx-auto mb-3 text-purple-500" />
                      Loading contact responses...
                    </div>
                  ) : contacts.length === 0 ? (
                    <div className="text-center p-12 text-gray-400 font-medium">
                      No contact submissions found.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse min-w-[1100px]">
                        <thead>
                          <tr className="bg-white border-b border-gray-100 text-[11px] uppercase tracking-wider text-gray-500 font-bold">
                            <th className="p-4 pl-6">Date</th>
                            <th className="p-4">Buyer &amp; Company</th>
                            <th className="p-4">Contact Info</th>
                            <th className="p-4">Country &amp; Port</th>
                            <th className="p-4">Product &amp; Grade</th>
                            <th className="p-4">Qty / Terms</th>
                            <th className="p-4">Sample</th>
                            <th className="p-4">Message</th>
                            <th className="p-4 pr-6">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50 text-sm">
                          {contacts.map((contact) => (
                            <tr
                              key={contact._id}
                              className="hover:bg-gray-50/70 transition-colors align-top"
                            >
                              {/* Date */}
                              <td className="p-4 pl-6 whitespace-nowrap text-xs text-gray-500 font-medium">
                                {new Date(contact.createdAt).toLocaleDateString(
                                  "en-IN",
                                  {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                  }
                                )}
                                <span className="block text-[11px] text-gray-400 mt-0.5">
                                  {new Date(
                                    contact.createdAt
                                  ).toLocaleTimeString("en-IN", {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </span>
                              </td>

                              {/* Buyer & Company */}
                              <td className="p-4">
                                <p className="font-bold text-gray-900">
                                  {contact.name}
                                </p>
                                {contact.company && (
                                  <span className="inline-block mt-1 bg-purple-50 text-purple-700 border border-purple-100 text-[11px] font-bold px-2 py-0.5 rounded-md">
                                    {contact.company}
                                  </span>
                                )}
                              </td>

                              {/* Email & Phone */}
                              <td className="p-4 space-y-1.5">
                                {contact.email ? (
                                  <a
                                    href={`mailto:${contact.email}`}
                                    className="flex items-center gap-1.5 text-xs font-medium text-teal-700 hover:underline"
                                  >
                                    <Mail size={13} className="shrink-0" />
                                    {contact.email}
                                  </a>
                                ) : (
                                  <span className="text-xs text-gray-400 italic">
                                    No email
                                  </span>
                                )}
                                {contact.phone ? (
                                  <a
                                    href={`tel:${contact.phone}`}
                                    className="flex items-center gap-1.5 text-xs font-medium text-gray-700 hover:text-green-600"
                                  >
                                    <Phone size={13} className="shrink-0" />
                                    {contact.phone}
                                  </a>
                                ) : (
                                  <span className="text-xs text-gray-400 italic block">
                                    No phone
                                  </span>
                                )}
                              </td>

                              {/* Country & Destination Port */}
                              <td className="p-4 space-y-1">
                                <div className="flex items-center gap-1.5 text-xs font-bold text-gray-800">
                                  <Globe
                                    size={13}
                                    className="text-gray-400 shrink-0"
                                  />
                                  {contact.country || "N/A"}
                                </div>
                                <div className="flex items-center gap-1.5 text-xs text-gray-500">
                                  <Anchor
                                    size={13}
                                    className="text-gray-400 shrink-0"
                                  />
                                  {contact.destinationPort || "Port not set"}
                                </div>
                              </td>

                              {/* Product & Grade */}
                              <td className="p-4">
                                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-100">
                                  {contact.product || "General"}
                                </span>
                                <p className="text-xs text-gray-500 mt-1">
                                  Grade:{" "}
                                  <span className="font-semibold text-gray-700">
                                    {contact.grade || "Standard"}
                                  </span>
                                </p>
                              </td>

                              {/* Quantity & Incoterm */}
                              <td className="p-4 whitespace-nowrap">
                                <p className="text-xs font-black text-gray-900">
                                  {contact.quantity || "N/A"}
                                </p>
                                <span className="inline-block mt-1 px-2 py-0.5 rounded bg-gray-100 text-gray-700 text-[11px] font-bold">
                                  {contact.incoterm || "FOB"}
                                </span>
                              </td>

                              {/* Sample Needed */}
                              <td className="p-4 whitespace-nowrap">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                    contact.sampleNeeded === "Yes"
                                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                                      : "bg-gray-100 text-gray-500"
                                  }`}
                                >
                                  {contact.sampleNeeded || "No"}
                                </span>
                              </td>

                              {/* Message */}
                              <td className="p-4 max-w-[240px]">
                                <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-wrap line-clamp-4">
                                  {contact.message}
                                </p>
                              </td>

                              {/* Status */}
                              <td className="p-4 pr-6 whitespace-nowrap">
                                <span
                                  className={`px-3 py-1.5 text-[11px] font-black uppercase tracking-wider rounded-full inline-flex items-center gap-1.5 ${
                                    contact.status === "New"
                                      ? "bg-blue-50 text-blue-600 border border-blue-100"
                                      : contact.status === "In Progress"
                                      ? "bg-amber-50 text-amber-600 border border-amber-100"
                                      : "bg-gray-50 text-gray-600 border border-gray-200"
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      contact.status === "New"
                                        ? "bg-blue-500"
                                        : contact.status === "In Progress"
                                        ? "bg-amber-500"
                                        : "bg-gray-400"
                                    }`}
                                  ></span>
                                  {contact.status || "NEW"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

// Reusable Sidebar Button Component
const SidebarButton = ({ icon: Icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl font-bold transition-all duration-300 ${
      isActive
        ? "bg-gradient-to-r from-green-500/10 to-teal-500/5 text-green-400 border border-green-500/20"
        : "text-gray-400 hover:bg-white/5 hover:text-gray-200"
    }`}
  >
    <Icon size={20} className={isActive ? "text-green-400" : "text-gray-500"} />
    {label}
  </button>
);

export default AdminDashboard;