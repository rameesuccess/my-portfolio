import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "game-hub",
    title: "Game Hub",
    badge: "Featured",
    stack: "TypeScript",
    category: "Web Development",

    summary:
      "A game discovery app built with React and TypeScript. It loads real game data from the RAWG API, allowing users to search for games and filter them by genre and platform.",

    highlights: [
      "Live search, genre filter and platform filter",
      "Six sorting options",
      "Critic score badges and platform icons",
      "Loading skeletons and responsive layout",
    ],

    technologies: ["React", "TypeScript", "Chakra UI", "Axios", "RAWG API"],

    image: `${import.meta.env.BASE_URL}images/projects/gamehubsp.jpg`,

    imageAlt: "Game Hub application showing game discovery cards",

    githubUrl: "https://github.com/rameesuccess/Game-Hub",

    liveUrl: "https://gamehub-remedan.vercel.app/",
  },

  {
    id: "expense-tracker",
    title: "Expense Tracker",
    category: "Web Development",

    summary:
      "A budget tracker with a dashboard displaying monthly income, total spending, remaining budget, and spending statistics.",

    technologies: ["HTML", "CSS", "Javascript"],

    image: `${import.meta.env.BASE_URL}images/projects/expensetr.jpg`,

    imageAlt: "Expense Tracker dashboard showing financial statistics",
  },

  {
    id: "smart-todo-list",
    title: "Smart To-Do List",
    badge: "Earlier Project",
    stack: "JavaScript",
    category: "Web Development",

    summary:
      "A task management application built with HTML, CSS and JavaScript. It includes task priorities, due dates, reminders and progress charts.",

    technologies: ["HTML", "CSS", "JavaScript"],

    image: `${import.meta.env.BASE_URL}images/projects/todo.jpg`,

    imageAlt: "Smart To-Do List dashboard",

    githubUrl: "https://github.com/rameesuccess/my_first_to_do_list",

    liveUrl: "https://rameesuccess.github.io/my_first_to_do_list/",
  },
];
