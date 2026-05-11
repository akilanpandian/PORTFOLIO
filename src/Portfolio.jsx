import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Iridescence from './components/Iridescence';
import akilanProfile from './assets/akilan_profile.jpg';
import { 
  Menu, X, Mail, Github, Linkedin, Phone, 
  Code2, Bot, BrainCircuit, Database, PenTool,
  MapPin, GraduationCap, Trophy, Briefcase,
  CheckCircle2, Radio, ArrowRight, ExternalLink
} from 'lucide-react';

// --- Data ---
const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

const skillsData = [
  {
    category: "Languages & Frameworks",
    icon: <Code2 className="w-6 h-6 text-blue-600" />,
    skills: ["Python", "JavaScript", "React.js", "Node.js", "Next.js", "HTML", "CSS"]
  },
  {
    category: "AI & Automation",
    icon: <Bot className="w-6 h-6 text-blue-600" />,
    skills: ["n8n", "Flowise", "LangChain", "CrewAI", "Agentic RAG", "Prompt Engineering", "MCP", "Tavily API"]
  },
  {
    category: "AI/ML Concepts",
    icon: <BrainCircuit className="w-6 h-6 text-blue-600" />,
    skills: ["LLMs", "Embeddings", "Vector Stores", "RAG", "Generative AI", "Semantic Search"]
  },
  {
    category: "Databases & Backend",
    icon: <Database className="w-6 h-6 text-blue-600" />,
    skills: ["Firebase", "MongoDB", "Prisma ORM", "REST APIs"]
  },
  {
    category: "Tools & Design",
    icon: <PenTool className="w-6 h-6 text-blue-600" />,
    skills: ["Figma", "VS Code", "Git", "GitHub", "Telegram Bot API", "Hugging Face"]
  }
];

const projectsData = [
  {
    title: "Real-Time AI Research Engine",
    badge: "n8n + Telegram + Tavily",
    description: "Broke the AI knowledge cutoff barrier by building a live research agent using n8n. A user sends a research query to a Telegram bot, and the n8n agent uses Tavily via MCP to browse the live web, extract results, and synthesize findings into a formatted summary.",
    steps: [
      "User sends query via Telegram Bot",
      "n8n workflow is triggered",
      "Tavily MCP searches the live web",
      "Agent synthesizes & summarizes data",
      "Formatted response is delivered to Telegram"
    ],
    tags: ["n8n", "Tavily MCP", "Telegram Bot API", "AI Agent"],
    demoLink: "https://drive.google.com/file/d/1tPdIpbMfUGoF0ACffsdY4R3gzA7qliM8/view?usp=sharing",
    insight: "Key Insight: Uses Model Context Protocol (MCP) to treat the live web as a native tool."
  },
  {
    title: "Jewelry Shop AI Assistant",
    badge: "Flowise + Gemini + HuggingFace",
    description: "Built a full RAG pipeline in Flowise for a luxury jewelry brand. Ingested a product catalogue PDF, split into semantic chunks, embedded with Qwen3-Embedding-8B, and powered a conversational assistant with Gemini Flash.",
    steps: [
      "PDF catalogue ingested via Document Loader",
      "Recursive Text Splitter: 1000-char chunks",
      "Qwen3-Embedding-8B converts chunks to vectors",
      "User query -> Retrieval QA Chain -> Gemini Flash",
      "Conversation Buffer Memory tracks follow-ups"
    ],
    tags: ["Flowise", "Google Gemini Flash", "Hugging Face", "RAG", "Vector Store"],
    demoLink: "https://drive.google.com/file/d/1GDRg2SbwgBlUn9AhRYikL_FEYGlF8DfX/view?usp=sharing",
    insight: "Can list products by material & give real-time pricing — zero hallucinations."
  },
  {
    title: "Intelligent Banking Assistant Agent",
    badge: "Flowise + Gemini + Custom Tools",
    description: "Built a multi-step agentic RAG system for banking. Uses prompt moderation for safety, retrieves interest data, performs EMI calculations via custom JS tool, and generates expert responses.",
    steps: [
      "Query enters Moderation node (safety check)",
      "Gemini identifies retrieval + calculation needed",
      "Retriever fetches rate from Vector Store",
      "Custom JS Tool calculates exact EMI",
      "Final expert response formatted via Chat Prompt"
    ],
    tags: ["Flowise", "Google Gemini", "Custom Tools", "RAG", "Moderation", "JS"],
    demoLink: "https://drive.google.com/file/d/133_ycf_7rqbWv9dfLgZAoHuAYu1yoMnc/view?usp=sharing",
    insight: "Safety-first: All queries pass through moderation before taking action."
  }
];

const certificationsData = [
  { icon: <Radio className="w-6 h-6 text-blue-600" />, name: "Introduction to IoT", issuer: "NPTEL", link: "https://drive.google.com/file/d/1bbb5XpvMYZFzN7RQZZrSCmF7Zh8uSiuN/view?usp=sharing" },
  { icon: <ExternalLink className="w-6 h-6 text-blue-600" />, name: "CCNA: Networks", issuer: "Cisco", link: "https://drive.google.com/file/d/1xRd2TtjI-rRfPwjAmCNJcF1zR-aNT-tb/view?usp=sharing" },
  { icon: <Database className="w-6 h-6 text-blue-600" />, name: "Cloud Computing", issuer: "EduSkills", link: "https://drive.google.com/file/d/1WBXea6-7c9m-dVlKhgSQGpSsh5C2ewNZ/view?usp=sharing" },
  { icon: <Database className="w-6 h-6 text-blue-600" />, name: "MongoDB Certification", issuer: "MongoDB", link: "https://drive.google.com/file/d/16QG-_gAXm25IdbvMaY6EaCnxAkrugsSs/view?usp=sharing" },
  { icon: <Briefcase className="w-6 h-6 text-blue-600" />, name: "AI/ML Internship", issuer: "InternPE", link: "https://drive.google.com/file/d/1TylHJNN9BoJZT56Ez2xWoE1_t46BGt3u/view?usp=sharing" }
];

const experienceData = [
  {
    title: "AI Systems Intern",
    company: "InternPE",
    period: "Recent",
    location: "Remote",
    description: [
      "Developed intelligent AI models and automation workflows",
      "Collaborated on agentic RAG system implementations",
      "Optimized model performance and inference speed"
    ],
    certificate: "https://drive.google.com/file/d/1TylHJNN9BoJZT56Ez2xWoE1_t46BGt3u/view?usp=sharing"
  },
  {
    title: "Full Stack Developer Intern",
    company: "KPR Info Tech",
    period: "Nov 2025 – Dec 2025",
    location: "Chennai, India",
    description: [
      "Built a full-stack Ticket Booking web application",
      "Designed responsive UI and managed complex backend integrations",
      "Optimized deployment workflows and UX performance"
    ],
    certificate: "https://drive.google.com/file/d/12SrIIsPonLWXmWxp5gZ5lkE8wX7Ukbhg/view?usp=sharing"
  }
];

// --- Components ---
const SectionHeader = ({ label, title, subtitle }) => (
  <div className="mb-12">
    <p className="text-blue-300 uppercase tracking-widest text-[10px] font-bold mb-3 drop-shadow-md">{label}</p>
    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight drop-shadow-lg">{title}</h2>
    <div className="w-20 h-1.5 bg-white/20 mb-8 rounded-full backdrop-blur-sm"></div>
    {subtitle && <p className="text-white/80 max-w-2xl text-lg leading-relaxed drop-shadow-sm font-medium">{subtitle}</p>}
  </div>
);

// --- Variants ---
const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function Portfolio() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => setFormStatus(null), 5000);
  };

  return (
    <div className="min-h-screen text-white font-sans selection:bg-blue-500/30 selection:text-white relative overflow-hidden">
      
      {/* Iridescence Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <Iridescence 
          color={[0.5, 0.6, 0.8]}
          mouseReact
          amplitude={0.1}
          speed={1}
        />
      </div>

      <div className="relative z-10">
        {/* 1. NAVBAR */}
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-950/20 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#home" className="text-white font-bold text-2xl tracking-tighter drop-shadow-md">
            {'Akilan Pandian.D'}
          </a>
          
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-white/70 hover:text-white font-medium transition-all text-sm uppercase tracking-wider drop-shadow-sm">
                {link.name}
              </a>
            ))}
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="md:hidden absolute top-full left-0 right-0 bg-slate-900/90 backdrop-blur-2xl py-8 px-6 flex flex-col space-y-4 border-t border-white/10">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-white hover:text-blue-400 text-lg font-bold uppercase">{link.name}</a>
            ))}
          </motion.div>
        )}
      </nav>

      {/* 2. EXECUTIVE SUMMARY (FRONT PAGE) */}
      <section id="home" className="min-h-screen flex items-center pt-48 pb-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Summary */}
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-start text-left order-2 lg:order-1">
              <motion.div variants={fadeUpVariant} className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full text-[10px] font-bold mb-8 uppercase tracking-widest">
                Executive Summary
              </motion.div>
              
              <motion.h1 variants={fadeUpVariant} className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[1.1] mb-8 tracking-tighter drop-shadow-2xl">
                Akilan <br /> Pandian.D
              </motion.h1>
              
              <motion.div variants={fadeUpVariant} className="space-y-6 text-lg md:text-xl text-white/90 leading-relaxed max-w-xl font-medium mb-12 drop-shadow-sm">
                <p>
                  I'm a Computer Science student at <span className="text-white font-bold underline decoration-white/30 underline-offset-8">Chennai Institute of Technology</span>, dedicated to building autonomous systems that actually work.
                </p>
                <p>
                  My focus is on <span className="text-blue-300 font-bold">Agentic AI</span> — the next evolution of RAG where models don't just answer questions, but use tools to execute complex workflows.
                </p>
                <p>
                  I specialize in architecting intelligent automation pipelines using <span className="text-white font-bold">n8n</span> and <span className="text-white font-bold">Flowise</span>, transforming static LLMs into dynamic, reasoning agents that drive real business value.
                </p>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="flex flex-col sm:flex-row gap-6 mb-12 w-full sm:w-auto">
                <a href="#projects" className="px-10 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3">
                  View Projects <ArrowRight size={20} />
                </a>
                <a href="https://drive.google.com/file/d/1UJdvAmm0AZPZloSlj_XeW75_zuLIG1az/view?usp=sharing" target="_blank" rel="noreferrer" className="px-10 py-4 bg-white/10 backdrop-blur-md text-white rounded-xl font-bold text-lg border border-white/20 hover:bg-white/20 transition-all flex items-center justify-center gap-3">
                  View Resume
                </a>
              </motion.div>

              <motion.div variants={fadeUpVariant} className="flex gap-10 text-white/50">
                {[
                  { icon: <Mail size={22} />, href: "mailto:akilanpandiand@gmail.com" },
                  { icon: <Linkedin size={22} />, href: "https://www.linkedin.com/in/akilan-pandian-d-883560334" },
                  { icon: <Github size={22} />, href: "https://github.com/akilanpandian" }
                ].map((item, i) => (
                  <a key={i} href={item.href} target="_blank" rel="noreferrer" className="hover:text-white transition-all hover:scale-125 drop-shadow-lg">
                    {item.icon}
                  </a>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Column: Image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative order-1 lg:order-2 flex justify-center"
            >
              <div className="relative group">
                {/* Decorative Elements */}
                <div className="absolute -inset-4 bg-gradient-to-tr from-blue-600/20 to-purple-600/20 rounded-[40px] blur-2xl group-hover:opacity-100 transition-opacity opacity-70"></div>
                
                {/* Image Container */}
                <div className="relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] rounded-full overflow-hidden border-2 border-white/30 shadow-2xl backdrop-blur-sm group-hover:border-blue-400/50 transition-all duration-500 -translate-y-16 lg:-translate-y-32">
                  <img 
                    src={akilanProfile} 
                    alt="Akilan Pandian.D" 
                    className="w-full h-full object-cover object-[center_15%] transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
                </div>
                
                {/* Subtle Floating Badge */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-6 -right-6 px-6 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl"
                >
                  <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest mb-1">Based in</p>
                  <p className="text-white font-bold">Chennai, India</p>
                </motion.div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 4. SKILLS SECTION */}
      <section id="skills" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="EXPERTISE" title="My Technical Ecosystem" subtitle="A comprehensive toolkit for developing modern, intelligent software." />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillsData.map((category, i) => (
              <motion.div key={i} whileHover={{ y: -5 }} className="p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl hover:bg-white/15 transition-all flex flex-col group">
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 text-blue-300 transition-transform group-hover:scale-110 border border-white/10">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-6 drop-shadow-sm">{category.category}</h3>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {category.skills.map((skill, j) => (
                    <span key={j} className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-sm font-bold text-white/70 hover:bg-white hover:text-blue-600 transition-colors cursor-default">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PROJECTS SECTION */}
      <section id="projects" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="SHOWCASE" title="Selected AI Projects" subtitle="Live demonstrations of agentic workflows and RAG implementations." />
          <div className="space-y-20">
            {projectsData.map((project, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="group">
                <div className="p-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[32px] group-hover:bg-white/20 transition-all duration-500">
                  <div className="grid lg:grid-cols-2 gap-16">
                    <div>
                      <div className="flex items-center gap-3 mb-6">
                         <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-bold uppercase tracking-widest">{project.badge}</span>
                      </div>
                      <h3 className="text-3xl font-bold text-slate-950 mb-6 tracking-tight">{project.title}</h3>
                      <p className="text-slate-800 text-lg mb-8 leading-relaxed font-medium">{project.description}</p>
                      
                      <div className="space-y-4 mb-8">
                        <p className="text-blue-600 font-bold uppercase tracking-widest text-[10px]">Architecture</p>
                        <ol className="space-y-3">
                          {project.steps.map((step, j) => (
                            <li key={j} className="flex items-center gap-4 text-slate-800">
                              <span className="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-600 font-bold text-sm flex-shrink-0">{j + 1}</span>
                              <span className="text-base font-semibold">{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                    
                    <div className="flex flex-col justify-between">
                      <div className="p-8 bg-white border border-slate-100 rounded-2xl text-slate-500 font-semibold text-lg italic leading-relaxed shadow-sm mb-10">
                         "{project.insight}"
                      </div>
                      <div>
                        <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mb-4">Tech Stack</p>
                        <div className="flex flex-wrap gap-2 mb-10">
                          {project.tags.map((tag, j) => (
                            <span key={j} className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg text-xs font-bold">{tag}</span>
                          ))}
                        </div>
                        {project.demoLink && (
                          <a href={project.demoLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-xl shadow-slate-900/10 w-full sm:w-auto justify-center group/btn">
                            Watch Video Demo <ExternalLink size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPERIENCE SECTION */}
      <section id="experience" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="RESUME" title="Work Experience" />
          <div className="space-y-12">
            {experienceData.map((exp, i) => (
              <motion.div key={i} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUpVariant} className="relative p-10 bg-white/40 backdrop-blur-md border border-white/50 rounded-[32px] shadow-sm">
                 <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8 mb-10">
                   <div>
                     <h3 className="text-2xl font-bold text-slate-900 mb-1">{exp.title}</h3>
                     <p className="text-xl text-blue-600 font-bold">{exp.company}</p>
                   </div>
                   <div className="text-right">
                     <p className="px-4 py-1 bg-blue-50 text-blue-700 rounded-full font-bold text-xs inline-block mb-3">{exp.period}</p>
                     <p className="text-slate-500 flex items-center justify-end gap-2 font-bold text-sm uppercase tracking-wider"><MapPin size={18} className="text-blue-600"/> {exp.location}</p>
                   </div>
                 </div>
                 <ul className="space-y-4 text-slate-800 text-lg font-medium mb-12">
                   {exp.description.map((item, idx) => (
                     <li key={idx} className="flex gap-4 items-start"><CheckCircle2 size={24} className="text-blue-600 flex-shrink-0 mt-1" /> {item}</li>
                   ))}
                 </ul>
                 <a href={exp.certificate} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 px-8 py-4 bg-white border border-slate-200 text-slate-900 rounded-xl font-bold hover:bg-slate-50 hover:border-blue-600 hover:text-blue-600 transition-all uppercase text-xs tracking-widest">
                   View Internship Certificate <ExternalLink size={18} />
                 </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CERTIFICATIONS SECTION */}
      <section id="certifications" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="VERIFIED" title="Certifications" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {certificationsData.map((cert, i) => (
              <motion.div key={i} whileHover={{ y: -5 }} className="h-full">
                <a href={cert.link} target="_blank" rel="noreferrer" className="p-8 bg-white/40 backdrop-blur-md border border-white/50 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-slate-200 transition-all flex flex-col items-center text-center h-full group">
                  <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-all shadow-sm">
                    {cert.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight tracking-tight">{cert.name}</h3>
                  <p className="text-blue-600 font-bold uppercase tracking-widest text-[10px] mb-8">{cert.issuer}</p>
                  <div className="mt-auto pt-6 w-full border-t border-slate-200">
                    <span className="text-slate-400 font-bold flex items-center justify-center gap-2 group-hover:text-blue-600 transition-colors text-[10px] tracking-widest uppercase">
                      View Document <ArrowRight size={14} />
                    </span>
                  </div>
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section id="contact" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader label="CONNECT" title="Get in Touch" subtitle="Let's build something intelligent together." />
          <div className="grid lg:grid-cols-12 gap-16 items-start">
             <div className="lg:col-span-5 space-y-4">
                {[
                  { icon: <Mail />, label: "EMAIL", val: "akilanpandiand@gmail.com", href: "mailto:akilanpandiand@gmail.com" },
                  { icon: <Linkedin />, label: "LINKEDIN", val: "Akilan Pandian D", href: "https://www.linkedin.com/in/akilan-pandian-d-883560334" },
                  { icon: <Github />, label: "GITHUB", val: "akilanpandian", href: "https://github.com/akilanpandian" }
                ].map((item, i) => (
                  <a key={i} href={item.href} target="_blank" rel="noreferrer" className="p-8 bg-white/40 backdrop-blur-md border border-white/50 rounded-2xl flex items-center gap-6 hover:shadow-lg transition-all group">
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-lg font-bold text-slate-900 tracking-tight">{item.val}</p>
                    </div>
                  </a>
                ))}
             </div>

             <div className="lg:col-span-7 bg-white/40 backdrop-blur-md p-10 rounded-[32px] border border-white/50 shadow-xl shadow-slate-200/50">
                <form onSubmit={handleContactSubmit} className="space-y-8">
                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">YOUR NAME</label>
                      <input type="text" required className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all" placeholder="Akilan Pandian" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">YOUR EMAIL</label>
                      <input type="email" required className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all" placeholder="akilan@ai.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-2">MESSAGE</label>
                    <textarea rows="5" required className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-bold focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all resize-none" placeholder="Tell me about your project..."></textarea>
                  </div>
                  <button type="submit" className="w-full py-5 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-xl shadow-slate-900/10 flex justify-center items-center gap-4 group">
                    Send Message <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  {formStatus === 'success' && <motion.p initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} className="text-green-600 font-bold text-center text-lg">Message sent successfully! ⚡</motion.p>}
                </form>
             </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="py-20 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <a href="#home" className="text-slate-900 font-bold text-3xl tracking-tighter mb-8 block">Akilan Pandian.D</a>
          <p className="text-slate-500 max-w-lg mx-auto mb-12 text-lg font-medium leading-relaxed">Engineering the future of autonomous systems and intelligent agentic workflows.</p>
          <div className="flex flex-wrap justify-center gap-10 mb-12 text-slate-400 font-bold text-xs tracking-widest uppercase">
             <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
             <a href="#projects" className="hover:text-blue-600 transition-colors">Projects</a>
             <a href="#experience" className="hover:text-blue-600 transition-colors">Experience</a>
          </div>
          <p className="text-slate-400 font-bold text-xs tracking-widest">© 2026 AKILAN PANDIAN D. BUILT FOR THE FUTURE.</p>
        </div>
      </footer>
      </div>
    </div>
  );
}
