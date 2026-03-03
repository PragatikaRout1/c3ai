/**
 * Auto-generated entity types
 * Contains all CMS collection interfaces in a single file 
 */

/**
 * Collection ID: aiapplications
 * Interface for AIApplications
 */
export interface AIApplications {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  applicationName?: string;
  /** @wixFieldType text */
  overview?: string;
  /** @wixFieldType text */
  industry?: string;
  /** @wixFieldType text */
  solutionType?: string;
  /** @wixFieldType text */
  useCases?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  applicationImage?: string;
}


/**
 * Collection ID: casestudies
 * Interface for CaseStudies
 */
export interface CaseStudies {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType text */
  clientName?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  clientLogo?: string;
  /** @wixFieldType text */
  industry?: string;
  /** @wixFieldType text */
  summary?: string;
  /** @wixFieldType text */
  resultsAchieved?: string;
  /** @wixFieldType text */
  implementationTimeline?: string;
  /** @wixFieldType url */
  caseStudyUrl?: string;
}


/**
 * Collection ID: services
 * Interface for Services
 */
export interface Services {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  /** @wixFieldType text */
  title?: string;
  /** @wixFieldType text */
  summary?: string;
  /** @wixFieldType text */
  methodology?: string;
  /** @wixFieldType text */
  valueProposition?: string;
  /** @wixFieldType text */
  details?: string;
  /** @wixFieldType image - Contains image URL, render with <Image> component, NOT as text */
  serviceImage?: string;
}
