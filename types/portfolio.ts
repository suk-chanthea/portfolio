export type NavLink = {
  label: string;
  href: string;
};

export type Project = {
  number: string;
  year: string;
  name: string;
  description: string;
  stack: string[];
  icon: string;
};

export type Experience = {
  dates: string;
  role: string;
  company: string;
  description: string;
  current: boolean;
};

export type Education = {
  year: string;
  icon: string;
  title: string;
  institution: string;
  primary?: boolean;
};

export type Fact = {
  value: string;
  suffix?: string;
  label: string;
};
