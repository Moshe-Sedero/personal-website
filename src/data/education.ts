export interface EducationEntry {
  degree: string
  institution: string
  location?: string
  /** Large label in the education strip, e.g. "B.Sc." */
  short?: string
  field?: string
}

export const education: EducationEntry[] = [
  {
    degree: "B.Sc. in Aerospace Engineering",
    institution: "Technion - Israel Institute of Technology",
    short: "B.Sc.",
    field: "Aerospace Engineering",
  },
]
