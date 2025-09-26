

import { apiService as realApiService } from './apiService';
import { mockApiService } from './mockApiService';


interface ApiService {
  login: (email: string, password: string) => Promise<any>;
  register: (name: string, email: string, password: string, userType: 'ONG' | 'VOLUNTEER') => Promise<any>;
  getOpportunities: () => Promise<any[]>;
  getOpportunitiesByOrganization: (organizationId: string) => Promise<any[]>;
  getOpportunityById: (opportunityId: string) => Promise<any>;
  createOpportunity: (opportunityData: { title: string; description: string; technologies: string[]; organizationId: string }) => Promise<any>;
  applyForOpportunity: (opportunityId: string, volunteerId: string) => Promise<any>;
  getApplicantsForOpportunity: (opportunityId: string) => Promise<any[]>;
  
  
  getVolunteerApplications?: (volunteerId: string) => Promise<string[]>;
}




const USE_MOCK_API = false; 


export const apiService: ApiService = USE_MOCK_API ? mockApiService : realApiService;
