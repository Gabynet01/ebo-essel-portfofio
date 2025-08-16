import { FeaturedProjects } from "@/models/Projects";

export const featuredProjects: FeaturedProjects[] = [
  {
    id: "nextjs_starter",
    title: "Next.js Starter",
    description: "Production-ready Next.js boilerplate for rapid development.",
    image:
      "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=60",
    logo: "https://seeklogo.com/images/N/next-js-logo-8FCFF51DD2-seeklogo.com.png",
    tools: ["NextJS", "React", "NodeJS"],
  },
  {
    id: "mobile_template",
    title: "React Native Template",
    description:
      "Cross-platform mobile app template following industry best practices.",
    image:
      "https://images.unsplash.com/photo-1522199710521-72d69614c702?auto=format&fit=crop&w=800&q=60",
    logo: "https://seeklogo.com/images/R/react-native-logo-3690B17B47-seeklogo.com.png",
    tools: ["React-Native", "NodeJS"],
  },
  {
    id: "supabase_saas",
    title: "Supabase SaaS Kit",
    description:
      "SaaS starter kit powered by Supabase backend and React frontend.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=60",
    logo: "https://seeklogo.com/images/S/supabase-logo-DCC676FFE2-seeklogo.com.png",
    tools: ["Supabase", "React"],
  },
  // {
  //   id: "angular_admin",
  //   title: "Angular Admin Dashboard",
  //   description: "Modular admin dashboard template built with Angular.",
  //   image: "https://images.unsplash.com/photo-1556157382-97eda9b0285b?auto=format&fit=crop&w=800&q=60",
  //   logo: "https://seeklogo.com/images/A/angular-icon-logo-9946B5D4CF-seeklogo.com.png",
  //   tools: ["Angular"],
  // },
  // {
  //   id: "node_api",
  //   title: "NodeJS API Starter",
  //   description: "Scalable RESTful API starter using Express and TypeScript.",
  //   image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=60",
  //   logo: "https://seeklogo.com/images/N/nodejs-logo-FBE122E377-seeklogo.com.png",
  //   tools: ["NodeJS"],
  // },
];
