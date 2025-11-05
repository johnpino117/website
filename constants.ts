// ===== TYPESCRIPT TYPE DEFINITIONS =====
export interface FeatureItem {
  title: string;
  description: string;
  icon?: string;
}

export interface SocialProofLogo {
  name: string;
  image: string;
}

export interface BlogArticle {
  date: string;
  image: string;
  title: string;
  category: string;
  description: string;
}

export interface CaseStudy {
  thumbnailUrl: string;
  title: string;
  description: string;
  link: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface HowItWorksStep {
  title: string;
  description: string;
}

// ===== COMPANY INFORMATION =====
export const COMPANY_NAME = 'Growth Script';
export const COMPANY_TAGLINE = 'We help businesess generate more profit.';
export const COMPANY_DESCRIPTION = 'We help businesess achieve predictable revenue growth by leveraging AI-driven analytics so they can consistently close more deals without increasing headcount.';
export const COMPANY_NICHE = 'Businesess';
export const COMPANY_EMAIL = 'pooja.prayash@gmail.com';
export const WEBSITE_URL = 'https://growthscript.io';

// ===== BRANDING CONFIGURATION =====
export const COMPANY_LOGO = ''; // Path to custom logo image (e.g., '/images/custom-logo.svg')
export const COMPANY_FAVICON = ''; // Path to custom favicon (e.g., '/images/custom-favicon.ico')
export const DEFAULT_THEME: 'light' | 'dark' = 'dark';

// ===== FOUNDER INFORMATION =====
export const FOUNDER_NAME = 'Pooja Kalita';
export const FOUNDER_TITLE = 'Founder & CEO';
export const FOUNDER_EXPERIENCE_YEARS = '15+';
export const FOUNDER_IMAGE_URL = '';
export const FOUNDER_LINKEDIN_URL = '';

// ===== CALENDLY/BOOKING CONFIGURATION =====
export const CALENDLY_LINK = 'https://calendly.com/pooja-prayash/60min';
export const CALENDAR_SYSTEM: 'calendly' | 'ghl' = 'calendly';
export const GHL_EMBED_CODE: string = ''; // Paste the full GHL calendar URL here (not the embed code)

// ===== HERO SECTION =====
export const HERO_HEADLINE = 'Custom AI Systems That Cut Costs & Accelerate Growth';
export const HERO_SUBHEADLINE = 'Deploy tailored AI strategies that save time, reduce inefficiencies, and drive measurable business impact..';
export const HERO_CTA_TEXT = 'Book a call with us';
export const HERO_ATTENTION_TEXT = 'Business Owners';

// ===== VSL SECTION =====
export const VSL_URL = '';

// ===== SOCIAL PROOF SECTION =====
export const SOCIAL_PROOF_TITLE = '';
export const SOCIAL_PROOF_LOGOS: SocialProofLogo[] = [
  { name: 'Google', image: '/images/google.svg' },
  { name: 'Microsoft', image: '/images/microsoft.svg' },
  { name: 'GitHub', image: '/images/github.svg' },
  { name: 'Uber', image: '/images/uber.svg' },
  { name: 'Notion', image: '/images/notion.svg' }
];

// ===== WHO IS THIS FOR SECTION =====
export const WHO_IS_THIS_FOR_TITLE = 'Who is this for?';
export const WHO_IS_THIS_FOR_WARNING = 'This is for Businesess that want to optimize their operations, lead flow and boost revenue.';
export const WHO_IS_THIS_FOR_FEATURES: FeatureItem[] = [
  {
      title: 'Manual Workflow Bottlenecks',
      description: "If you're spending too much time on repetitive, non-revenue tasks like updating CRMs or managing backend ops, it can drain productivity and reduce focus on closing deals.",
      icon: 'alert-circle'
    },
  {
      title: 'Outreach & Conversion Gaps',
      description: "If you're struggling to scale outreach and turn demos into paying customers, it can stall pipeline velocity and limit your revenue growth potential.",
      icon: 'bar-chart'
    },
  {
      title: 'Slow Customer Response',
      description: "If you're not responding fast enough to customer inquiries—whether it's onboarding, support, or product interest—you risk losing trust, satisfaction, and future revenue.",
      icon: 'scale'
    },
  {
      title: 'Personalization at Scale',
      description: "If you're struggling to deliver personalized communication with limited resources, it can weaken engagement, strain customer relationships, and hold back growth.",
      icon: 'trending-up'
    },
];

// ===== WHAT TO EXPECT SECTION =====
export const WHAT_TO_EXPECT_TITLE = 'What should I expect?';
export const WHAT_TO_EXPECT_SUBTITLE = "If you're Business founder or CEO, you can expect:";
export const WHAT_TO_EXPECT_FEATURES: FeatureItem[] = [
  {
      title: 'Scalable Lead Generation & Appointments',
      description: 'Get a fully configured outreach system that delivers 15–20 qualified appointments per month and increases lead quality by 20–30% within the first 60 days. That’s 3–5x more conversations with buyers who are ready to talk—without hiring a BDR team.',
      icon: 'trending-up'
    },
  {
      title: 'More Focus, Better Outcomes',
      description: 'Save 8–10 hours/week on manual tasks and reinvest that time into high-impact work—boosting execution quality by up to 35% through better focus and consistency.',
      icon: 'cog'
    },
  {
      title: 'Smarter Customer Experience',
      description: 'Respond to customer inquiries, onboarding questions, and demo requests in under 60 seconds using automated workflows and pre-configured assistants. Clients report 20% higher CSAT scores and 40% faster onboarding, while reducing support tickets by 30%.',
      icon: 'line-chart'
    },
  {
      title: 'Scalable Growth, Zero Extra Headcount',
      description: 'Grow revenue by 25–40% quarter-over-quarter without increasing your team size. These systems scale with your business—so you can handle 2–3x more leads and pipeline without hiring additional ops or salespeople.',
      icon: 'message-square'
    },
];

// ===== HOW IT WORKS SECTION =====
export const HOW_IT_WORKS_TITLE = 'How does it work?';
export const HOW_IT_WORKS_SUBTITLE = 'Our 3 AI Enablement Pillars.';
export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
      title: 'AI Strategy',
      description: 'Build a clear roadmap that aligns AI investments with growth targets.'
    },
  {
      title: 'AI Workshops',
      description: 'Upskill your team to confidently adopt AI across operations.'
    },
  {
      title: 'AI Implementation',
      description: 'Integrate powerful AI systems that reduce manual work and boost efficiency.'
    }
];

// ===== CASE STUDIES SECTION =====
export const CASE_STUDIES_SECTION_TITLE = "Our Partners' results";
export const CASE_STUDIES_SECTION_SUBTITLE = 'See what our partners have to say about working with us:';
export const CASE_STUDIES: CaseStudy[] = [];

// ===== GUARANTEE SECTION =====
export const GUARANTEE_TITLE = '90-Day Performance Guarantee';
export const GUARANTEE_DESCRIPTION = "If targets aren't met, we continue working at no additional cost until achieved.";
export const GUARANTEE_CTA_TEXT = 'Book a call';

// ===== CALENDLY SECTION =====
export const CALENDLY_TITLE = 'Ready to scale?';
export const CALENDLY_SUBTITLE = 'Book a call with us below to explore what our partnership would look like.';

// ===== FAQ SECTION =====
export const FAQ_SECTION_TITLE = 'FAQ';
export const FAQ_TITLE = 'Frequently Asked Questions';
export const FAQ_SUBTITLE = 'For any other questions, please feel free to book a call with us!';
export const FAQ_ITEMS: FAQItem[] = [
  {
      question: 'What kind of results can we expect from your AI services?',
      answer: 'Our goal is to deliver a significant increase in qualified leads or measurable operational efficiencies within the first 60-90 days. We tailor solutions to your specific business needs.'
    },
  {
      question: 'How does your implementation process work?',
      answer: 'We follow a clear process: Discovery, Strategy, Implementation, and Optimization, ensuring minimal disruption and continuous improvement.'
    },
  {
      question: 'Do we need technical expertise to use your AI solutions?',
      answer: 'Not at all. Our solutions are user-friendly, and we handle the technical setup, integration, and provide necessary training and support.'
    },
  {
      question: 'What types of businesses do you typically work with?',
      answer: 'We specialize in helping 7-Figure Marketing Agencies scale their operations and improve efficiency using AI.'
    },
  {
      question: "What's the typical investment required to work with you?",
      answer: 'Our initial implementation packages generally start based on your specific needs, and we offer ongoing management options.'
    },
  {
      question: 'How long are your typical client engagements?',
      answer: 'Initial projects can take 2-8 weeks, while ongoing services benefit from partnerships of at least 3-6 months.'
    },
  {
      question: 'Do you offer flexible payment options?',
      answer: 'Yes, we offer payment structures that work for your business, including milestone payments or monthly installments.'
    },
  {
      question: 'How quickly can we get started?',
      answer: 'We can schedule a discovery call within a few days, and often kick off the implementation phase within 1-2 weeks.'
    },
  {
      question: 'What if I don’t have extensive experience in AI or this specific service?',
      answer: 'No extensive experience is necessary. We focus on proven AI tools and strategies and help you leverage your existing strengths.'
    },
  {
      question: 'What is your 90-Day Performance Guarantee?',
      answer: "We guarantee a 20% increase in qualified leads within 90 days. If targets aren't met, we continue working at no additional cost until achieved."
    }
];

// ===== ABOUT SECTION =====
export const ABOUT_SECTION_BADGE = 'About';
export const ABOUT_SECTION_TITLE = 'Meet our founder';
export const ABOUT_SECTION_DESCRIPTION = 'Pooja Kalita has 15+ years of experience helping 7-Figure Marketing Agencies implement AI solutions, bringing expertise and passion to every project.';
export const ABOUT_SECTION_FEATURE_1 = 'Specialized in helping 7-Figure Marketing Agencies transform their operations with AI';
export const ABOUT_SECTION_FEATURE_2 = 'Dedicated to delivering exceptional results for every client';
export const ABOUT_SECTION_CTA_TEXT = 'Contact Us';

// ===== BLOG SECTION =====
export const BLOG_SECTION_BADGE = 'Articles';
export const BLOG_SECTION_TITLE = 'Our Blog';
export const BLOG_SECTION_SUBTITLE = "Here's how we increase revenue for your business...";
export const BLOG_ARTICLES: BlogArticle[] = [];

// ===== LEGAL/PRIVACY SECTION =====
export const PRIVACY_POLICY_TITLE = 'Privacy Policy';
export const PRIVACY_POLICY_LAST_UPDATED = 'July 26, 2024';
export const PRIVACY_POLICY_INTRODUCTION = `Welcome to ${COMPANY_NAME} ("we," "our," "us"). We are committed to protecting your privacy and ensuring that your personal data is handled in a safe and responsible manner. This Privacy Policy outlines how we collect, use, disclose, and safeguard your information when you visit our website ${WEBSITE_URL} ("Site") and engage with our services ("Services"). Please read this Privacy Policy carefully. By accessing or using our Site, you agree to the collection and use of information in accordance with this policy.`;

export const TERMS_OF_SERVICE_TITLE = 'Terms of Service';
export const TERMS_OF_SERVICE_LAST_UPDATED = 'July 26, 2024';
export const TERMS_OF_SERVICE_INTRODUCTION = `Welcome to ${COMPANY_NAME} ("we," "our," "us"). These Terms of Service ("Terms") govern your access to and use of our website, accessible via ${WEBSITE_URL} ("Site"), and the services we provide ("Services"). By accessing our Site or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our Site or Services.`;

// ===== COMPANY ADDRESS/LEGAL INFO =====
export const COMPANY_ADDRESS_LINE_1 = '123 Growth Street';
export const COMPANY_ADDRESS_LINE_2 = 'Suite 456, Success City, SC 78910';
export const COMPANY_COUNTRY = 'USA';
export const GOVERNING_LAW_COUNTRY = 'the State of Success, USA';
export const ARBITRATION_LOCATION = 'Success City, SC';
export const JURISDICTION_LOCATION = 'Success City, SC';
