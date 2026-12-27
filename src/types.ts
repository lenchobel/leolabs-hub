export type ProjectCategory = 'all' | 'ai' | 'web' | 'cli' | 'mobile';

export interface ProjectMetric {
  label: string;
  value: string;
  detail?: string;
}

export interface ArchitectureStep {
  title: string;
  description: string;
  tech: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption?: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: 'ai' | 'web' | 'cli' | 'mobile';
  categoryLabel: string;
  description: string;
  problemSolved: string;
  techStack: string[];
  subdomain: string;
  liveDemoUrl: string;
  githubUrl: string;
  hasDownloadRelease: boolean;
  releaseUrl?: string;
  releaseVersion?: string;
  downloadStats?: {
    repo: string;
    tag: string;
  };
  image?: string | null;
  screenshots?: ProjectScreenshot[];
  featured: boolean;
  status: 'production' | 'stable' | 'beta';
  metrics: ProjectMetric[];
  architectureDetails: {
    overview: string;
    flow: ArchitectureStep[];
    concurrencyModel: string;
    throughputBenchmark: string;
  };
}

export interface TechItem {
  name: string;
  category: 'languages' | 'databases_ai' | 'infra';
  iconName?: string;
  level: 'Expert' | 'Advanced' | 'Proficient';
  experienceYears: number;
  highlight: string;
  associatedProjects: string[]; // project ids
}

export interface TerminalCommandOutput {
  command: string;
  output: string | string[];
  type?: 'text' | 'success' | 'error' | 'table' | 'banner';
}
