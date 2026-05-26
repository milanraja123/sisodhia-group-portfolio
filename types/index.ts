export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  quote: string;
}

export interface ProjectDetail {
  id: string;
  title: string;
  location: string;
  desc: string;
  icon: string;
}

export interface ProjectForm {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  details: string;
}
