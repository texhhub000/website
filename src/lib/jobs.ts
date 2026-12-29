export type Job = {
  id: string;
  title: string;
  company: string;
  initials: string;
  color: string;
  location: string;
  type: string;
  salary: string;
  minSalary: number;
  experience: string;
  category: string;
  posted: string;
  applicants: number;
  featured?: boolean;
  tags: string[];
  description: string;
};

export const seedJobs: Job[] = [
  {
    id: "job-01",
    title: "Customer Support Executive",
    company: "Meesho",
    initials: "M",
    color: "#fce9ed",
    location: "Bengaluru",
    type: "Full-time",
    salary: "₹3.2 – 4.5 LPA",
    minSalary: 3,
    experience: "0–2 years",
    category: "Customer support",
    posted: "2 days ago",
    applicants: 48,
    featured: true,
    tags: ["English", "Customer service", "Freshers welcome"],
    description:
      "Help customers get the best out of their shopping experience. You will answer questions over chat and phone, solve issues with care, and work with our operations team to keep every order moving.",
  },
  {
    id: "job-02",
    title: "Sales Associate",
    company: "Tata Digital",
    initials: "T",
    color: "#e5f0ff",
    location: "Mumbai",
    type: "Full-time",
    salary: "₹2.8 – 4 LPA",
    minSalary: 2,
    experience: "0–3 years",
    category: "Sales & marketing",
    posted: "Today",
    applicants: 26,
    tags: ["Communication", "Retail sales", "Incentives"],
    description:
      "Build lasting customer relationships and help people discover products they love. This is a hands-on role with a supportive team, clear growth paths, and performance incentives.",
  },
  {
    id: "job-03",
    title: "Data Entry Operator",
    company: "Airtel",
    initials: "A",
    color: "#ffe9e8",
    location: "Delhi",
    type: "Work from home",
    salary: "₹18,000 – 25,000 / month",
    minSalary: 2,
    experience: "Fresher",
    category: "Data entry",
    posted: "1 day ago",
    applicants: 112,
    tags: ["Excel", "Typing", "Remote"],
    description:
      "Join Airtel's operations team and keep customer records accurate and up to date. A great opportunity for detail-oriented freshers looking for flexible, remote work.",
  },
  {
    id: "job-04",
    title: "Frontend Developer",
    company: "Razorpay",
    initials: "R",
    color: "#e9eaff",
    location: "Bengaluru",
    type: "Full-time",
    salary: "₹8 – 14 LPA",
    minSalary: 8,
    experience: "2–4 years",
    category: "IT & software",
    posted: "3 days ago",
    applicants: 36,
    featured: true,
    tags: ["React", "TypeScript", "Hybrid"],
    description:
      "Create reliable, accessible interfaces that power payments for millions of businesses. Work closely with product and design in a collaborative engineering team.",
  },
  {
    id: "job-05",
    title: "HR Intern",
    company: "Swiggy",
    initials: "S",
    color: "#fff1df",
    location: "Hyderabad",
    type: "Internship",
    salary: "₹15,000 – 20,000 / month",
    minSalary: 2,
    experience: "Fresher",
    category: "Human resources",
    posted: "Today",
    applicants: 19,
    tags: ["Recruitment", "People skills", "Internship"],
    description:
      "Get practical experience in talent acquisition and people operations. You'll help coordinate interviews, connect with candidates, and support a people-first workplace.",
  },
  {
    id: "job-06",
    title: "Delivery Partner",
    company: "Zepto",
    initials: "Z",
    color: "#f0eaff",
    location: "Pune",
    type: "Part-time",
    salary: "Up to ₹35,000 / month",
    minSalary: 3,
    experience: "Any experience",
    category: "Delivery",
    posted: "5 hours ago",
    applicants: 73,
    tags: ["Flexible shifts", "Weekly payouts", "Bike required"],
    description:
      "Choose shifts that work for you and earn with every delivery. Get weekly payouts, local support, and incentives for peak-hour deliveries.",
  },
  {
    id: "job-07",
    title: "Accounts Assistant",
    company: "PhonePe",
    initials: "P",
    color: "#e7f2ff",
    location: "Chennai",
    type: "Full-time",
    salary: "₹3 – 5 LPA",
    minSalary: 3,
    experience: "1–3 years",
    category: "Accounting",
    posted: "2 days ago",
    applicants: 31,
    tags: ["Tally", "GST", "Excel"],
    description:
      "Support day-to-day accounting operations, reconciliations, and month-end reporting. Ideal for someone who enjoys accuracy and wants to grow with a fast-moving finance team.",
  },
  {
    id: "job-08",
    title: "Graphic Designer",
    company: "Nykaa",
    initials: "N",
    color: "#ffedf5",
    location: "Mumbai",
    type: "Full-time",
    salary: "₹4 – 7 LPA",
    minSalary: 4,
    experience: "1–3 years",
    category: "Design",
    posted: "Yesterday",
    applicants: 54,
    tags: ["Figma", "Adobe Creative Suite", "Hybrid"],
    description:
      "Bring beauty and lifestyle stories to life through thoughtful visual design. Partner with marketing and product teams to create campaigns across digital channels.",
  },
];
