export interface WisdomPoint {
  id: string;
  category: string;
  title: string;
  source: string;
  originalText: string;
  modernInterpretation: string;
  applicationScenario: string;
  dynasty: string;
  volume: string;
  year?: string;
  person?: string;
}

export interface Dynasty {
  id: string;
  name: string;
  volumes: string[];
  wisdomCount: number;
  timeRange: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  subCategories?: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  description: string;
}

export interface UserNote {
  id: string;
  wisdomId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserProgress {
  dailyWisdomDate: string;
  viewedWisdoms: string[];
  notes: UserNote[];
  favorites: string[];
}
