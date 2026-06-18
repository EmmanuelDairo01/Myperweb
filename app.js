const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

const data = {
  name: 'Emmanuel Dairo',
  title: "Software Systems Engineering Student",
  university: "University of Regina",
  bio: "Am a Software Systems Engineering student at the University of Regina and an aspiring software engineer focused on creating impactful digital experiences. My interests span full-stack development, software design, and emerging technologies, with well vest experience in Python, C++, Java, JavaScript, SQL, and modern web development tools.",
  social: {
    linkedin: "https://linkedin.com/in/yourprofile",
    email: "mailto:your@email.com",
    github: "https://github.com/yourusername"
  },
  skills: {
    languages: ["C++", "Java", "Python", "HTML", "CSS", "SQL", "JavaScript", "React"],
    tools: ["Git", "GitHub", "REST APIs", "JSON", "CSV", "VS Code", "Node", "Express", "PyCharm", "Solid Edge", "Figma"],
    databases: ["MySQL", "PostgreSQL", "MongoDB"],
    concepts: ["Object-Oriented Programming (OOP)", "UI/UX Design", "Debugging", "Version Control"]
  },
  projects: [
    {
      name: "KitchenSync",
      icon: "🍽️",
      description: "Created a web app KitchenSync with a team that combines your pantry, fridge and freezer in a web app to reduce food wastage by receiving alerts when foods are close to expiry while also giving suggestions using a RESTful API called TheMealDB to give possible food ideas.",
      note: "I mostly worked on the backend API, designed schema, and implemented endpoints.",
      tools: ["Node.js", "Express", "JavaScript", "Git", "GitHub", "MongoDB"]
    },
    {
      name: "Python Turtle Crossing Game",
      icon: "🎮",
      description: "Designed an interactive game using object-oriented principles to manage player and obstacle behavior. Implemented real-time collision detection using proximity calculations and built a scoring and level-reset system, achieving full playable functionality.",
      note: null,
      tools: ["Python", "Turtle"]
    },
    {
      name: "OSI-CAN Website Redesign",
      icon: "🎨",
      description: "Collaborated with a team to redesign an existing website, focusing on usability and visual hierarchy. Developed high-fidelity UI prototypes in Figma using Gestalt and UI/UX principles, then translated them into a functional WordPress site. Improved navigation clarity by approximately 35%.",
      note: null,
      tools: ["CSS", "JavaScript", "HTML", "Figma", "WordPress"]
    }
  ]
};

app.get('/', (req, res) => {
  res.render('index', { ...data, page: 'home', pageTitle: 'Home' });
});

app.get('/about', (req, res) => {
  res.render('about', { ...data, page: 'about', pageTitle: 'About Me' });
});

app.get('/experiences', (req, res) => {
  res.render('experiences', { ...data, page: 'experiences', pageTitle: 'Experiences' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
