export const profile = {
  name: 'Yogesh Sikhwal',
  education: 'B.Tech student at IIT Jodhpur',
  institution: 'Indian Institute of Technology Jodhpur',
  location: 'Rajasthan, India',
  github: 'https://github.com/yogeshsikhwal77',
  linkedin: 'https://www.linkedin.com/in/yogesh-sikhwal-0198753b3',
  email: 'yogeshsikhwal77@gmail.com',
}

export const routes = [
  {
    id: 'journey', title: 'My Journey', label: ['My', 'Journey'], color: 'coral', ink: '#f45547', x: 451, y: 235, tilt: -12,
    preview: 'From my first programs to training FireLM.',
    path: 'M451 235 C426 288 423 330 438 386 S475 458 440 505 S406 557 421 611 S385 690 399 727 S378 807 350 859 S337 887 322 924',
    grips: [[440, 477, 12], [429, 610, -19], [394, 722, -20], [351, 860, -38]],
  },
  {
    id: 'learning', title: 'What I’m Learning', label: ['What I’m', 'Learning'], color: 'teal', ink: '#037c79', x: 615, y: 368, tilt: -10,
    preview: 'AI, computer science, business, finance, and open source.',
    path: 'M615 368 C569 391 573 437 574 478 S581 519 557 560 S534 618 539 649 S504 701 518 744 S524 781 507 820 S511 874 514 925',
    grips: [[576, 537, 23], [557, 628, -17], [530, 716, 12], [509, 831, -26]],
  },
  {
    id: 'projects', title: 'Things I’ve Built', label: ['Things', 'I’ve Built'], color: 'yellow', ink: '#ffde20', x: 759, y: 179, tilt: -10,
    preview: 'Six projects, from a language model to financial AI.',
    path: 'M759 179 C739 250 761 277 767 325 S754 401 734 440 S688 503 680 548 S660 609 643 658 S618 718 625 767 S610 851 596 923',
    grips: [[749, 378, -17], [688, 531, 13], [647, 701, -24], [682, 861, 25]],
  },
  {
    id: 'outside', title: 'Outside Tech', label: ['Outside', 'Tech'], color: 'orange', ink: '#ff9251', x: 897, y: 361, tilt: -16,
    preview: 'Business ideas, markets, video games, and unusual movies.',
    path: 'M897 361 C871 414 868 461 881 509 S874 573 854 608 S815 669 822 710 S802 776 814 823 S835 880 834 926',
    grips: [[872, 549, 7], [847, 646, -24], [801, 788, 16]],
  },
] as const

export type Route = (typeof routes)[number]
export type Destination = Route['id'] | 'about' | 'contact'

export const milestones = [
  ['First programs', 'I started by learning how to break problems into smaller pieces and express a solution in code.'],
  ['Python and C++', 'Python became a tool for working with data. C++ gave me a way to practice data structures, algorithms, and competitive programming.'],
  ['Machine learning and deep learning', 'I moved from writing programs by hand to exploring how models learn from examples and how to evaluate their predictions.'],
  ['Full-stack applications', 'I began connecting interfaces, APIs, and data so an idea could become a usable application.'],
  ['Generative AI and language models', 'I explored retrieval and multimodal models through projects such as SpectraFi, which answers questions about financial PDFs.'],
  ['Building and training FireLM', 'I worked through the language-model pipeline, from a custom tokenizer and pretraining to fine-tuning, preference alignment, and evaluation.'],
  ['RAG and multi-agent systems', 'RepoPilot brought together repository retrieval and specialized agents to investigate software issues, draft changes, and run tests in an isolated workspace.'],
  ['Financial AI with Fiscoryn', 'Fiscoryn connects my interest in finance with financial statement analysis, forecasting, and document intelligence.'],
  ['Preparing for open source and GSoC', 'I’m sharpening my Git and GitHub workflow and preparing to contribute to open-source projects and explore Google Summer of Code.'],
] as const

export const learning = [
  { title: 'Artificial intelligence', detail: 'How models learn, retrieve information, and act together.', topics: ['Machine learning', 'Deep learning', 'Transformers', 'LLM training', 'RAG', 'Multi-agent systems', 'LangGraph'] },
  { title: 'Computer science', detail: 'From programming fundamentals to the way software is organized.', topics: ['Data structures and algorithms', 'C++', 'Python', 'Software architecture', 'Backend development'] },
  { title: 'Business and finance', detail: 'How ideas become products and how products become businesses.', topics: ['Entrepreneurship', 'Product development', 'Financial markets', 'Fintech', 'Business models'] },
  { title: 'Open source', detail: 'Learning in public and getting ready to work on shared codebases.', topics: ['Git and GitHub', 'Open-source contributions', 'GSoC preparation'] },
]

export const interests = [
  ['Entrepreneurship', 'I like thinking about business ideas and what it would take to turn one into something people use.'],
  ['Financial markets', 'I’m interested in how markets work and how to make financial information easier to understand.'],
  ['Businesses and products', 'I’m curious about the choices that shape products, from the customer problem to the business model.'],
  ['Video games', 'I enjoy playing games and seeing how their rules, worlds, and design fit together.'],
  ['Unusual movies', 'I enjoy movies with strange premises, surprising ideas, or an unconventional way of telling a story.'],
  ['Learning across disciplines', 'I like following an idea outside my usual subjects and seeing what it can teach me.'],
] as const
