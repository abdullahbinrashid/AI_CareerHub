export type Opportunity = {
  id: string;
  company: string;
  role: string;
  location: string;
  type: string;
  match: number;
  color: string;
  tags: string[];
  description: string;
};

export const opportunities: Opportunity[] = [
  {
    id: "northstar",
    company: "Northstar Labs",
    role: "Product Design Intern",
    location: "New York, NY / Hybrid",
    type: "Internship",
    match: 96,
    color: "#ccebdc",
    tags: ["Figma", "Research", "0-1 products"],
    description:
      "Help shape tools that make complex work feel simple. You will partner with product and engineering from early concepts through launch.",
  },
  {
    id: "loom",
    company: "Loom & Line",
    role: "Junior Brand Strategist",
    location: "Remote · US",
    type: "Full-time",
    match: 91,
    color: "#f5df9a",
    tags: ["Brand", "Content", "Strategy"],
    description:
      "Join a small, thoughtful brand team building a distinct voice for the next generation of independent makers.",
  },
  {
    id: "common",
    company: "Common Thread",
    role: "Community Operations Fellow",
    location: "Chicago, IL",
    type: "Fellowship",
    match: 84,
    color: "#ffc4b9",
    tags: ["Community", "Events", "Operations"],
    description:
      "Create welcoming experiences for a growing community of ambitious early-career builders and mentors.",
  },
];
