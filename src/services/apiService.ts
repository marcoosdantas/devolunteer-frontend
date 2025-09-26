import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  login: async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      console.error('Error during login:', error);
      throw error;
    }
  },

  register: async (name: string, email: string, password: string, userType: 'ONG' | 'VOLUNTEER') => {
    try {
      const response = await api.post('/auth/register', { name, email, password, userType });
      return response.data;
    } catch (error) {
      console.error('Error during registration:', error);
      throw error;
    }
  },

  getOpportunities: async () => {
    try {
      const response = await api.get('/opportunities');
      return response.data;
    } catch (error) {
      console.error('Error fetching opportunities:', error);
      throw error;
    }
  },

  getOpportunitiesByOrganization: async (organizationId: string) => {
    try {
      const response = await api.get(`/opportunities/my?organizationId=${organizationId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching NGO opportunities:', error);
      throw error;
    }
  },

  createOpportunity: async (opportunityData: { title: string; description: string; technologies: string[]; organizationId: string }) => {
    try {
      const response = await api.post('/opportunities', opportunityData);
      return response.data;
    } catch (error) {
      console.error('Error creating opportunity:', error);
      throw error;
    }
  },

  applyForOpportunity: async (opportunityId: string, volunteerId: string) => {
    try {
      const response = await api.post(`/opportunities/${opportunityId}/apply`, null, {
        params: {
          volunteerId: volunteerId,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error applying for opportunity:', error);
      throw error;
    }
  },

getOpportunityById: async (opportunityId: string) => {
  try {
    const response = await api.get('/opportunities');
    const opportunities = response.data;
    return opportunities.find((opp: any) => String(opp.id) === String(opportunityId));
  } catch (error) {
    console.error('Error fetching opportunity by ID:', error);
    throw error;
  }
},

  getApplicantsForOpportunity: async (opportunityId: string) => {
    try {
      const response = await api.get(`/opportunities/${opportunityId}/applicants`);
      return response.data;
    } catch (error) {
      console.error('Error fetching applicants:', error);
      throw error;
    }
  },
};

export default apiService;
