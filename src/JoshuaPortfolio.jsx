import { useEffect, useRef, useState } from "react";
import profilePhoto from "./assets/photo.jpeg";
import imgUiUx from "./assets/ui_ux_mockup_design.png";
import imgMobileApp from "./assets/mobile_app.png";
import imgGameDev from "./assets/game_development.png";
import imgPaucia from "./assets/paucia_mobile_app.png";
import imgXdemia from "./assets/xdemia_design.png";
import videoDemoPaucia from "./assets/video_demo_paucia.mp4";

const contactLinks = {
  instagram: "https://www.instagram.com/josw_jy/",
  linkedin: "https://www.linkedin.com/in/joshua-wijaya-61507128a/",
  github: "https://github.com/Nevanoz",
  youtube: "https://youtu.be/QWBTx6bO3-c?si=LwGWOgA3yWr3WbLf",

};

const cvUrl = "/cv.pdf";

const getYouTubeEmbedUrl = (url) => {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);

    if (parsedUrl.hostname.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${parsedUrl.pathname.slice(1)}`;
    }

    if (parsedUrl.pathname.startsWith("/embed/")) {
      return url;
    }

    const videoId = parsedUrl.searchParams.get("v");
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  } catch {
    return url;
  }
};

const projects = [
  {
    cat: "UI/UX MOCK-UP DESIGN",
    title: "InternMatch",
    role: "UI/UX Designer",
    desc: "A job-matching platform that connects interns with companies looking for talent.",
    details: "InternMatch is a web-based platform designed to connect university students with internship opportunities by providing a seamless interface for both students seeking placements and companies looking to hire. The platform features integrated scheduling tools, real-time availability tracking, and personalized matching algorithms to streamline the internship application process. It serves as a centralized hub for internship management, enabling students to discover and apply for relevant positions while allowing companies to efficiently manage their recruitment pipelines.",
    image: imgUiUx,
    link: "https://www.figma.com/proto/PbKgoM2vmgPzT1MCjCaVhq/MockUp-InternMatch?node-id=231-1381&starting-point-node-id=1%3A108&t=rFNK4eUHB5lt7Onu-1",
    grad: "linear-gradient(135deg,#667eea,#764ba2)",
    catColor: "#a78bfa",
  },
  {
    cat: "ANDROID MOBILE APP",
    title: "AntriDok",
    role: "Android Developer",
    desc: "A Kotlin-built Queue System App for Doctors and Patients",
    details: "I developed the doctor-facing side of AntriDok, a real-time queue management app designed to streamline medical appointments at independent practices and small clinics. Working in Android Studio with Kotlin, I brought the design team's blueprints to life by building out the doctor dashboard interface. My work focused on creating an intuitive system where doctors could easily view their patient queue, call the next patient, mark appointments as complete, and open or close their practice session. I made sure the interface communicated smoothly with the backend so that queue updates happened in real-time, giving doctors a reliable tool to manage patient flow throughout their day.",
    image: imgMobileApp,
    link: "#YOUR_PROJECT_LINK_HERE",
    grad: "linear-gradient(135deg,#f093fb,#f5576c)",
    catColor: "#ff6b6b",
  },
  {
    cat: "GAME DEVELOPMENT",
    title: "Confined",
    role: "Game Developer & Level Designer",
    desc: "A first-person shooter survival horror game in Unity that focuses on atmospheric tension and the fear of confined spaces",
    details: "I contributed to both the creative and technical sides of this survival horror project. I was responsible for designing the game's cave environments and overall level layout, crafting spaces that would enhance the tense, claustrophobic atmosphere we were aiming for. On the programming side using Unity and C#, I built the puzzle mechanics for the second level, implemented the monologue system that tells the story as players progress, and developed the weapon mechanics that tie into the game's resource management. I also took on the task of finding and integrating assets—scouring libraries for visuals and audio that matched our dark aesthetic while ensuring everything worked smoothly with Unity's lighting and rendering systems.",
    image: imgGameDev,
    youtube: contactLinks.youtube,
    link: "https://nevanoz.itch.io/confined",
    grad: "linear-gradient(135deg,#4facfe,#00f2fe)",
    catColor: "#4d96ff",
  },
  {
    cat: "UI/UX REDESIGN",
    title: "Xdemia Redesign",
    role: "UI/UX Designer",
    desc: "Xdemia is an educational social media platform that was redesigned to improve its UI/UX by creating a more responsive, intuitive, and user-friendly experience that reduces cognitive load and helps users navigate features more easily.",
    details: "I redesigned the Events and Repositories sections of Xdemia, an educational social platform that needed a UI/UX overhaul. The previous version had confusing navigation and unclear information structure, so I applied Human-Computer Interaction principles to rethink how these features should work. Using Figma, I created new designs that made it easier for users to discover academic events and find research materials without getting lost. My approach focused on simplifying user workflows, improving visual hierarchy, and reducing the mental effort needed to navigate these sections. The end result was a cleaner, more modern interface that aligned with the overall platform redesign while making these specific features much more user-friendly.",
    image: imgXdemia,
    link: "https://www.instagram.com/reel/DKZ8-ZIy0GP/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
    grad: "linear-gradient(135deg,#43e97b,#38f9d7)",
    catColor: "#6bcb77",
  },
  {
    cat: "REACT NATIVE MOBILE APP",
    title: "Paucia",
    role: "UI/UX Designer & Mobile App Developer",
    desc: "A React Native shopping apps for cereal products",
    details: "I designed and developed Paucia, a prototype e-commerce mobile application for cereal products using React Native and Expo. I created the UI/UX and implemented core features such as product browsing, cart management, checkout flow, wishlist, order history, dark mode, and a dynamic discount system to deliver a modern and user-friendly shopping experience.",
    image: imgPaucia,
    video: videoDemoPaucia,
    link: "https://paucia--5z8ui351bz.expo.app",
    grad: "linear-gradient(135deg,#f6d365,#fda085)",
    catColor: "#ffd93d",
  },
];

const skills = {
  Languages: [
    { icon: "🐍", name: "Python", border: "rgba(255,107,107,0.3)", bg: "rgba(255,107,107,0.06)" },
    { icon: "⚡", name: "JavaScript", border: "rgba(255,217,61,0.3)", bg: "rgba(255,217,61,0.06)" },
    { icon: "⚙️", name: "C#", border: "rgba(107,203,119,0.3)", bg: "rgba(107,203,119,0.06)" },
    { icon: "🎯", name: "Kotlin", border: "rgba(168,85,247,0.3)", bg: "rgba(168,85,247,0.06)" },
  ],
  Frameworks: [
    { icon: "⚛️", name: "React", border: "rgba(77,150,255,0.3)", bg: "rgba(77,150,255,0.06)" },
    { icon: "🎨", name: "Tailwind", border: "rgba(77,150,255,0.3)", bg: "rgba(77,150,255,0.06)" },
    { icon: "🎮", name: "Unity", border: "rgba(107,203,119,0.3)", bg: "rgba(107,203,119,0.06)" },
    { icon: "▲", name: "Next.js", border: "rgba(255,255,255,0.12)", bg: "rgba(255,255,255,0.04)" },
  ],
  Tools: [
    { icon: "📦", name: "Git", border: "rgba(255,107,107,0.3)", bg: "rgba(255,107,107,0.06)" },
    { icon: "💻", name: "VS Code", border: "rgba(77,150,255,0.3)", bg: "rgba(77,150,255,0.06)" },
    { icon: "🐙", name: "GitHub", border: "rgba(255,255,255,0.12)", bg: "rgba(255,255,255,0.04)" },
    { icon: "🎭", name: "Figma", border: "rgba(168,85,247,0.3)", bg: "rgba(168,85,247,0.06)" },
  ],
};

const skillColColors = {
  Languages: "#ff6b6b",
  Frameworks: "#6bcb77",
  Tools: "#ffd93d",
};

const chips = [
  { label: "🐍 Python", bg: "rgba(255,107,107,0.15)", color: "#ff6b6b", border: "rgba(255,107,107,0.25)", delay: "0s" },
  { label: "⚛️ React", bg: "rgba(77,150,255,0.15)", color: "#4d96ff", border: "rgba(77,150,255,0.25)", delay: "0.6s" },
  { label: "🎮 Unity", bg: "rgba(107,203,119,0.15)", color: "#6bcb77", border: "rgba(107,203,119,0.25)", delay: "1.2s" },
  { label: "🎯 Kotlin", bg: "rgba(255,217,61,0.15)", color: "#ffd93d", border: "rgba(255,217,61,0.25)", delay: "1.8s" },
];

export default function JoshuaPortfolio() {
  const observerRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.animation = "pop-in 0.5s ease-out both";
          }
        });
      },
      { threshold: 0.1 }
    );

    document
      .querySelectorAll(".skill-card-anim, .project-card-anim, .contact-card-anim, .stat-box-anim")
      .forEach((el) => observerRef.current.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Inter:wght@400;500;600&display=swap');
        @import url('https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css');

        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; scroll-padding-top: 78px; }
        body { font-family: 'Inter', sans-serif; background: #0d0d1a; color: #fff; overflow-x: hidden; }
        img { display: block; max-width: 100%; }
        button, a { font: inherit; }

        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes spin-rev { from{transform:rotate(0deg)} to{transform:rotate(-360deg)} }
        @keyframes slide-in-up { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes gradient-shift { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
        @keyframes orbit1 { from{transform:rotate(0deg) translateX(90px) rotate(0deg)} to{transform:rotate(360deg) translateX(90px) rotate(-360deg)} }
        @keyframes orbit2 { from{transform:rotate(120deg) translateX(130px) rotate(-120deg)} to{transform:rotate(480deg) translateX(130px) rotate(-480deg)} }
        @keyframes orbit3 { from{transform:rotate(240deg) translateX(170px) rotate(-240deg)} to{transform:rotate(600deg) translateX(170px) rotate(-600deg)} }
        @keyframes pop-in { 0%{opacity:0;transform:scale(0.5) translateY(20px)} 80%{transform:scale(1.05) translateY(-3px)} 100%{opacity:1;transform:scale(1) translateY(0)} }

        .serif { font-family: 'Playfair Display', serif; }
        .jw-page { width: min(100%, 1440px); margin: 0 auto; overflow: clip; }
        .jw-section { scroll-margin-top: 78px; }

        /* NAV */
        .jw-nav {
          position: sticky; top: 0; z-index: 100;
          background: rgba(13,13,26,0.85); backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
          padding: 14px clamp(18px, 4vw, 64px); display: flex; align-items: center; justify-content: space-between;
          gap: 24px;
        }
        .jw-logo {
          font-family: 'Playfair Display', serif; font-size: 24px; font-weight: 900;
          background: linear-gradient(90deg,#ff6b6b,#ffd93d,#6bcb77,#4d96ff);
          background-size: 300%; -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          animation: gradient-shift 4s ease infinite;
        }
        .jw-nav-links { display: flex; gap: clamp(14px, 3vw, 28px); flex-wrap: wrap; justify-content: flex-end; }
        .jw-nav-links a {
          color: rgba(255,255,255,0.65); font-size: 13px; text-decoration: none;
          font-weight: 500; transition: color 0.3s; position: relative;
        }
        .jw-nav-links a:hover { color: #fff; }
        .jw-nav-links a::after {
          content: ''; position: absolute; bottom: -4px; left: 0;
          width: 0; height: 2px;
          background: linear-gradient(90deg,#ff6b6b,#ffd93d);
          border-radius: 2px; transition: width 0.3s;
        }
        .jw-nav-links a:hover::after { width: 100%; }

        /* HERO */
        .jw-hero {
          min-height: calc(100svh - 62px); padding: clamp(46px, 7vw, 96px) clamp(18px, 4vw, 64px) clamp(38px, 6vw, 72px);
          display: grid; grid-template-columns: minmax(0, 1fr) minmax(320px, 0.95fr); gap: clamp(36px, 6vw, 78px);
          align-items: center; position: relative; overflow: hidden;
        }
        .jw-hero-bg {
          position: absolute; inset: 0;
          background: radial-gradient(ellipse at 70% 40%,rgba(109,40,217,0.25),transparent 60%),
                      radial-gradient(ellipse at 20% 80%,rgba(236,72,153,0.2),transparent 50%);
          pointer-events: none;
        }
        .jw-blob {
          position: absolute; border-radius: 50%; filter: blur(60px);
          opacity: 0.22; pointer-events: none;
        }
        .jw-blob-1 { width:280px;height:280px;background:#ff6b6b;top:-60px;right:80px;animation:float 6s ease-in-out infinite; }
        .jw-blob-2 { width:200px;height:200px;background:#4d96ff;bottom:40px;left:60px;animation:float 8s ease-in-out infinite 1s; }
        .jw-blob-3 { width:160px;height:160px;background:#ffd93d;top:40%;right:10px;animation:float 7s ease-in-out infinite 2s; }

        .jw-hero-text { position:relative;z-index:1;animation:slide-in-up 0.8s ease-out both; }
        .jw-hero-badge {
          display:inline-block;padding:6px 16px;border-radius:100px;
          font-size:11px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;
          margin-bottom:20px;background:rgba(255,180,0,0.12);
          border:1px solid rgba(255,180,0,0.3);color:#ffd93d;
        }
        .jw-hero-h1 { font-family:'Playfair Display',serif;font-size:clamp(42px, 7vw, 76px);font-weight:900;line-height:1.05;margin-bottom:18px; }
        .jw-hero-h1 .jw-name {
          background:linear-gradient(135deg,#ff6b6b,#ff8e53,#ffd93d);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;display:block;
        }
        .jw-hero-sub { color:rgba(255,255,255,0.6);font-size:clamp(14px, 1.6vw, 17px);line-height:1.7;max-width:520px;margin-bottom:28px; }
        .jw-btn-primary {
          display:inline-flex;align-items:center;gap:10px;padding:14px 28px;
          background:linear-gradient(135deg,#ff6b6b,#ffd93d);color:#0d0d1a;
          font-weight:600;border-radius:100px;cursor:pointer;transition:all 0.3s;
          box-shadow:0 4px 20px rgba(255,107,107,0.35);border:none;font-size:14px;
          font-family:'Inter',sans-serif;text-decoration:none;width:max-content;
        }
        .jw-btn-primary:hover { transform:translateY(-2px) scale(1.02);box-shadow:0 8px 30px rgba(255,107,107,0.5); }

        .jw-hero-photo-wrap {
          position:relative;z-index:1;display:flex;align-items:center;
          justify-content:center;animation:slide-in-up 0.8s ease-out 0.2s both;
        }
        .jw-photo-frame {
          width:min(100%, 420px);aspect-ratio:4 / 5;border-radius:32px;overflow:hidden;
          position:relative;border:2px solid rgba(255,255,255,0.12);
          box-shadow:0 0 60px rgba(255,107,107,0.2),0 0 120px rgba(77,150,255,0.1);
        }
        .jw-profile-photo {
          width:100%;height:100%;object-fit:cover;object-position:center;
        }
        .jw-photo-placeholder-icon { font-size:72px;opacity:0.6; }
        .jw-photo-placeholder-text { font-size:12px;color:rgba(255,255,255,0.4);letter-spacing:0.1em;text-transform:uppercase; }
        .jw-photo-glow-corner { position:absolute;width:80px;height:80px;border-radius:50%;filter:blur(30px);opacity:0.5; }
        .jw-photo-glow-tl { top:-20px;left:-20px;background:#ff6b6b; }
        .jw-photo-glow-br { bottom:-20px;right:-20px;background:#4d96ff; }
        .jw-photo-accent-ring {
          position:absolute;top:-12px;right:-12px;width:60px;height:60px;
          border-radius:50%;border:2px dashed rgba(255,217,61,0.5);
          animation:spin-slow 10s linear infinite;
        }
        .jw-photo-accent-dot {
          position:absolute;bottom:-10px;left:-10px;width:40px;height:40px;
          border-radius:50%;background:linear-gradient(135deg,#6bcb77,#4d96ff);
          opacity:0.8;animation:float 4s ease-in-out infinite;
        }
        .jw-floating-chips {
          position:absolute;right:clamp(-28px, -3vw, -12px);top:50%;transform:translateY(-50%);
          display:flex;flex-direction:column;gap:10px;
        }
        .jw-chip {
          display:flex;align-items:center;gap:8px;padding:8px 14px;
          border-radius:100px;font-size:12px;font-weight:600;
          border:1px solid rgba(255,255,255,0.12);animation:float 5s ease-in-out infinite;white-space:nowrap;
          backdrop-filter: blur(16px); box-shadow:0 10px 24px rgba(0,0,0,0.28);
        }

        /* ABOUT */
        .jw-about {
          background:linear-gradient(135deg,#0d0d1a 0%,#1a0d2e 50%,#0d1a2e 100%);
          padding:clamp(54px, 7vw, 86px) clamp(18px, 4vw, 64px);
        }
        .jw-section-header { text-align:center;margin-bottom:44px; }
        .jw-section-badge {
          display:inline-block;padding:5px 16px;border-radius:100px;
          font-size:11px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:12px;
        }
        .jw-section-h2 { font-family:'Playfair Display',serif;font-size:clamp(34px, 5vw, 52px);font-weight:900; }
        .jw-about-grid { display:grid;grid-template-columns:minmax(280px, 0.9fr) minmax(0, 1fr);gap:clamp(36px, 6vw, 72px);align-items:center; }

        .jw-planet-scene { display:flex;align-items:center;justify-content:center;position:relative;height:380px; }
        .jw-planet-core {
          width:120px;height:120px;border-radius:50%;
          background:linear-gradient(135deg,#2a1a5e,#5b21b6,#7c3aed);
          position:absolute;
          box-shadow:0 0 40px rgba(109,40,217,0.5),inset -20px -10px 40px rgba(0,0,0,0.4);
          display:flex;align-items:center;justify-content:center;
        }
        .jw-planet-core-text {
          font-family:'Playfair Display',serif;font-size:22px;font-weight:900;
          background:linear-gradient(135deg,#ff6b6b,#ffd93d);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
        }
        .jw-orbit-ring {
          position:absolute;border-radius:50%;border:1px dashed rgba(255,255,255,0.12);
          top:50%;left:50%;transform:translate(-50%,-50%);
        }
        .jw-orbit-ring-1 { width:200px;height:200px;animation:spin-slow 8s linear infinite; }
        .jw-orbit-ring-2 { width:280px;height:280px;animation:spin-rev 12s linear infinite; }
        .jw-orbit-ring-3 { width:360px;height:360px;animation:spin-slow 18s linear infinite; }
        .jw-orb-wrap { position:absolute;top:50%;left:50%;width:0;height:0; }
        .jw-orb-1-w { animation:orbit1 8s linear infinite; }
        .jw-orb-2-w { animation:orbit2 12s linear infinite; }
        .jw-orb-3a-w { animation:orbit3 18s linear infinite; }
        .jw-orb-3b-w { animation:orbit3 18s linear infinite;animation-delay:-9s; }
        .jw-orb { border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0; }
        .jw-orb-lg { width:52px;height:52px;margin:-26px; }
        .jw-orb-md { width:42px;height:42px;margin:-21px; }
        .jw-orb-sm { width:36px;height:36px;margin:-18px; }

        .jw-about-text-side .jw-story-badge {
          display:inline-block;padding:5px 16px;border-radius:100px;
          font-size:11px;font-weight:600;letter-spacing:0.15em;text-transform:uppercase;
          margin-bottom:12px;background:rgba(109,40,217,0.2);color:#a78bfa;
        }
        .jw-about-h2 { font-family:'Playfair Display',serif;font-size:36px;font-weight:900;margin:12px 0 16px;line-height:1.2; }
        .jw-about-text { color:rgba(255,255,255,0.62);font-size:15px;line-height:1.8;margin-bottom:16px; }
        .jw-stat-grid { display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:20px; }
        .jw-stat-box {
          background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.08);
          border-radius:16px;padding:16px;text-align:center;transition:all 0.3s;
        }
        .jw-stat-box:hover { background:rgba(255,255,255,0.1);transform:translateY(-4px); }
        .jw-stat-num {
          font-family:'Playfair Display',serif;font-size:28px;font-weight:900;
          background:linear-gradient(135deg,#ff6b6b,#ffd93d);
          -webkit-background-clip:text;-webkit-text-fill-color:transparent;
        }
        .jw-stat-label { font-size:12px;color:rgba(255,255,255,0.45);margin-top:3px; }
        .jw-social-row { display:flex;gap:12px;margin-top:20px; }
        .jw-social-btn {
          width:44px;height:44px;border-radius:50%;display:flex;align-items:center;
          justify-content:center;font-size:18px;transition:all 0.3s;cursor:pointer;text-decoration:none;
        }
        .jw-social-btn:hover { transform:translateY(-4px) scale(1.1); }

        /* SKILLS */
        .jw-skills { background:#0d0d1a;padding:clamp(54px, 7vw, 86px) clamp(18px, 4vw, 64px);position:relative;overflow:hidden; }
        .jw-skills-bg {
          position:absolute;inset:0;
          background:radial-gradient(ellipse at 50% 50%,rgba(77,150,255,0.07),transparent 70%);
          pointer-events:none;
        }
        .jw-skills-grid { display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:clamp(18px, 3vw, 32px); }
        .jw-skill-col-title { text-align:center;margin-bottom:20px;font-family:'Playfair Display',serif;font-size:20px;font-weight:700; }
        .jw-skill-cards { display:grid;grid-template-columns:1fr 1fr;gap:12px; }
        .jw-skill-card {
          border-radius:16px;padding:20px 14px;text-align:center;cursor:pointer;
          transition:all 0.35s;border:1px solid rgba(255,255,255,0.08);background:rgba(255,255,255,0.04);
        }
        .jw-skill-card:hover { transform:translateY(-6px) scale(1.04); }
        .jw-skill-icon { font-size:32px;margin-bottom:10px;display:block;transition:transform 0.3s; }
        .jw-skill-card:hover .jw-skill-icon { transform:scale(1.2) rotate(-10deg); }
        .jw-skill-name { font-size:12px;font-weight:600;color:rgba(255,255,255,0.75); }

        /* PROJECTS */
        .jw-projects { background:linear-gradient(180deg,#0d0d1a,#0d1a0d);padding:clamp(54px, 7vw, 86px) clamp(18px, 4vw, 64px); }
        .jw-projects-grid { display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:20px; }
        .jw-project-card {
          border-radius:20px;overflow:hidden;cursor:pointer;transition:all 0.4s;
          border:1px solid rgba(255,255,255,0.08);background:#111;text-align:left;
          color:#fff;padding:0;font-family:'Inter',sans-serif;
        }
        .jw-project-card:hover { transform:translateY(-8px);box-shadow:0 20px 60px rgba(0,0,0,0.5); }
        .jw-project-img { aspect-ratio:16 / 10;position:relative;overflow:hidden; }
        .jw-project-img-inner { width:100%;height:100%;transition:transform 0.5s;background-size:auto 100%;background-position:center;background-repeat:no-repeat; }
        .jw-project-placeholder { display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,0.75);font-size:34px; }
        .jw-project-card:hover .jw-project-img-inner { transform:scale(1.08); }
        .jw-project-overlay {
          position:absolute;inset:0;background:rgba(0,0,0,0);transition:background 0.3s;
          display:flex;align-items:center;justify-content:center;
        }
        .jw-project-card:hover .jw-project-overlay { background:rgba(0,0,0,0.3); }
        .jw-view-btn {
          padding:8px 20px;background:white;color:#0d0d1a;border-radius:100px;
          font-size:12px;font-weight:700;opacity:0;transform:translateY(10px);transition:all 0.3s;
        }
        .jw-project-card:hover .jw-view-btn { opacity:1;transform:translateY(0); }
        .jw-project-info { padding:18px; }
        .jw-project-cat { font-size:10px;letter-spacing:0.15em;text-transform:uppercase;font-weight:700;margin-bottom:8px; }
        .jw-project-title { font-family:'Playfair Display',serif;font-size:17px;font-weight:700;margin-bottom:8px; }
        .jw-project-desc { font-size:12px;color:rgba(255,255,255,0.5);line-height:1.6; }
        .jw-project-role {
          display:inline-flex;align-items:center;gap:5px;margin-top:10px;
          font-size:10px;font-weight:600;letter-spacing:0.08em;
          padding:4px 10px;border-radius:100px;
          background:rgba(255,255,255,0.07);border:1px solid rgba(255,255,255,0.14);
          color:rgba(255,255,255,0.65);
        }
        .jw-modal-role {
          display:inline-flex;align-items:center;gap:6px;
          font-size:12px;font-weight:600;letter-spacing:0.06em;
          padding:5px 14px;border-radius:100px;margin-bottom:10px;
          background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.16);
          color:rgba(255,255,255,0.75);
        }

        /* CONTACT */
        .jw-modal-backdrop {
          position:fixed;inset:0;z-index:200;background:rgba(6,6,16,0.78);
          backdrop-filter:blur(16px);display:flex;align-items:center;justify-content:center;
          padding:24px;
        }
        .jw-modal {
          width:min(920px, 100%);max-height:min(86svh, 760px);overflow:auto;
          background:#10101f;border:1px solid rgba(255,255,255,0.12);border-radius:24px;
          box-shadow:0 30px 100px rgba(0,0,0,0.55);position:relative;text-align:left;
        }
        .jw-modal-close {
          position:absolute;top:14px;right:14px;width:42px;height:42px;border-radius:50%;
          border:1px solid rgba(255,255,255,0.14);background:rgba(0,0,0,0.35);
          color:white;display:grid;place-items:center;cursor:pointer;z-index:2;
        }
        .jw-modal-image { aspect-ratio:16 / 8.5;background-size:auto 100%;background-position:center;background-repeat:no-repeat; }
        .jw-modal-video {
          width:100%;aspect-ratio:16 / 8.5;border:0;background:#000;display:block;
        }
        .jw-modal-body { padding:24px; }
        .jw-modal-title { font-family:'Playfair Display',serif;font-size:clamp(28px, 5vw, 44px);line-height:1.05;margin:8px 0 12px; }
        .jw-modal-text { color:rgba(255,255,255,0.64);line-height:1.8;font-size:15px;margin-bottom:20px; }
        .jw-modal-link { color:#ffd93d;text-decoration:none;font-weight:700; }

        /* CONTACT */
        .jw-contact { background:linear-gradient(135deg,#0d0d1a,#1a0d0d);padding:clamp(54px, 7vw, 86px) clamp(18px, 4vw, 64px); }
        .jw-contact-inner { max-width:680px;margin:0 auto; }
        .jw-contact-card {
          background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);
          border-radius:20px;padding:22px 24px;display:flex;align-items:center;gap:18px;
          margin-bottom:14px;transition:all 0.3s;color:inherit;text-decoration:none;
        }
        .jw-contact-card:hover { background:rgba(255,255,255,0.08);transform:translateX(6px); }
        .jw-contact-icon {
          width:52px;height:52px;border-radius:16px;display:flex;
          align-items:center;justify-content:center;font-size:24px;flex-shrink:0;
        }
        .jw-contact-label { font-size:12px;color:rgba(255,255,255,0.45);margin-bottom:4px; }
        .jw-contact-value { font-weight:600;font-size:15px; }
        .jw-social-links { display:flex;justify-content:center;gap:16px;margin-top:28px; }
        .jw-social-link {
          width:52px;height:52px;border-radius:50%;display:flex;align-items:center;
          justify-content:center;text-decoration:none;transition:all 0.3s;
        }
        .jw-social-link:hover { transform:translateY(-4px) scale(1.1); }

        /* FOOTER */
        .jw-footer { background:#060610;padding:40px clamp(18px, 4vw, 64px);border-top:1px solid rgba(255,255,255,0.06); }
        .jw-footer-inner { display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px; }
        .jw-footer-links { display:flex;gap:24px;flex-wrap:wrap; }
        .jw-footer-links a { color:rgba(255,255,255,0.4);font-size:13px;text-decoration:none;transition:color 0.3s; }
        .jw-footer-links a:hover { color:#ffd93d; }
        .jw-footer-copy { font-size:12px;color:rgba(255,255,255,0.25); }

        @media (max-width: 980px) {
          .jw-hero { grid-template-columns:1fr; text-align:center; min-height:auto; }
          .jw-hero-sub { margin-inline:auto; }
          .jw-btn-primary { margin-inline:auto; }
          .jw-hero-photo-wrap { width:min(560px, 100%); margin:0 auto; padding-right:96px; }
          .jw-floating-chips { right:0; }
          .jw-about-grid { grid-template-columns:1fr; }
          .jw-planet-scene { order:2; height:320px; }
          .jw-skills-grid, .jw-projects-grid { grid-template-columns:repeat(2, minmax(0, 1fr)); }
        }

        @media (min-width: 981px) {
          .jw-projects-grid { grid-template-columns:repeat(6, minmax(0, 1fr)); }
          .jw-project-card { grid-column:span 2; }
          .jw-project-card:nth-last-child(2):nth-child(3n + 1) { grid-column:2 / span 2; }
          .jw-project-card:last-child:nth-child(3n + 1) { grid-column:3 / span 2; }
        }

        @media (max-width: 680px) {
          html { scroll-padding-top: 112px; }
          .jw-section { scroll-margin-top: 112px; }
          .jw-nav { align-items:flex-start; flex-direction:column; }
          .jw-nav-links { width:100%; justify-content:space-between; gap:10px; }
          .jw-nav-links a { font-size:12px; }
          .jw-hero-photo-wrap { padding-right:0; padding-bottom:94px; }
          .jw-floating-chips {
            top:auto; bottom:0; left:0; right:0; transform:none;
            display:grid; grid-template-columns:1fr 1fr; gap:10px;
          }
          .jw-chip { justify-content:center; padding:10px 12px; }
          .jw-photo-accent-ring { right:8px; }
          .jw-photo-accent-dot { left:8px; }
          .jw-skills-grid, .jw-projects-grid { grid-template-columns:1fr; }
          .jw-skill-cards { grid-template-columns:1fr 1fr; }
          .jw-stat-grid { grid-template-columns:1fr; }
          .jw-footer-inner { flex-direction:column; text-align:center; }
          .jw-footer-links { justify-content:center; }
          .jw-contact-card { align-items:flex-start; padding:18px; }
          .jw-contact-value { overflow-wrap:anywhere; }
        }

        @media (max-width: 420px) {
          .jw-skill-cards { grid-template-columns:1fr; }
          .jw-floating-chips { grid-template-columns:1fr; }
          .jw-hero-photo-wrap { padding-bottom:184px; }
        }
      `}</style>

      <div className="jw-page">
        {/* NAV */}
        <nav className="jw-nav">
          <div className="jw-logo">Joshua.</div>
          <div className="jw-nav-links">
            {[
              ["Home", "home"],
              ["About", "about"],
              ["Skills", "skills"],
              ["Portfolio", "portfolio"],
              ["Contact", "contact"],
            ].map(([label, id]) => (
              <a key={id} href={`#${id}`}>{label}</a>
            ))}
          </div>
        </nav>

        {/* HERO */}
        <section id="home" className="jw-hero jw-section">
          <div className="jw-hero-bg" />
          <div className="jw-blob jw-blob-1" />
          <div className="jw-blob jw-blob-2" />
          <div className="jw-blob jw-blob-3" />

          <div className="jw-hero-text">
            <div className="jw-hero-badge">✦ Computer Science Undergraduate</div>
            <h1 className="jw-hero-h1">
              Hello, I'm
              <span className="jw-name">Joshua Wijaya</span>
            </h1>
            <p className="jw-hero-sub">
              A Computer Science undergraduate from Universitas Multimedia Nusantara, passionate about building a career in IT and software development.
            </p>
            <a className="jw-btn-primary" href={cvUrl} target="_blank" rel="noreferrer">
              <i className="ti ti-download" /> Download CV
            </a>
          </div>

          <div className="jw-hero-photo-wrap">
            <div className="jw-photo-frame">
              <img className="jw-profile-photo" src={profilePhoto} alt="Joshua Wijaya" />
              <div className="jw-photo-glow-corner jw-photo-glow-tl" />
              <div className="jw-photo-glow-corner jw-photo-glow-br" />
            </div>
            <div className="jw-photo-accent-ring" />
            <div className="jw-photo-accent-dot" />
            <div className="jw-floating-chips">
              {chips.map((c) => (
                <div
                  key={c.label}
                  className="jw-chip"
                  style={{ background: c.bg, color: c.color, borderColor: c.border, animationDelay: c.delay }}
                >
                  {c.label}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="jw-about jw-section">
          <div className="jw-section-header">
            <div className="jw-section-badge" style={{ background: "rgba(109,40,217,0.2)", color: "#a78bfa" }}>✦ About Me</div>
            <h2 className="jw-section-h2">
              I Build Things That{" "}
              <span style={{ background: "linear-gradient(135deg,#ff6b6b,#ffd93d)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Matter
              </span>
            </h2>
          </div>
          <div className="jw-about-grid">
            {/* Planet Scene */}
            <div className="jw-planet-scene">
              <div className="jw-orbit-ring jw-orbit-ring-1" />
              <div className="jw-orbit-ring jw-orbit-ring-2" />
              <div className="jw-orbit-ring jw-orbit-ring-3" />
              <div className="jw-planet-core">
                <span className="jw-planet-core-text">JW</span>
              </div>
              <div className="jw-orb-wrap jw-orb-1-w">
                <div className="jw-orb jw-orb-lg" style={{ background: "linear-gradient(135deg,#ff6b6b,#ff8e53)" }}>🐍</div>
              </div>
              <div className="jw-orb-wrap jw-orb-2-w">
                <div className="jw-orb jw-orb-md" style={{ background: "linear-gradient(135deg,#4d96ff,#00c2ff)" }}>⚛️</div>
              </div>
              <div className="jw-orb-wrap jw-orb-3a-w">
                <div className="jw-orb jw-orb-sm" style={{ background: "linear-gradient(135deg,#6bcb77,#38f9d7)" }}>🎮</div>
              </div>
              <div className="jw-orb-wrap jw-orb-3b-w">
                <div className="jw-orb jw-orb-sm" style={{ background: "linear-gradient(135deg,#ffd93d,#fda085)" }}>🎯</div>
              </div>
            </div>

            {/* Text Side */}
            <div className="jw-about-text-side">
              <div className="jw-story-badge">My Story</div>
              <h3 className="jw-about-h2">A developer who loves<br />the whole stack</h3>
              <p className="jw-about-text">
                I enjoy learning about software development across all layers — from elegant UIs to robust backend logic. I've built projects in web development, mobile apps, and game development.
              </p>
              <p className="jw-about-text">
                Using React, Tailwind, Kotlin, Python, and C# with Unity, I'm constantly expanding what I know and pushing myself to build things that are both functional and beautiful.
              </p>
              <div className="jw-stat-grid">
                {[["5+", "Projects"], ["4", "Languages"], ["3+", "Years Study"], ["∞", "Curiosity"]].map(([num, label]) => (
                  <div key={label} className="jw-stat-box stat-box-anim">
                    <div className="jw-stat-num">{num}</div>
                    <div className="jw-stat-label">{label}</div>
                  </div>
                ))}
              </div>
              <div className="jw-social-row">
                <a className="jw-social-btn" style={{ background: "linear-gradient(135deg,#f09433,#bc1888)", boxShadow: "0 4px 16px rgba(240,148,51,0.35)" }} href={contactLinks.instagram} target="_blank" rel="noreferrer">
                  <i className="ti ti-brand-instagram" style={{ color: "white", fontSize: 18 }} />
                </a>
                <a className="jw-social-btn" style={{ background: "linear-gradient(135deg,#0077b5,#00a0dc)", boxShadow: "0 4px 16px rgba(0,119,181,0.35)" }} href={contactLinks.linkedin} target="_blank" rel="noreferrer">
                  <i className="ti ti-brand-linkedin" style={{ color: "white", fontSize: 18 }} />
                </a>
                <a className="jw-social-btn" style={{ background: "linear-gradient(135deg,#333,#555)", boxShadow: "0 4px 16px rgba(0,0,0,0.4)" }} href={contactLinks.github} target="_blank" rel="noreferrer">
                  <i className="ti ti-brand-github" style={{ color: "white", fontSize: 18 }} />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="jw-skills jw-section">
          <div className="jw-skills-bg" />
          <div className="jw-section-header">
            <div className="jw-section-badge" style={{ background: "rgba(77,150,255,0.2)", color: "#4d96ff" }}>✦ My Expertise</div>
            <h2 className="jw-section-h2">
              Skills &amp;{" "}
              <span style={{ background: "linear-gradient(135deg,#4d96ff,#6bcb77)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Tools
              </span>
            </h2>
          </div>
          <div className="jw-skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <div className="jw-skill-col-title" style={{ color: skillColColors[category] }}>{category}</div>
                <div className="jw-skill-cards">
                  {items.map((s) => (
                    <div
                      key={s.name}
                      className="jw-skill-card skill-card-anim"
                      style={{ borderColor: s.border, background: s.bg }}
                    >
                      <span className="jw-skill-icon">{s.icon}</span>
                      <div className="jw-skill-name">{s.name}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="portfolio" className="jw-projects jw-section">
          <div className="jw-section-header">
            <div className="jw-section-badge" style={{ background: "rgba(107,203,119,0.2)", color: "#6bcb77" }}>✦ Recent Work</div>
            <h2 className="jw-section-h2">
              Featured{" "}
              <span style={{ background: "linear-gradient(135deg,#6bcb77,#ffd93d)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Projects
              </span>
            </h2>
          </div>
          <div className="jw-projects-grid">
            {projects.map((p) => (
              <button
                key={p.title}
                className="jw-project-card project-card-anim"
                type="button"
                onClick={() => setSelectedProject(p)}
              >
                <div className="jw-project-img">
                  <div
                    className={`jw-project-img-inner ${p.image ? "" : "jw-project-placeholder"}`}
                    style={p.image ? { backgroundImage: `url(${p.image})` } : { background: p.grad }}
                  >
                    {!p.image && <i className="ti ti-photo-plus" />}
                  </div>
                  <div className="jw-project-overlay">
                    <span className="jw-view-btn">Preview Project</span>
                  </div>
                </div>
                <div className="jw-project-info">
                  <div className="jw-project-cat" style={{ color: p.catColor }}>{p.cat}</div>
                  <div className="jw-project-title">{p.title}</div>
                  <div className="jw-project-desc">{p.desc}</div>
                  {p.role && (
                    <div className="jw-project-role">
                      <i className="ti ti-user-check" />
                      {p.role}
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>

        {selectedProject && (
          <div className="jw-modal-backdrop" onClick={() => setSelectedProject(null)} role="presentation">
            <article className="jw-modal" onClick={(event) => event.stopPropagation()}>
              <button className="jw-modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close project preview">
                <i className="ti ti-x" />
              </button>
              {selectedProject.youtube ? (
                <iframe
                  className="jw-modal-video"
                  src={getYouTubeEmbedUrl(selectedProject.youtube)}
                  title={`${selectedProject.title} trailer`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : selectedProject.video ? (
                <video
                  className="jw-modal-video"
                  src={selectedProject.video}
                  title={`${selectedProject.title} demo`}
                  controls
                  playsInline
                />
              ) : (
                <div
                  className={`jw-modal-image ${selectedProject.image ? "" : "jw-project-placeholder"}`}
                  style={selectedProject.image ? { backgroundImage: `url(${selectedProject.image})` } : { background: selectedProject.grad }}
                >
                  {!selectedProject.image && <i className="ti ti-photo-plus" />}
                </div>
              )}
              <div className="jw-modal-body">
                <div className="jw-project-cat" style={{ color: selectedProject.catColor }}>{selectedProject.cat}</div>
                <h3 className="jw-modal-title">{selectedProject.title}</h3>
                {selectedProject.role && (
                  <div className="jw-modal-role">
                    <i className="ti ti-user-check" />
                    Role: {selectedProject.role}
                  </div>
                )}
                <p className="jw-modal-text">{selectedProject.details}</p>
                <a className="jw-modal-link" href={selectedProject.link} target="_blank" rel="noreferrer">
                  View Project
                </a>
              </div>
            </article>
          </div>
        )}

        {/* CONTACT */}
        <section id="contact" className="jw-contact jw-section">
          <div className="jw-section-header">
            <div className="jw-section-badge" style={{ background: "rgba(255,107,107,0.2)", color: "#ff6b6b" }}>✦ Get In Touch</div>
            <h2 className="jw-section-h2">
              Let's{" "}
              <span style={{ background: "linear-gradient(135deg,#ff6b6b,#ffd93d)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Connect
              </span>
            </h2>
            <p style={{ color: "rgba(255,255,255,0.5)", marginTop: 12, fontSize: 15 }}>Reach me via email, phone, or social media</p>
          </div>
          <div className="jw-contact-inner">
            {[
              { icon: "📍", bg: "rgba(255,107,107,0.15)", label: "Location", value: "Cengkareng, Jakarta Barat" },
              { icon: "✉️", bg: "rgba(77,150,255,0.15)", label: "Email", value: "joshuawijaya949@gmail.com", href: "mailto:joshuawijaya949@gmail.com" },
              { icon: "📱", bg: "rgba(107,203,119,0.15)", label: "Phone", value: "+62 821-2592-4637" },
            ].map((c) => {
              const Card = c.href ? "a" : "div";

              return (
                <Card key={c.label} className="jw-contact-card contact-card-anim" href={c.href}>
                  <div className="jw-contact-icon" style={{ background: c.bg }}>{c.icon}</div>
                  <div>
                    <div className="jw-contact-label">{c.label}</div>
                    <div className="jw-contact-value">{c.value}</div>
                  </div>
                </Card>
              );
            })}
            <div className="jw-social-links">
              <a className="jw-social-link" style={{ background: "linear-gradient(135deg,#f09433,#bc1888)", boxShadow: "0 4px 20px rgba(240,148,51,0.35)" }} href={contactLinks.instagram} target="_blank" rel="noreferrer">
                <i className="ti ti-brand-instagram" style={{ color: "white", fontSize: 22 }} />
              </a>
              <a className="jw-social-link" style={{ background: "linear-gradient(135deg,#0077b5,#00a0dc)", boxShadow: "0 4px 20px rgba(0,119,181,0.35)" }} href={contactLinks.linkedin} target="_blank" rel="noreferrer">
                <i className="ti ti-brand-linkedin" style={{ color: "white", fontSize: 22 }} />
              </a>
              <a className="jw-social-link" style={{ background: "linear-gradient(135deg,#333,#666)", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }} href={contactLinks.github} target="_blank" rel="noreferrer">
                <i className="ti ti-brand-github" style={{ color: "white", fontSize: 22 }} />
              </a>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="jw-footer">
          <div className="jw-footer-inner">
            <div className="jw-logo">Joshua.</div>
            <div className="jw-footer-links">
              {[
                ["Home", "home"],
                ["About", "about"],
                ["Skills", "skills"],
                ["Portfolio", "portfolio"],
                ["Contact", "contact"],
              ].map(([label, id]) => (
                <a key={id} href={`#${id}`}>{label}</a>
              ))}
            </div>
            <div className="jw-footer-copy">© 2025 Joshua Wijaya</div>
          </div>
        </footer>
      </div>
    </>
  );
}
