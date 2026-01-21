
export interface Department {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  experience: string;
  availability: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  photo: string;
}

export interface Statistic {
  label: string;
  value: number;
  suffix: string;
  icon: React.ReactNode;
}
