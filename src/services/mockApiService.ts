



const mockUsers = [
  { id: 'ong-123', name: 'Green Earth NGO', email: 'ong@example.com', password: 'password123', userType: 'ONG' },
  { id: 'vol-456', name: 'Alice Volunteer', email: 'volunteer@example.com', password: 'password123', userType: 'VOLUNTEER' },
  { id: 'ong-789', name: 'Tech for Good', email: 'tech@example.com', password: 'password123', userType: 'ONG' },
  { id: 'vol-012', name: 'Bob Helper', email: 'bob@example.com', password: 'password123', userType: 'VOLUNTEER' },
];

const mockOpportunities = [
  {
    id: 'opp-001',
    title: 'Clean-up Drive at Central Park',
    description: 'Join us to clean up Central Park. We need help with litter collection and sorting. This is a great chance to make a real difference in our community and meet like-minded individuals.',
    technologies: ['Environmental', 'Community', 'Outdoor'],
    organizationId: 'ong-123',
    ngoName: 'Green Earth NGO', 
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(), 
  },
  {
    id: 'opp-002',
    title: 'Website Development for NGO',
    description: 'We need a volunteer web developer to help us build a new website for our non-profit. Experience with React and Node.js is a plus. This project will significantly boost our online presence.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Web Development'],
    organizationId: 'ong-789',
    ngoName: 'Tech for Good', 
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(), 
  },
  {
    id: 'opp-003',
    title: 'Social Media Manager',
    description: 'Looking for a volunteer to manage our social media presence and create engaging content. Help us spread awareness about our cause and reach a wider audience.',
    technologies: ['Marketing', 'Content Creation', 'Social Media', 'Graphic Design'],
    organizationId: 'ong-123',
    ngoName: 'Green Earth NGO', 
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(), 
  },
  {
    id: 'opp-004',
    title: 'Data Entry Assistant',
    description: 'Help us organize our donor database. Basic computer skills required. Your contribution will ensure our records are accurate and up-to-date, supporting our fundraising efforts.',
    technologies: ['Data Entry', 'Excel', 'Organization'],
    organizationId: 'ong-789',
    ngoName: 'Tech for Good', 
    createdAt: new Date(Date.now() - 86400000 * 10).toISOString(), 
  },
  {
    id: 'opp-005',
    title: 'Event Photographer',
    description: 'Capture the moments at our upcoming charity gala. We need a skilled photographer to document the event.',
    technologies: ['Photography', 'Event Management'],
    organizationId: 'ong-123',
    ngoName: 'Green Earth NGO', 
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(), 
  },
];



const mockApplications: { opportunityId: string; volunteerId: string; volunteerName: string; volunteerEmail: string }[] = [
  { opportunityId: 'opp-002', volunteerId: 'vol-456', volunteerName: 'Alice Volunteer', volunteerEmail: 'volunteer@example.com' },
  { opportunityId: 'opp-002', volunteerId: 'vol-012', volunteerName: 'Bob Helper', volunteerEmail: 'bob@example.com' },
  { opportunityId: 'opp-001', volunteerId: 'vol-456', volunteerName: 'Alice Volunteer', volunteerEmail: 'volunteer@example.com' },
];


export const mockApiService = {
  
  login: async (email: string, password: string) => {
    console.log("Mock API: Attempting login for", email); 
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = mockUsers.find(u => u.email === email && u.password === password);
        if (user) {
          console.log("Mock API: Login successful for", email); 
          resolve({ id: user.id, userType: user.userType, name: user.name });
        } else {
          console.log("Mock API: Login failed for", email); 
          reject({ response: { status: 401, data: { message: 'Invalid email or password.' } } });
        }
      }, 700); 
    });
  },

  register: async (name: string, email: string, password: string, userType: 'ONG' | 'VOLUNTEER') => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (mockUsers.some(u => u.email === email)) {
          reject({ response: { status: 409, data: { message: 'Email already registered.' } } });
        } else {
          const newUser = { id: `mock-${Date.now()}`, name, email, password, userType };
          mockUsers.push(newUser); 
          resolve({ id: newUser.id, userType: newUser.userType, name: newUser.name });
        }
      }, 700);
    });
  },

  
  getOpportunities: async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(mockOpportunities);
      }, 700);
    });
  },

  getOpportunitiesByOrganization: async (organizationId: string) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const orgOpportunities = mockOpportunities.filter(opp => opp.organizationId === organizationId);
        resolve(orgOpportunities);
      }, 700);
    });
  },

  createOpportunity: async (opportunityData: { title: string; description: string; technologies: string[]; organizationId: string }) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const newOpportunity = {
          id: `opp-${Date.now()}`,
          ...opportunityData,
          ngoName: mockUsers.find(u => u.id === opportunityData.organizationId)?.name || 'Unknown NGO', 
          createdAt: new Date().toISOString(),
        };
        mockOpportunities.push(newOpportunity); 
        resolve(newOpportunity);
      }, 700);
    });
  },

  applyForOpportunity: async (opportunityId: string, volunteerId: string) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const existingApplication = mockApplications.find(app => app.opportunityId === opportunityId && app.volunteerId === volunteerId);
        if (existingApplication) {
          reject({ response: { status: 409, data: { message: 'You have already applied for this opportunity.' } } });
        } else {
          const volunteer = mockUsers.find(u => u.id === volunteerId && u.userType === 'VOLUNTEER');
          if (volunteer) {
            const newApplication = { opportunityId, volunteerId, volunteerName: volunteer.name, volunteerEmail: volunteer.email };
            mockApplications.push(newApplication); 
            resolve({ message: 'Application successful', application: newApplication });
          } else {
            reject({ response: { status: 404, data: { message: 'Volunteer not found.' } } });
          }
        }
      }, 700);
    });
  },

  getApplicantsForOpportunity: async (opportunityId: string) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const applicants = mockApplications.filter(app => app.opportunityId === opportunityId);
        resolve(applicants);
      }, 700);
    });
  },

    getOpportunityById: async (opportunityId: string) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const opportunity = mockOpportunities.find(opp => opp.id === opportunityId);
        if (opportunity) {
          
          resolve({
            ...opportunity,
            organization: {
              id: opportunity.organizationId,
              name: opportunity.ngoName,
            },
          });
        } else {
          reject({ response: { status: 404, data: { message: 'Opportunity not found.' } } });
        }
      }, 500);
    });
  },

  
  getVolunteerApplications: async (volunteerId: string) => {
    return new Promise(resolve => {
      setTimeout(() => {
        const appliedIds = mockApplications
          .filter(app => app.volunteerId === volunteerId)
          .map(app => app.opportunityId);
        resolve(appliedIds);
      }, 500); 
    });
  },
};

export default mockApiService;
