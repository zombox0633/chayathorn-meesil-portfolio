export type Study = {
  degree: string;
  university: string;
  /** Date range only — "2016 – 2021". */
  period: string;
  /** "Pathum Thani, Thailand". */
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
