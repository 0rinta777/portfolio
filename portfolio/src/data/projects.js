// All portfolio projects live here.
// Each project: { title, description, cover, type, images?, url? }
//   type 'gallery' -> click opens the images in the lightbox
//   type 'link'    -> click opens the url in a new tab
//   type 'none'    -> card just shows, nothing happens on click
//   cover: null    -> a pink "coming soon" style placeholder is shown instead of an image

export const designProjects = [
  {
    title: 'DTP Portfolio',
    description: 'My DTP exam project: an interactive portfolio made in InDesign that brings together all my design work from throughout the course.',
    cover: '/assets/design/dtpcover.jpg',
    type: 'link',
    url: 'https://indd.adobe.com/view/2f1f1eba-bb20-49cb-a78b-fb717fbc2c4c',
  },
  {
    title: 'The Lab',
    description: 'An interior redesign concept for our school LAB: a cozy lounge and a tidy maker room, tied together with one colour palette and a clear layout for every machine.',
    cover: '/assets/design/labcover.jpg',
    type: 'gallery',
    images: [
      '/assets/design/lab/lab03.jpg',
      '/assets/design/lab/lab04.jpg',
      '/assets/design/lab/lab05.jpg',
      '/assets/design/lab/lab06.jpg',
      '/assets/design/lab/lab07.jpg',
      '/assets/design/lab/lab08.jpg',
      '/assets/design/lab/lab09.jpg',
      '/assets/design/lab/lab10.jpg',
      '/assets/design/lab/lab11.jpg',
      '/assets/design/lab/lab12.jpg',
      '/assets/design/lab/lab13.jpg',
      '/assets/design/lab/lab14.jpg',
      '/assets/design/lab/lab15.jpg',
    ],
  },
  {
    title: 'International Day 2025',
    description: 'Posters I designed for International Day 2025, made in two formats: an A4 print version and a version for the TV screens around school, so the event was visible everywhere.',
    cover: '/assets/intdaycover.jpg',
    type: 'gallery',
    images: [
      '/assets/intday/intdayA4.jpg',
      '/assets/intday/intdayTV.jpg',
    ],
  },
  {
    title: 'Photography',
    description: 'Personal photography and one of my favourite hobbies. A mix of portraits, city shots from Copenhagen, landscapes and quiet everyday details.',
    cover: '/assets/photographycover.jpg',
    type: 'gallery',
    images: [
      '/assets/photography/church.jpg',
      '/assets/photography/countryside.jpg',
      '/assets/photography/couple.jpg',
      '/assets/photography/cph1.jpg',
      '/assets/photography/cph2.jpg',
      '/assets/photography/cph3.jpg',
      '/assets/photography/cph4.jpg',
      '/assets/photography/ferriswheel.jpg',
      '/assets/photography/fog.jpg',
      '/assets/photography/forest.jpg',
      '/assets/photography/kirkilai.jpg',
      '/assets/photography/lamp.jpg',
      '/assets/photography/mill.jpg',
      '/assets/photography/nature.jpg',
      '/assets/photography/portait1.jpg',
      '/assets/photography/portrait.jpg',
      '/assets/photography/portrait2.jpg',
      '/assets/photography/portrait3.jpg',
      '/assets/photography/ship.jpg',
      '/assets/photography/snow.jpg',
      '/assets/photography/table.jpg',
    ],
  },
  {
    title: 'White Picnic',
    description: 'A community event in my hometown that I helped organise as one of the organisers. I coordinated and marketed the event and designed its visual identity and leaflets.',
    cover: '/assets/bpcover.jpg',
    type: 'gallery',
    images: [
      '/assets/bp/bpleaflet1.jpg',
      '/assets/bp/bpleaflet2.jpg',
      '/assets/bp/cover.jpg',
    ],
  },
  {
    title: 'AJC Youth Home',
    description: 'Visual identity and print design for a youth home, where I worked as a visual designer and creative assistant. Leaflets and a poster with a friendly, welcoming look for young people.',
    cover: '/assets/ajccover.png',
    type: 'gallery',
    images: [
      '/assets/ajc/AJCleaflet1.jpg',
      '/assets/ajc/AJCleaflet2.jpg',
      '/assets/ajc/AJCposter.jpg',
    ],
  },
  {
    title: 'Brochure',
    description: 'An interactive digital brochure for Esbjerg Center, designed as a flipbook you can page through online.',
    cover: '/assets/brochurecover.jpg',
    type: 'link',
    url: 'https://heyzine.com/flip-book/68cfafdf50.html',
  },
]

export const developmentProjects = [
  {
    title: 'Y2kam',
    description: 'A Y2K-inspired photo app built with Appwrite on the backend. Capture moments in the booth and share them on the wall, which gives the app its social side. Graded 12.',
    cover: '/assets/dev/y2kamcover.jpg',
    type: 'link',
    url: 'https://y2kam.appwrite.network/',
  },
  {
    title: 'Glam',
    description: 'A group exam project: a beauty website for cruelty-free, sustainable makeup, built with WordPress. It has a blog section with makeup guides and a fictional webshop made with WooCommerce.',
    cover: '/assets/dev/glamcover.jpg',
    type: 'link',
    url: 'https://glamweb.dk/',
  },
  {
    title: 'Todo app',
    description: 'A task manager built for my Basic Development Environments exam, where I worked with GitHub and TypeScript. Add todos with priority levels, search, sort by priority and pick a theme color. Graded 10.',
    cover: '/assets/dev/todocover.jpg',
    type: 'link',
    url: 'https://0rinta777.github.io/bde-project/',
  },
  {
    title: 'Business DE-DK',
    description: 'My second group exam project, a platform connecting businesses across the Danish-German border. I mainly focused on the design, UX/UI and the marketing campaign, while still understanding how the code works.',
    cover: '/assets/dev/businesscover.jpg',
    type: 'link',
    url: 'https://business-de-dk-20a16.web.app/',
  },
  {
    title: 'The Brothers Lionheart',
    description: 'My first website, built with my group as an exam project. A promotional site for The Brothers Lionheart play at MusikHuset Esbjerg, made with pure HTML and CSS.',
    cover: '/assets/dev/lionheartcover.jpg',
    type: 'link',
    url: 'https://karvin01.github.io/Semester-project-webpage/index.html',
  },
]
