export type Study = {
  degree: string;
  university: string;
  period: string;
  location: string;
};

export const EDUCATION = [
  {
    degree: "Bachelor of Computer Engineering",
    university: "Rajamangala University of Technology Thanyaburi",
    period: "2016 – 2021",
    location: "Pathum Thani, Thailand",
  },
] as const satisfies readonly Study[];
