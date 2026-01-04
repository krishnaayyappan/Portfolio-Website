import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; 
import emailjs from '@emailjs/browser'; 
import { FaGithub, FaLinkedin, FaEnvelope, FaLaptopCode, FaAward, FaScroll, FaMapMarkerAlt, FaPhoneAlt, FaChevronLeft, FaChevronRight, FaExpand, FaTimes, FaPaperPlane } from 'react-icons/fa';

// --- DATA CONFIGURATION ---
const resumeData = {
  name: "Krishna S Ayyappan",
  role: "Full Stack Developer",
  location: "Nagercoil, Tamil Nadu",
  summary: "Engineering graduate with a strong foundation in computer science and practical experience in MERN full stack development. Adaptable, quick learner with strong problem-solving abilities.",
  stats: [
    { label: "CGPA", value: "8.84" },
    { label: "Experience", value: "2 Interns" },
    { label: "Projects", value: "3 Major" }
  ],
  internships: [
    {
      company: "Ace Wix Technologies",
      logo: "/image/acewix.jpeg", 
      role: "Full Stack Intern - MERN",
      duration: "Jun 2025 - Aug 2025",
      desc: "Developed a MERN-based full-stack application with authentication, dynamic routing, and API integration. Designed scalable back-end logic."
    },
    {
      company: "TechNeat Info Solutions",
      logo: "/image/techneat.jpeg",
      role: "Full Stack Intern - MERN",
      duration: "May 2024 - June 2024",
      desc: "Contributed to MERN stack development with a focus on front-end components. Gained hands-on experience with full-stack architecture and deployment."
    }
  ],
  projects: [
    {
      title: "SkillBridge AI",
      category: "MERN Stack | AI Platform",
      description: "AI job-matching platform with authentication, job filtering, and feedback. Optimized responsive multi-page UI by ~20%.",
      images: [
        "/image/sb1.jpeg", 
        "/image/sb2.jpeg",
        "/image/sb3.jpeg",
        "/image/sb4.jpeg",
        "/image/sb5.jpeg"
      ] 
    },
    {
      title: "CampusConnect",
      category: "Full Stack System",
      description: "Role-based attendance system supporting 3 user roles. Designed dashboards analyzing 300+ attendance records.",
      images: [
        "/image/cc1.jpeg",
        "/image/cc2.jpeg",
        "/image/cc3.jpeg",
        "/image/cc4.jpeg",
        "/image/cc5.jpeg"
      ]
    },
  ],
  certifications: [
    "MERN Stack Fundamentals - Great Learning",
    "Core Java - Internshala",
    "Web Development - AcmeGrade",
    "Digital Marketing - Google",
    "Python Programming - Great Learning"
  ],
  achievements: [
    {
      title: "Paper Presentation",
      desc: "Presented on 'Siamese Neural Network in IDS' (Intrusion Detection Systems)."
    },
    {
      title: "University Leadership",
      desc: "Served as Student Ambassador & Secretary of the Placement & Career Cell."
    },
    {
      title: "Event Organization",
      desc: "Organized department-level events and coordinated technical activities."
    },
    {
      title: "Extracurricular",
      desc: "Active Member of Scouts and Guides since 2015."
    }
  ],
  contact: {
      email: "krishnaofficial0112@gmail.com",
      phone: "+91 8248572839",
      address: "Nagercoil, Tamil Nadu"
  }
};

// --- ANIMATION VARIANTS ---
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

// --- COMPONENT: ROBUST IMAGE CAROUSEL ---
const ImageCarousel = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleNext = useCallback((e) => {
    if(e) e.stopPropagation();
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const handlePrev = useCallback((e) => {
    if(e) e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  useEffect(() => {
    if (isExpanded || !images || images.length <= 1) return;
    const interval = setInterval(() => { handleNext(); }, 3000);
    return () => clearInterval(interval);
  }, [isExpanded, images, handleNext]);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-full bg-[#1e1e24] flex items-center justify-center text-gray-500 font-bold text-2xl">{title}</div>
    );
  }

  return (
    <>
      <div className="relative w-full h-full group cursor-pointer overflow-hidden bg-[#16161a]" onClick={() => setIsExpanded(true)}>
        <AnimatePresence initial={false}>
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt={`${title} view`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {e.target.style.display='none';}} 
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center z-10">
            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-75 group-hover:scale-100 bg-black/50 p-3 rounded-full text-white backdrop-blur-sm">
                <FaExpand size={24} />
            </div>
        </div>
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {images.map((_, idx) => (
              <div key={idx} className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${idx === currentIndex ? 'bg-accent' : 'bg-white/50'}`} />
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div key="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4" onClick={() => setIsExpanded(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-6xl max-h-[90vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
               <button onClick={() => setIsExpanded(false)} className="absolute -top-12 right-0 text-white hover:text-accent transition z-50 flex items-center gap-2">Close <FaTimes size={24} /></button>
               <img src={images[currentIndex]} alt="Expanded view" className="max-w-full max-h-[85vh] object-contain rounded-sm shadow-2xl" />
               <button onClick={handlePrev} className="absolute -left-2 md:-left-12 top-1/2 -translate-y-1/2 text-white hover:text-accent transition p-2"><FaChevronLeft size={40} /></button>
               <button onClick={handleNext} className="absolute -right-2 md:-right-12 top-1/2 -translate-y-1/2 text-white hover:text-accent transition p-2"><FaChevronRight size={40} /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  const form = useRef();
  const [formData, setFormData] = useState({ user_name: '', user_email: '', message: '' });
  const [status, setStatus] = useState(''); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus('sending');

    // --- YOUR EMAILJS CREDENTIALS ---
    const SERVICE_ID = 'service_gmail';      
    const PUBLIC_KEY = 'pndP_5RCc0jPd-5Rz';   
    const ADMIN_TEMPLATE_ID = 'template_raehp4b'; 
    const REPLY_TEMPLATE_ID = 'template_2wwdfcm'; 
    // --------------------------------

    // 1. Send Email to YOU (Admin)
    emailjs.sendForm(SERVICE_ID, ADMIN_TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          console.log('Admin email sent');
          
          // 2. Send Auto-Reply to USER
          emailjs.send(SERVICE_ID, REPLY_TEMPLATE_ID, formData, PUBLIC_KEY)
            .then(() => {
               console.log('Auto-reply sent');
               setStatus('success');
               setFormData({ user_name: '', user_email: '', message: '' }); 
               alert("Message sent! Check your inbox for a confirmation.");
            });
      }, (error) => {
          console.log(error.text);
          setStatus('error');
          alert("Failed to send message. Please check your internet connection.");
      });
  };

  return (
    <div className="bg-dark min-h-screen text-white font-sans overflow-x-hidden selection:bg-accent selection:text-dark">
      
      {/* NAVBAR */}
      <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: "easeOut" }} className="flex justify-between items-center px-6 md:px-10 py-6 max-w-7xl mx-auto sticky top-0 z-40 bg-dark/90 backdrop-blur-md border-b border-gray-800">
        <div className="text-2xl font-bold tracking-tighter cursor-pointer">KSA<span className="text-accent">.</span></div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          {['About', 'Experience', 'Projects', 'Awards', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white hover:text-accent transition duration-300 relative group">{item} <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-accent transition-all group-hover:w-full"></span></a>
          ))}
        </div>
        <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} href="#contact" className="bg-accent text-dark px-5 py-2 font-bold text-sm hover:bg-white transition rounded-sm shadow-[0_0_15px_rgba(255,174,0,0.3)]">Hire Me</motion.a>
      </motion.nav>

      {/* HERO */}
      <section id="about" className="min-h-[85vh] flex items-center px-6 md:px-10 relative pt-20 md:pt-0 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="order-2 lg:order-1">
            <motion.div variants={fadeInUp} className="flex items-center gap-3 mb-6"><div className="h-[2px] w-12 bg-accent"></div><p className="text-accent font-semibold tracking-widest uppercase text-sm">{resumeData.role}</p></motion.div>
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] md:leading-[0.9] mb-6 md:mb-8">Krishna <br /> Ayyappan<span className="text-accent">.</span></motion.h1>
            <motion.p variants={fadeInUp} className="text-textGray text-base md:text-lg max-w-lg mb-8 leading-relaxed">{resumeData.summary}</motion.p>
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
              <motion.a whileHover={{ scale: 1.05, backgroundColor: "#fff", color: "#16161a" }} whileTap={{ scale: 0.95 }} href="#projects" className="bg-transparent text-white border-2 border-white px-8 py-3 font-bold transition duration-300 w-full sm:w-auto text-center">View Work</motion.a>
              <div className="flex gap-4">
                {[{ icon: FaLinkedin, link: "https://linkedin.com/in/krishna-ayyappan" }, { icon: FaGithub, link: "https://github.com/Krishna-Ayyappan" }].map((social, idx) => (
                  <motion.a key={idx} whileHover={{ y: -5, color: "#ffae00" }} href={social.link} target="_blank" rel="noreferrer" className="p-3 bg-card rounded-full text-white transition border border-gray-700 hover:border-accent"><social.icon size={20} /></motion.a>
                ))}
              </div>
            </motion.div>
            <motion.div variants={fadeInUp} className="grid grid-cols-3 gap-4 mt-12 border-t border-gray-800 pt-8">
                {resumeData.stats.map((stat, i) => (<div key={i}><motion.h3 initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 + (i * 0.2) }} className="text-2xl md:text-4xl font-bold text-white">{stat.value}</motion.h3><p className="text-xs md:text-sm text-gray-500 uppercase mt-1">{stat.label}</p></div>))}
            </motion.div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: "circOut" }} className="relative order-1 lg:order-2 w-full max-w-[400px] lg:max-w-none mx-auto">
            <motion.div whileHover={{ scale: 1.02 }} className="bg-card w-full aspect-[3/4] lg:h-[600px] relative z-10 rounded-sm border border-gray-800 overflow-hidden group shadow-2xl">
                <img src="/image/profile.jpeg" alt="Krishna S Ayyappan" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-700" onError={(e) => {e.target.style.display='none';}} />
            </motion.div>
            <motion.div initial={{ x: 0, y: 0 }} animate={{ x: -20, y: -20 }} transition={{ repeat: Infinity, repeatType: "reverse", duration: 4 }} className="absolute -bottom-6 -left-6 w-full h-full border-2 border-accent/20 -z-0"></motion.div>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-24 px-6 md:px-10 bg-[#131316]">
        <div className="max-w-7xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={fadeInUp} className="mb-16">
                <p className="text-accent uppercase tracking-widest text-sm font-bold mb-2">Experience</p>
                <h2 className="text-3xl md:text-5xl font-bold">My Professional <br /> Internships.</h2>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {resumeData.internships.map((job, index) => (
                    <motion.div key={index} variants={fadeInUp} whileHover={{ y: -10, borderColor: "#ffae00" }} className="group bg-card p-8 md:p-10 border-l-4 border-accent border-t border-r border-b border-transparent transition-all duration-300 shadow-lg relative">
                        <div className="mb-6 h-12 flex items-center">
                            <img src={job.logo} alt={job.company} className="h-full w-auto object-contain transition-transform duration-300 transform group-hover:-translate-y-1" />
                        </div>
                        <div className="flex justify-between items-start mb-4 flex-wrap gap-2">
                            <h3 className="text-2xl font-bold text-white">{job.company}</h3>
                            <span className="text-xs font-bold bg-dark px-3 py-1 rounded text-accent border border-accent/20">{job.duration}</span>
                        </div>
                        <h4 className="text-lg text-gray-300 mb-6 flex items-center gap-2"><FaLaptopCode className="text-accent"/> {job.role}</h4>
                        <p className="text-gray-400 leading-relaxed text-sm md:text-base">{job.desc}</p>
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 md:px-10 bg-dark">
        <div className="max-w-7xl mx-auto">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="mb-16 flex flex-col md:flex-row justify-between items-end gap-4">
                <div><p className="text-accent uppercase tracking-widest text-sm font-bold mb-2">Portfolio</p><h2 className="text-3xl md:text-5xl font-bold">Featured Projects.</h2></div>
                <motion.a whileHover={{ x: 5, color: "#ffae00" }} href="https://github.com/Krishna-Ayyappan" className="text-gray-400 border-b border-gray-600 hover:border-accent transition pb-1">See all on GitHub →</motion.a>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {resumeData.projects.map((proj, index) => (
                    <motion.div key={index} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ delay: index * 0.2 }} className="group cursor-default">
                        <div className="bg-card aspect-video mb-6 overflow-hidden relative border border-gray-800 rounded-sm shadow-xl hover:shadow-accent/10 transition-shadow duration-500">
                            <ImageCarousel images={proj.images} title={proj.title} />
                        </div>
                        <h3 className="text-2xl md:text-3xl font-bold group-hover:text-accent transition duration-300">{proj.title}</h3>
                        <p className="text-sm text-accent mt-2 uppercase tracking-wide font-medium">{proj.category}</p>
                        <p className="text-gray-400 mt-4 leading-relaxed max-w-md">{proj.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* AWARDS */}
      <section id="awards" className="py-24 px-6 md:px-10 bg-[#0f0f11] border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
                <div className="flex items-center gap-3 mb-8"><FaScroll className="text-accent text-2xl" /><h3 className="text-3xl font-bold">Certifications</h3></div>
                <div className="space-y-4">
                    {resumeData.certifications.map((cert, i) => (
                        <motion.div key={i} variants={fadeInUp} whileHover={{ x: 10, backgroundColor: "#242629" }} className="p-5 rounded-sm border border-gray-800 flex items-center gap-4 hover:border-accent transition group cursor-default bg-transparent">
                            <span className="text-accent font-bold opacity-50 group-hover:opacity-100 font-mono">0{i+1}.</span><p className="font-medium text-gray-300 group-hover:text-white">{cert}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
                <div className="flex items-center gap-3 mb-8"><FaAward className="text-accent text-2xl" /><h3 className="text-3xl font-bold">Achievements</h3></div>
                <div className="space-y-8">
                    {resumeData.achievements.map((ach, i) => (
                        <motion.div key={i} variants={fadeInUp} className="relative pl-8 border-l-2 border-gray-700 hover:border-accent transition duration-500">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-[#0f0f11]"></div>
                            <h4 className="text-xl font-bold text-white mb-2">{ach.title}</h4><p className="text-gray-400 text-sm leading-relaxed">{ach.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
      </section>

      {/* CONTACT (CUSTOMIZED FORM) */}
      <section id="contact" className="py-24 px-6 md:px-10 bg-dark relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Let's work together.</h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">I am currently open for full-stack opportunities.</p>
            
            {/* EMAIL JS FORM */}
            <form ref={form} onSubmit={sendEmail} className="max-w-lg mx-auto bg-card p-8 rounded-sm shadow-2xl border border-gray-800 mb-12 text-left">
                <div className="mb-6">
                    <label className="block text-gray-400 text-sm uppercase tracking-wide mb-2">Name</label>
                    <input type="text" name="user_name" value={formData.user_name} onChange={handleChange} required className="w-full bg-dark border border-gray-700 p-3 text-white focus:border-accent outline-none rounded-sm transition" placeholder="John Doe" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-400 text-sm uppercase tracking-wide mb-2">Email</label>
                    <input type="email" name="user_email" value={formData.user_email} onChange={handleChange} required className="w-full bg-dark border border-gray-700 p-3 text-white focus:border-accent outline-none rounded-sm transition" placeholder="john@example.com" />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-400 text-sm uppercase tracking-wide mb-2">Message</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} required rows="4" className="w-full bg-dark border border-gray-700 p-3 text-white focus:border-accent outline-none rounded-sm transition" placeholder="Hello Krishna..." />
                </div>
                <button type="submit" disabled={status === 'sending'} className="w-full bg-accent text-dark font-bold py-4 hover:bg-white transition duration-300 flex items-center justify-center gap-2">
                    {status === 'sending' ? 'Sending...' : <>Send Message <FaPaperPlane /></>}
                </button>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-800 pt-10 text-center md:text-left">
                {[{ icon: FaEnvelope, label: "Email", val: resumeData.contact.email }, { icon: FaPhoneAlt, label: "Phone", val: resumeData.contact.phone }, { icon: FaMapMarkerAlt, label: "Location", val: resumeData.contact.address }].map((item, idx) => (
                  <motion.div key={idx} whileHover={{ y: -5 }} className="flex flex-col items-center md:items-start p-4 hover:bg-card rounded transition"><item.icon className="text-accent mb-3 text-xl"/><p className="text-gray-500 text-xs uppercase tracking-widest mb-1">{item.label}</p><p className="text-white font-medium break-all">{item.val}</p></motion.div>
                ))}
            </div>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 text-center bg-[#0f0f11] border-t border-gray-900">
        <div className="flex justify-center gap-8 mb-6">
            <motion.a whileHover={{ y: -5, color: "#ffae00" }} href="https://github.com/Krishna-Ayyappan" target="_blank" rel="noreferrer" className="text-gray-500 transition"><FaGithub size={28} /></motion.a>
            <motion.a whileHover={{ y: -5, color: "#ffae00" }} href="https://linkedin.com/in/krishna-ayyappan" target="_blank" rel="noreferrer" className="text-gray-500 transition"><FaLinkedin size={28} /></motion.a>
            <motion.a whileHover={{ y: -5, color: "#ffae00" }} href={`mailto:${resumeData.contact.email}`} className="text-gray-500 transition"><FaEnvelope size={28} /></motion.a>
        </div>
        <p className="text-gray-600 text-sm">&copy; 2026 Krishna S Ayyappan. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;