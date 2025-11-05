// Define the feature item type with icon property
export interface FeatureItem {
  title: string;
  description: string;
  icon?: string; // Optional to maintain backward compatibility
}

// Define the social proof logo type
export interface SocialProofLogo {
  name: string;
  image: string;
}

// Define the blog article type
export interface BlogArticle {
  date: string;
  image: string;
  title: string;
  category: string;
  description: string;
}

// Define the case study type
export interface CaseStudy {
  thumbnailUrl: string;
  title: string;
  description: string;
  link: string;
}
