import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import Navbar from '@/components/Navbar';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import OpportunitiesPage from '@/pages/OpportunitiesPage';
import NGODashboard from '@/pages/NGODashboard';
import CreateOpportunityPage from '@/pages/CreateOpportunityPage';
import ApplicantsViewPage from '@/pages/ApplicantsViewPage';
import { Toaster } from '@/components/ui/toaster';
import { useTranslation } from 'react-i18next'; 

function App() {
  const { t } = useTranslation(); 

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background text-foreground flex flex-col">
          <Navbar />
          <main className="flex-grow container mx-auto px-4 py-8">
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/" element={<LoginPage />} />

              {/* Volunteer Protected Routes */}
              <Route element={<ProtectedRoute allowedUserTypes={['VOLUNTEER']} />}>
                <Route path="/opportunities" element={<OpportunitiesPage />} />
              </Route>

              {/* NGO Protected Routes */}
              <Route element={<ProtectedRoute allowedUserTypes={['ONG']} />}>
                <Route path="/dashboard" element={<NGODashboard />} />
                <Route path="/create-opportunity" element={<CreateOpportunityPage />} />
                <Route path="/opportunities/:opportunityId/applicants" element={<ApplicantsViewPage />} />
              </Route>

              {/* Fallback for unmatched routes */}
              <Route path="*" element={<h1 className="text-center text-3xl font-bold text-destructive">{t('app.pageNotFound')}</h1>} />
            </Routes>
          </main>
          <Toaster />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
