import heroWorkstation from "../assets/hero-workstation.png";
import profilePhoto from "../assets/photo.jpeg";
import imgKultivate from "../assets/kultivate-website.png";
import imgAntriDok from "../assets/ui_ux_mockup_design.png";
import imgPaucia from "../assets/paucia_mobile_app.png";
import imgConfined from "../assets/game_development.png";
import imgInternMatch from "../assets/mobile_app.png";
import imgXdemia from "../assets/xdemia_design.png";
import videoPaucia from "../assets/video_demo_paucia.mp4";

export const site = {
  email: "joshua.wijaya.business@gmail.com",
  linkedin: "https://www.linkedin.com/in/joshua-wijaya-61507128a/",
  github: "https://github.com/Nevanoz",
  cv: "/cv.pdf",
};

export { heroWorkstation, profilePhoto };

export const featuredProjects = [
  {
    id: "kultivate",
    number: "01",
    title: "Kultivate.id",
    type: "Digital growth platform",
    year: "2026",
    summary: "A unified digital presence built to make website, SEO, and social work as one growth system.",
    detail: "I shaped Kultivate.id as a clear, focused home for an integrated digital-growth offering. The work connects product thinking, frontend execution, visual direction, and concise communication into one coherent experience.",
    contribution: ["Product direction", "Web design", "Frontend development"],
    image: imgKultivate,
    link: "https://www.kultivate.id/en/",
    flagship: true,
  },
  {
    id: "antridok",
    number: "02",
    title: "AntriDok",
    type: "Healthcare queue experience",
    year: "2024",
    summary: "A calmer way for patients to find care, book a queue, and understand what happens next.",
    detail: "AntriDok explores a clearer digital queue experience for clinics. I focused on reducing uncertainty through straightforward information hierarchy, familiar interaction patterns, and an interface that remains legible under pressure.",
    contribution: ["UX research", "Interface design", "Prototype"],
    image: imgAntriDok,
  },
  {
    id: "paucia",
    number: "03",
    title: "Paucia",
    type: "Personal finance mobile app",
    year: "2024",
    summary: "A mobile money companion that turns daily transactions into an understandable financial picture.",
    detail: "Paucia is a finance concept built around quick capture and useful summaries. My work covered the user journey, interface system, interaction prototype, and a product story that makes dense financial information feel approachable.",
    contribution: ["Product design", "Mobile UI", "Interaction prototype"],
    image: imgPaucia,
    video: videoPaucia,
  },
  {
    id: "confined",
    number: "04",
    title: "Confined",
    type: "Narrative game prototype",
    year: "2023",
    summary: "A compact atmospheric game experiment built around tension, space, and player discovery.",
    detail: "Confined is a hands-on game-development project where I translated mood and narrative intent into a playable environment. It strengthened my ability to connect visual decisions with logic, feedback, and technical constraints.",
    contribution: ["Game development", "Environment design", "Interaction logic"],
    image: imgConfined,
  },
];

export const archiveProjects = [
  {
    title: "InternMatch",
    type: "Career matching concept",
    year: "2024",
    image: imgInternMatch,
  },
  {
    title: "Xdemia",
    type: "Learning platform interface",
    year: "2023",
    image: imgXdemia,
  },
];

export const capabilities = [
  {
    index: "01",
    title: "Build",
    copy: "React interfaces, responsive systems, and prototypes that translate ideas into software people can use.",
    tags: ["React", "JavaScript", "HTML & CSS", "Git"],
  },
  {
    index: "02",
    title: "Shape",
    copy: "Product flows and interface systems grounded in clear hierarchy, practical research, and real constraints.",
    tags: ["Product thinking", "UI/UX", "Figma", "Prototyping"],
  },
  {
    index: "03",
    title: "Connect",
    copy: "A broad technical perspective that helps design, code, content, and business goals move together.",
    tags: ["Problem solving", "Collaboration", "Communication"],
  },
];
