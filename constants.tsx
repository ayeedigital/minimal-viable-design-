
import React from 'react';
import { ValueProp, Project } from './types';

export const VALUE_PROPS: ValueProp[] = [
  {
    id: 1,
    title: "Strategy that Strikes",
    description: "We don't just follow trends; we create the lightning. Our deep-dive audit and market analysis ensures your brand doesn't just join the conversation—it leads it with absolute clarity.",
    image: "https://picsum.photos/seed/strat/800/1000",
    color: "bg-foudre-pink"
  },
  {
    id: 2,
    title: "Creative Intelligence",
    description: "Where human instinct meets machine precision. We leverage advanced generative tools to amplify our creative vision, delivering world-class visuals and high-performance assets at scale.",
    image: "https://picsum.photos/seed/ai/800/1000",
    color: "bg-foudre-green"
  },
  {
    id: 3,
    title: "Human Connection",
    description: "Technology is the tool, but people are the pulse. We craft narratives that resonate on a visceral level, turning passive scrollers into passionate advocates for your brand's mission.",
    image: "https://picsum.photos/seed/human/800/1000",
    color: "bg-foudre-light-pink"
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Nexus Global Rebrand",
    category: "Brand Identity",
    image: "https://picsum.photos/seed/proj1/900/1200",
    tags: ["Strategy", "Design", "AI Implementation"]
  },
  {
    id: 2,
    title: "Lumina AI Platform",
    category: "Digital Product",
    image: "https://picsum.photos/seed/proj2/900/1200",
    tags: ["UX/UI", "Naming", "Animation"]
  },
  {
    id: 3,
    title: "Vanguard Spirits",
    category: "Social Campaign",
    image: "https://picsum.photos/seed/proj3/900/1200",
    tags: ["Content", "Community", "Video"]
  }
];
