import { Project } from '@/types';

export const PROJECTS: Project[] = [
  {
    name: 'CropsLab',
    stacks: ['Kotlin', 'Android', 'Firebase', 'OpenCV'],
    description: 'AI-powered Android application for predicting crop diseases and pests. Implements Linear and Logistic Regression for real-time image classification and predictive analysis using Weka and OpenCV.',
    link: 'https://play.google.com/store/apps/details?id=com.coder.moonshot.cropslab',
    logo: '/cropslab_logo.png',
  },
  {
    name: 'MoonshotCraft',
    stacks: ['Golang', 'Next.js', 'Google Cloud'],
    description:
      'Software and SaaS studio engineering accessible, high-performance digital tools and products, including VirtualVows and LocalOrCloud.',
    link: 'https://www.moonshotcraft.com',
    logo: '/moonshotcraft_logo.svg',
  },
];
