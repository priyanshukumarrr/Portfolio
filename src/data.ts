// Edit your details here
// import {homepage.png} from "./public/homepage.png";
export const email = "priyanshubaliyan.cs@gmail.com";

export type Project = { title: string; text: string; color: string; image: string; link?: string };

// Put screenshots in the public folder, then add: image: "/pixelio.png"
export const projects: Project[] = [
  { title: "Pixelio", text: "An AI thumbnail generator that helps creators make thumbnails.", color: "bg-coral", image: "/homepage.png", link: "https://pixelio-ai.vercel.app/" },
  { title: "Fitness app", text: "An exercise app built around finding and following workouts.", color: "bg-aqua", image: "/generatepage.png" },
  { title: "Your project", text: "This spot is open. Tell me what you want to build.", color: "bg-sand", image: "/loginpage.png" },
];

export const services = [
  { title: "Business websites", text: "Your services and contact details, clear on any screen.", image: "/homepage.png" },
  { title: "Landing pages", text: "One focused page for a launch, product or event." },
  { title: "React interfaces", text: "Responsive screens for your web app or internal tool." },
];

export const background = [
  "Frontend intern at Silaibuddy, Aug–Oct 2025",
  "BCA, COER University",
  "MCA student, Graphic Era Hill University",
  "React, TypeScript, Tailwind CSS, SEO's ",
];
