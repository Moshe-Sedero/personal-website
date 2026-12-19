// Shared view-transition-name values, so a project tile and its case-study page agree.
// Kept out of the "use client" ViewTransitions module so server components can call them.
export const vtName = {
  image: (slug: string) => `case-image-${slug}`,
}
