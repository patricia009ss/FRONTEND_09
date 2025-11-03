"use client";
import React, { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Code,
  Briefcase,
  User,
  Award,
  ChevronDown,
  ExternalLink,
  Palette,
  Layers,
  Sparkles,
  X,
  Send,
} from "lucide-react";

export default function Portfolio(): JSX.Element {
  const [scrollY, setScrollY] = useState<number>(0);
  const [mousePosition, setMousePosition] = useState<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const [showEmailModal, setShowEmailModal] = useState<boolean>(false);
  const [emailForm, setEmailForm] = useState<{
    name: string;
    email: string;
    subject: string;
    message: string;
  }>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    const handleMouseMove = (e: MouseEvent) =>
      setMousePosition({ x: e.clientX, y: e.clientY });

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const handleEmailSubmit = () => {
    const mailtoLink = `mailto:hello@example.com?subject=${encodeURIComponent(
      emailForm.subject
    )}&body=${encodeURIComponent(
      `Name: ${emailForm.name}\nEmail: ${emailForm.email}\n\nMessage:\n${emailForm.message}`
    )}`;
    window.location.href = mailtoLink;
    setShowEmailModal(false);
    setEmailForm({ name: "", email: "", subject: "", message: "" });
  };

  const skills = [
    { name: "UI Design", level: 95, color: "from-blue-500 to-cyan-500" },
    { name: "UX Research", level: 92, color: "from-purple-500 to-pink-500" },
    { name: "Prototyping", level: 90, color: "from-green-500 to-emerald-500" },
    { name: "Design Systems", level: 88, color: "from-orange-500 to-red-500" },
    { name: "User Testing", level: 85, color: "from-indigo-500 to-blue-500" },
  ];

  const projects = [
    {
      title: "Mobile Banking App",
      description:
        "Designed an intuitive mobile banking experience with focus on accessibility and user-friendly navigation for diverse demographics.",
      tech: ["Figma", "Prototyping", "User Research", "A/B Testing"],
      gradient: "from-purple-600 to-blue-600",
    },
    {
      title: "E-Commerce Platform",
      description:
        "Created a seamless shopping experience with personalized recommendations and streamlined checkout process.",
      tech: ["Adobe XD", "Wireframing", "Design System", "Analytics"],
      gradient: "from-green-600 to-teal-600",
    },
    {
      title: "Healthcare Dashboard",
      description:
        "Developed an enterprise dashboard for medical professionals with emphasis on data visualization and workflow efficiency.",
      tech: ["Sketch", "Information Architecture", "Usability Testing"],
      gradient: "from-orange-600 to-red-600",
    },
  ];

  const achievements = [
    { icon: Award, title: "50+", subtitle: "Projects Delivered" },
    { icon: Palette, title: "100+", subtitle: "Design Components" },
    { icon: Briefcase, title: "5+", subtitle: "Years Experience" },
    { icon: User, title: "30+", subtitle: "Happy Clients" },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      url: 'https://github.com',
      hoverColor:
        'group-hover:bg-[#333]/70 group-hover:shadow-[0_0_25px_#333]',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      url: 'https://linkedin.com',
      hoverColor:
        'group-hover:bg-[#0A66C2]/70 group-hover:shadow-[0_0_25px_#0A66C2]',
    },
    {
      icon: Mail,
      label: 'Email',
      url: 'mailto:hello@example.com',
      hoverColor:
        'group-hover:bg-[#D44638]/70 group-hover:shadow-[0_0_25px_#D44638]',
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      url: 'https://wa.me/1234567890',
      hoverColor:
        'group-hover:bg-[#25D366]/70 group-hover:shadow-[0_0_25px_#25D366]',
    },
  ];

  return (
    <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white min-h-screen overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transition: "all 0.3s ease-out",
          }}
        />
        <div className="absolute top-20 right-20 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/95 backdrop-blur-lg shadow-lg border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo with hover effect */}
          <button
            onClick={() => scrollToSection("home")}
            className="relative text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent hover:scale-110 hover:brightness-125 transition-transform duration-300"
          >
            Portfolio
            <span className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500/30 to-blue-500/30 opacity-0 hover:opacity-30 blur-md transition-opacity duration-300" />
          </button>

          {/* Navbar links */}
          <div className="flex gap-8">
            {["Home", "Profile", "Projects", "Contact"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="relative group cursor-pointer font-medium text-white transition-all duration-300"
                type="button"
              >
                <span className="group-hover:text-cyan-400 transition-colors duration-300">
                  {item}
                </span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Email Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-slate-800 rounded-2xl max-w-md w-full p-8 relative border border-slate-700 shadow-2xl animate-fade-in-up">
            <button
              onClick={() => setShowEmailModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-700 hover:bg-red-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:rotate-90"
              type="button"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Send me a message
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2 text-slate-300">
                  Your Name
                </label>
                <input
                  type="text"
                  value={emailForm.name}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEmailForm({ ...emailForm, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 transition-all duration-300 hover:border-slate-600 text-white"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-slate-300">
                  Your Email
                </label>
                <input
                  type="email"
                  value={emailForm.email}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEmailForm({ ...emailForm, email: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 transition-all duration-300 hover:border-slate-600 text-white"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-slate-300">
                  Subject
                </label>
                <input
                  type="text"
                  value={emailForm.subject}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setEmailForm({ ...emailForm, subject: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 transition-all duration-300 hover:border-slate-600 text-white"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 text-slate-300">
                  Message
                </label>
                <textarea
                  value={emailForm.message}
                  onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                    setEmailForm({ ...emailForm, message: e.target.value })
                  }
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:outline-none focus:border-cyan-500 transition-all duration-300 hover:border-slate-600 resize-none text-white"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                onClick={handleEmailSubmit}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                type="button"
              >
                <Send className="w-5 h-5" />
                Send Email
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center relative px-6 pt-20 pb-24"
      >
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="mb-8 animate-fade-in">
            <div className="relative inline-block">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 p-1">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                  <Palette className="w-16 h-16 text-cyan-400" />
                </div>
              </div>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in-up">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
              UI/UX Designer
            </span>
          </h1>

          <p
            className="text-xl md:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            Transforming ideas into intuitive and delightful user experiences
            through thoughtful design and creative problem-solving
          </p>

          <div
            className="flex gap-4 justify-center mb-20 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-110 hover:-translate-y-1 active:scale-95 transition-all duration-300"
              type="button"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="px-8 py-4 border-2 border-cyan-500 rounded-full font-semibold hover:bg-cyan-500/20 hover:border-cyan-400 hover:scale-110 hover:-translate-y-1 active:scale-95 transition-all duration-300"
              type="button"
            >
              Get in Touch
            </button>
          </div>

          <div
            className="flex gap-6 justify-center mb-16 animate-fade-in-up"
            style={{ animationDelay: "0.6s" }}
          >
            {socialLinks.map((social, idx) => {
              const Icon = social.icon;
              return (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center hover:scale-125 hover:-translate-y-2 active:scale-100 transition-all duration-300 ${social.hoverColor} hover:shadow-lg hover:shadow-cyan-500/50`}
                  aria-label={social.label}
                >
                  <Icon className="w-6 h-6 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                  <span className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-800 px-3 py-1 rounded-lg text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none border border-slate-700">
                    {social.label}
                  </span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </a>
              );
            })}
          </div>

          <div className="flex justify-center">
            <div className="animate-bounce">
              <ChevronDown className="w-8 h-8 text-cyan-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section id="profile" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              About Me
            </span>
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700 group-hover:scale-105 transition-all duration-300">
                <div className="w-full aspect-square rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center">
                  <Palette className="w-32 h-32 text-cyan-400" />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-bold">Hello, Im a Passionate UI/UX Designer</h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                With over five years of experience in the design industry, I specialize in creating user-centered digital experiences that are not only visually appealing but also highly functional and accessible. My approach combines strategic thinking with creative execution to solve complex design challenges.
              </p>
              <p className="text-slate-400 text-lg leading-relaxed">
                I believe in the power of empathy-driven design to create meaningful connections between users and products. Every pixel, interaction, and experience is crafted with intention to deliver real value and delight to end users.
              </p>

              <div className="flex gap-4 pt-4">
                <div className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-lg hover:bg-blue-500/20 hover:scale-105 hover:border-blue-400 active:scale-95 transition-all duration-300 cursor-pointer">
                  <p className="text-sm text-slate-400">Location</p>
                  <p className="font-semibold">Jakarta, Indonesia</p>
                </div>
                <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg hover:bg-cyan-500/20 hover:scale-105 hover:border-cyan-400 active:scale-95 transition-all duration-300 cursor-pointer">
                  <p className="text-sm text-slate-400">Experience</p>
                  <p className="font-semibold">5+ Years</p>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            {achievements.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="relative group cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
                  <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 text-center group-hover:scale-110 group-hover:-translate-y-2 active:scale-100 transition-all duration-300">
                    <Icon className="w-8 h-8 mx-auto mb-3 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-1">
                      {item.title}
                    </div>
                    <div className="text-sm text-slate-400">{item.subtitle}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Skills */}
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Design Expertise
            </span>
          </h3>

          <div className="max-w-3xl mx-auto space-y-6">
            {skills.map((skill, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="flex justify-between mb-2">
                  <span className="font-semibold group-hover:text-cyan-400 transition-colors duration-300">{skill.name}</span>
                  <span className="text-cyan-400">{skill.level}%</span>
                </div>
                <div className="h-3 bg-slate-800 rounded-full overflow-hidden group-hover:h-4 transition-all duration-300">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out group-hover:scale-x-105`}
                    style={{ width: `${skill.level}%`, transformOrigin: "left" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="relative group cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-300`} />
                <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 h-full flex flex-col group-hover:scale-105 group-hover:-translate-y-2 active:scale-100 transition-all duration-300">
                  <div className={`w-full h-40 rounded-xl bg-gradient-to-br ${project.gradient} mb-4 flex items-center justify-center group-hover:scale-105 transition-all duration-300`}>
                    <Layers className="w-16 h-16 text-white opacity-50 group-hover:opacity-70 group-hover:scale-110 transition-all duration-300" />
                  </div>

                  <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors duration-300">{project.title}</h3>
                  <p className="text-slate-400 mb-4 flex-grow">{project.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-700/50 rounded-full text-xs text-cyan-400 hover:bg-slate-700 hover:scale-110 active:scale-95 transition-all duration-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 hover:gap-3 transition-all duration-300 group/btn">
                    View Case Study
                    <ExternalLink className="w-4 h-4 group-hover/btn:scale-110 transition-transform duration-300" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Lets Create Together
            </span>
          </h2>

          <p className="text-xl text-slate-400 mb-12">
            Have an exciting project in mind? Id love to hear about it and discuss how we can bring your vision to life through exceptional design.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowEmailModal(true)}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 hover:scale-110 hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
              type="button"
            >
              <Mail className="w-5 h-5" />
              Send Email
            </button>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-cyan-500 rounded-full font-semibold hover:bg-cyan-500/20 hover:border-cyan-400 hover:scale-110 hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              Lets Chat
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-slate-800">
        <div className="max-w-6xl mx-auto text-center text-slate-400">
          <p>© 2025 Portfolio. Designed with passion using Next.js & Tailwind CSS</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            opacity: 0.7;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.15);
          }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out;
        }

        .group-hover\\:animate-pulse-slow:hover {
          animation: pulse-slow 2s infinite ease-in-out;
        }

        /* legacy social helper classes (kept for compatibility) */
        .social-icon {
          display: inline-block;
          position: relative;
        }
      `}</style>
    </div>
  );
}
