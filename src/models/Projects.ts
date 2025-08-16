export const tools = ["NextJS", "React", "Angular", "React-Native", "Supabase", "NodeJS"] as const;
export type Tool = (typeof tools)[number];

export interface FeaturedProjects {
  id: string;
  title: string;
  description: string;
  image: string;
  logo: string;
  tools: Tool[];
}
