export const profile = {
  name: 'Yogesh Sikhwal',
  education: 'Student at IIT Jodhpur',
  location: 'Jodhpur, Rajasthan',
  github: 'https://github.com/yogeshsikhwal77',
  email: 'yogeshsikhwal77@gmail.com',
}

export const routes = [
  {
    id: 'about', number: '01', title: 'About Me', color: 'clay', ink: '#a84427',
    x: 16, y: 27, tilt: -67,
    path: 'M 160 162 C 135 204 126 229 139 268 S 172 329 139 372 S 81 425 97 468 S 95 545 39 600',
    grips: [[14, 44, -23], [14, 62, 21], [10, 78, -20], [5, 96, 11]],
  },
  {
    id: 'journey', number: '02', title: 'My Journey', color: 'teal', ink: '#26675f',
    x: 39, y: 18, tilt: 24,
    path: 'M 390 108 C 371 152 407 180 391 227 S 321 281 337 332 S 372 389 319 442 S 291 523 249 600',
    grips: [[39, 37, 19], [34, 55, 111], [32, 74, -28], [27, 92, 18]],
  },
  {
    id: 'learning', number: '03', title: 'What I’m Learning', color: 'gold', ink: '#9a620c',
    x: 60, y: 37, tilt: -74,
    path: 'M 600 222 C 567 255 588 278 551 315 S 504 353 511 400 S 564 450 533 495 S 487 551 487 600',
    grips: [[55, 52, -22], [51, 65, 16], [54, 81, -24], [49, 95, 12]],
  },
  {
    id: 'projects', number: '04', title: 'Things I’ve Built', color: 'plum', ink: '#663e5c',
    x: 77, y: 15, tilt: -21,
    path: 'M 770 90 C 746 136 772 169 749 215 S 665 262 684 315 S 726 361 700 419 S 670 512 704 600',
    grips: [[75, 36, 14], [68, 52, -21], [70, 70, 19], [69, 89, 6]],
  },
  {
    id: 'outside', number: '05', title: 'Outside Tech', color: 'sage', ink: '#526139',
    x: 88, y: 53, tilt: -55,
    path: 'M 880 318 C 872 366 916 390 889 433 S 843 470 858 518 S 886 568 849 600',
    grips: [[89, 71, -18], [86, 85, 15], [85, 96, -10]],
  },
] as const

export type Route = (typeof routes)[number]

export const milestones = [
  {
    period: 'Now',
    title: 'Exploring multi-agent systems',
    description: 'I’m learning to build stateful AI workflows with LangGraph and expanding my backend skills with NestJS and Prisma.',
  },
  {
    period: '2023–2024',
    title: 'Building with full-stack tools and GenAI',
    description: 'I built SpectraFi to explore how a document assistant could answer questions about charts and tables as well as text.',
  },
  {
    period: 'Since 2022',
    title: 'Getting started at IIT Jodhpur',
    description: 'I started with competitive programming and data structures in C++, then took up Python and machine learning.',
  },
]

export const learning = [
  { title: 'Agentic AI', detail: 'Stateful workflows and multi-agent systems', tools: ['LangGraph', 'LangChain', 'RAG'] },
  { title: 'Backend development', detail: 'APIs and data modeling', tools: ['NestJS', 'Prisma', 'PostgreSQL'] },
  { title: 'Computer science fundamentals', detail: 'Algorithms, data structures, and problem solving', tools: ['C++', 'Python'] },
]
