// ─────────────────────────────────────────────────────────────
// projects.js  —  all images imported from src/assets/projects/
// Add your image file to src/assets/projects/ then import it here
// ─────────────────────────────────────────────────────────────

import signalSiegeImg   from '../assets/projects/signal-siege.jpg'
import lastLaunchImg    from '../assets/projects/last-launch.jpg'
import classicPongImg   from '../assets/projects/classic-pong.jpg'
import flappyBirdImg    from '../assets/projects/flappy-bird.jpg'
import snakeGameImg     from '../assets/projects/snake-game.jpg'
import wordGuessImg     from '../assets/projects/word-guess.jpg'
import cyberpunkImg     from '../assets/projects/cyberpunk.jpg'
//import retroarcadeImg   from '../assets/projects/retroarcade.jpg'
//import skyrouteImg      from '../assets/projects/skyroute.jpg'
//import bookconnectImg   from '../assets/projects/bookconnect.jpg'
//import senseguideImg    from '../assets/projects/senseguide.jpg'
import hackathonImg     from '../assets/projects/hackathon-poster.jpg'
import codeoffImg       from '../assets/projects/codeoff-poster.jpg'
import ramadanImg       from '../assets/projects/ramadan-poster.jpg'
import electroImg       from '../assets/projects/electro-poster.jpg'
import flutterfloweImg  from '../assets/projects/flutterflow-poster.jpg'

// Temporary placeholders for missing images — remove these lines when you add the real files
const retroarcadeImg  = ''
const skyrouteImg     = ''
const bookconnectImg  = ''
const senseguideImg   = ''

export const projects = [
  // ── GAME DEV ──────────────────────────────────────────────
  {
    id: 1,
    title: "SIGNAL SIEGE",
    subtitle: "Unity Battle Game Prototype",
    category: "Game Dev",
    tags: ["Unity", "C#", "Game Design"],
    description:
      "A real-time battle game prototype featuring player movement, combat mechanics, health systems, enemy AI behavior, collision detection, and full scene management.",
    image: signalSiegeImg,
    github: "https://github.com/HRITHIKA-NAIR",
    live: null,
    highlight: true,
  },
  {
    id: 2,
    title: "THE LAST LAUNCH",
    subtitle: "Unity Escape Game Prototype",
    category: "Game Dev",
    tags: ["Unity", "C#", "NPC AI", "3D Design"],
    description:
      "A 3D sci-fi escape game with checkpoint-based level progression, NPC patrol AI, environmental hazards, a countdown timer system, and multiple endings driven by player decisions.",
    image: lastLaunchImg,
    github: "https://github.com/HRITHIKA-NAIR",
    live: "https://khadijah-syed.itch.io/f21gp-thelastlaunch-pg-group-2?secret=BYr21efWcog2HV4OFnpQiu760w",
    highlight: true,
  },
  {
    id: 3,
    title: "Classic Pong",
    subtitle: "Python Arcade Game",
    category: "Game Dev",
    tags: ["Python", "PyGame"],
    description:
      "A faithful recreation of the classic Pong arcade game built with Python and PyGame, featuring two-player controls and score tracking.",
    image: classicPongImg,
    github: "https://github.com/HRITHIKA-NAIR/Classic_Pong",
    live: null,
    highlight: false,
  },
  {
    id: 4,
    title: "Flappy Bird Clone",
    subtitle: "Python Arcade Game",
    category: "Game Dev",
    tags: ["Python", "PyGame"],
    description:
      "A Flappy Bird clone built in Python using PyGame, featuring procedurally generated pipes, collision detection, and a score system.",
    image: flappyBirdImg,
    github: "https://github.com/HRITHIKA-NAIR/Flappy_Bird_Clone",
    live: null,
    highlight: false,
  },
  {
    id: 5,
    title: "Apple & Snake Game",
    subtitle: "Python Arcade Game",
    category: "Game Dev",
    tags: ["Python", "PyGame"],
    description:
      "A classic Snake game built with Python and PyGame, featuring growing snake mechanics, randomised apple spawning, and game-over detection.",
    image: snakeGameImg,
    github: "https://github.com/HRITHIKA-NAIR/Apple-and-Snake-Game",
    live: null,
    highlight: false,
  },
  {
    id: 6,
    title: "Word Guessing Game",
    subtitle: "Python Terminal Game",
    category: "Game Dev",
    tags: ["Python"],
    description:
      "A terminal-based word guessing game built in Python where players guess a hidden word letter by letter with limited attempts.",
    image: wordGuessImg,
    github: "https://github.com/HRITHIKA-NAIR/Build-a-Word-Guessing-Game-with-Python",
    live: null,
    highlight: false,
  },
  // ── OTHER PROJECTS ─────────────────────────────────────────
  {
    id: 7,
    title: "Cyberpunk Wizardry Diorama",
    subtitle: "Interactive 3D Environment",
    category: "3D / Graphics",
    tags: ["Blender", "Unreal Engine", "WebGPU"],
    description:
      "A 3D interactive environment built with Blender for modelling, Unreal Engine for animation, and WebGPU for real-time browser interaction.",
    image: cyberpunkImg,
    github: "https://github.com/HRITHIKA-NAIR",
    live: null,
    highlight: false,
  },
  {
    id: 8,
    title: "RetroArcadeBrowser",
    subtitle: "Custom Web Browser in C#",
    category: "Desktop App",
    tags: ["C#", "Windows Forms", "Visual Studio"],
    description:
      "A functional web browser built using C# in a Windows Forms App within Visual Studio — demonstrating desktop application development fundamentals.",
    image: retroarcadeImg,
    github: "https://github.com/HRITHIKA-NAIR/RetroArcadeBrowser",
    live: null,
    highlight: false,
  },
  {
    id: 9,
    title: "SKYROUTE",
    subtitle: "Flight Booking System",
    category: "Desktop App",
    tags: ["Java", "javax", "UI"],
    description:
      "A desktop flight booking system built in Java using javax for the UI, allowing users to search, book, and manage flight reservations.",
    image: skyrouteImg,
    github: "https://github.com/HRITHIKA-NAIR/SKYROUTE---Flight-booking-system",
    live: null,
    highlight: false,
  },
  {
    id: 10,
    title: "BookConnect",
    subtitle: "Community Book Sharing App",
    category: "App Dev",
    tags: ["Flutter", "Dart", "Mobile"],
    description:
      "A mobile application enabling users to borrow, lend, and discover books within a community — built with Flutter and Dart for cross-platform support.",
    image: bookconnectImg,
    github: "https://github.com/HRITHIKA-NAIR",
    live: null,
    highlight: false,
  },
  {
    id: 11,
    title: "SenseGuide",
    subtitle: "Assistive Wearable for the Visually Impaired",
    category: "IoT",
    tags: ["IoT", "Sensors", "Python", "GPS"],
    description:
      "A wearable system using sensors, camera, GPS and RTC to enable real-time obstacle detection and audio feedback — improving mobility and safety for visually impaired users.",
    image: senseguideImg,
    github: "https://github.com/HRITHIKA-NAIR",
    live: null,
    highlight: false,
  },
  // ── GRAPHIC DESIGN ─────────────────────────────────────────
  {
    id: 12,
    title: "Google Solution Challenge Hackathon Poster",
    subtitle: "Graphic Design — Adobe Illustrator / Photoshop",
    category: "Graphic Design",
    tags: ["Adobe Illustrator", "Photoshop", "Poster Design"],
    description:
      "Event poster designed for the Manipal Academy Google Solution Challenge Hackathon, featuring bold typography, GDSC branding, and a high-contrast illustrated composition.",
    image: hackathonImg,
    github: null,
    live: null,
    highlight: false,
  },
  {
    id: 13,
    title: "Code-Off: Learn, Code, Conquer",
    subtitle: "Graphic Design — Adobe Illustrator / Photoshop",
    category: "Graphic Design",
    tags: ["Adobe Illustrator", "Photoshop", "Poster Design"],
    description:
      "Promotional poster for the Manipal Dubai Code-Off competition. Dark tech aesthetic with hexagonal programming language icons and bold typographic hierarchy.",
    image: codeoffImg,
    github: null,
    live: null,
    highlight: false,
  },
  {
    id: 14,
    title: "Ramadan Kareem Greeting",
    subtitle: "Graphic Design — Adobe Illustrator / Photoshop",
    category: "Graphic Design",
    tags: ["Adobe Illustrator", "Photoshop", "Digital Illustration"],
    description:
      "A festive Ramadan Kareem digital illustration featuring a crescent moon, mosque silhouette, hanging stars, and warm golden typography on a deep navy background.",
    image: ramadanImg,
    github: null,
    live: null,
    highlight: false,
  },
  {
    id: 15,
    title: "Electro Festival Poster",
    subtitle: "Graphic Design — Adobe Illustrator / Photoshop",
    category: "Graphic Design",
    tags: ["Adobe Illustrator", "Photoshop", "Event Design"],
    description:
      "High-energy music festival poster with a neon purple palette, retro grid aesthetic, skull illustration with headphones, and glitch-style typography.",
    image: electroImg,
    github: null,
    live: null,
    highlight: false,
  },
  {
    id: 16,
    title: "GDSC FlutterFlow App Hackathon",
    subtitle: "Graphic Design — Adobe Illustrator / Photoshop",
    category: "Graphic Design",
    tags: ["Adobe Illustrator", "Photoshop", "Poster Design"],
    description:
      "Hackathon promotional poster for the GDSC FlutterFlow App challenge at Manipal Dubai. Travel theme with Flutter branding, dynamic layout, and prize highlight typography.",
    image: flutterfloweImg,
    github: null,
    live: null,
    highlight: false,
  },
]