export interface FlooringType {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  image: string;
  icon: string;
  features: string[];
  applications: string[];
  certifications: string[];
  specifications: {
    label: string;
    value: string;
  }[];
}

export interface InstallationStep {
  number: number;
  title: string;
  description: string;
  icon: string;
  duration: string;
}

export interface FlooringBenefit {
  icon: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  title: string;
  category: string;
  alt: string;
}

export interface FlooringCategory {
  id: string;
  name: string;
  count: number;
}
