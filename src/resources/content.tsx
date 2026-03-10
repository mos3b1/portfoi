import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Moussaab",
  lastName: "Bensalhia",
  name: "Moussaab Bensalhia",
  role: "Creative Full Stack Developer",
  avatar: "/images/avatar-new.jpg",
  email: "mossaab.bensalhai@univ-constantine2.dz",
  location: "Africa/Algiers",
  languages: ["Arabic", "French", "English"],
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <></>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/mos3b1",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/mos3b-bensalhia-476a32392?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    essential: true,
  },
  // {
  //   name: "X",
  //   icon: "x",
  //   link: "https://x.com/mos3b",
  //   essential: true,
  // },
  {
    name: "Email",
    icon: "email",
    link: "mailto:mossaab.bensalhai@univ-constantine2.dz",
    essential: true,
  },
  {
    name: "Instagram",
    icon: "instagram",
    link: "https://www.instagram.com/mos3b.tsx?igsh=MW9qaGw0b3dhMHVpeA==",
    essential: true,
  },
  {
    name: "WhatsApp",
    icon: "whatsapp",
    link: "https://wa.me/213792861392",
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/images/og/home.jpg",
  label: "Moussaab Bensalhia",
  title: "Building bridges between design and code",
  description: "I'm Moussaab, a 21-year-old creative full stack developer from Constantine, Algeria. I craft modern web experiences with clean code, smooth GSAP animations, and exceptional UI.",
  headline: <>Building bridges between design and code</>,
  featured: {
    display: false,
    title: <></>,
    href: "",
  },
  subline: (
    <>
      I study at Université Constantine 2, where I turn caffeine into code and ideas into digital experiences.
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: "About me",
  description: `I'm a 21-year-old full stack developer from Constantine, Algeria, studying Computer Science at Université Constantine 2. I specialize in building modern web applications with React, Next.js, and GSAP animations. I love combining technical skills with creative design to build things that look great and work perfectly.`,
  tableOfContent: {
    display: true,
    subItems: true,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "About me",
    description: (
      <>
        I'm a 21-year-old full stack developer from Constantine, Algeria, studying Computer Science at Université Constantine 2. I specialize in building modern web applications with React, Next.js, and GSAP animations. I love combining technical skills with creative design to build things that look great and work perfectly.
      </>
    ),
  },
  work: {
    display: true,
    title: "Work Experience",
    experiences: [
      {
        company: "Freelance",
        timeframe: "2026 - Present",
        role: "Full Stack Developer",
        achievements: [
          <>
            Built multiple web applications using Next.js, React, and Tailwind CSS
          </>,
          <>
            Implemented smooth GSAP animations and scroll interactions
          </>,
          <>
            Developed full stack apps with authentication using Clerk and databases with Drizzle ORM
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Université Constantine 2",
        description: <>Bachelor's degree in Computer Science. Learning software engineering, algorithms, and modern web development.</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Technical Skills",
    skills: [
      {
        title: "Frontend",
        description: (
          <>HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, GSAP animations, ScrollTrigger, SVG animations</>
        ),
        images: [],
      },
      {
        title: "Backend & Database",
        description: (
          <>Node.js, Drizzle ORM, PostgreSQL, MongoDB, REST APIs</>
        ),
        images: [],
      },
      {
        title: "Auth & Tools",
        description: (
          <>Clerk authentication, Git, GitHub, VS Code, Figma</>
        ),
        images: [],
      },
      {
        title: "Currently Learning",
        description: (
          <>Three.js, WebGL, advanced GSAP techniques, system design</>
        ),
        images: [],
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
};

const work: Work = {
  path: "/work",
  label: "Work",
  title: `Projects – ${person.name}`,
  description: `Design and dev projects by ${person.name}`,
};

const gallery: Gallery = {
  display: false,
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [
    {
      src: "/images/gallery/img-01.jpg",
      alt: "My workspace setup",
      orientation: "horizontal"
    },
    {
      src: "/images/gallery/img-02.jpg",
      alt: "Coding session",
      orientation: "vertical"
    },
    {
      src: "/images/gallery/img-03.jpg",
      alt: "Portrait",
      orientation: "vertical"
    },
    {
      src: "/images/gallery/img-04.jpg",
      alt: "Detail shot",
      orientation: "horizontal"
    },
    {
      src: "/images/gallery/img-05.jpg",
      alt: "Outside",
      orientation: "horizontal"
    },
    {
      src: "/images/gallery/img-06.jpg",
      alt: "Setup detail",
      orientation: "vertical"
    },
    {
      src: "/images/gallery/img-07.jpg",
      alt: "Creative work",
      orientation: "horizontal"
    },
    {
      src: "/images/gallery/img-08.jpg",
      alt: "Focused work",
      orientation: "vertical"
    }
  ]
};

export { person, social, newsletter, home, about, blog, work, gallery };
