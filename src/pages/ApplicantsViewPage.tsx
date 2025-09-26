import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { apiService } from '@/services';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Loader2, Users, Briefcase } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { useTranslation } from 'react-i18next'; // Import useTranslation

interface Applicant {
  id: string;
  name: string;
  email: string;
}

interface Opportunity {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  organization: {
    id: string;
    name: string;
  };
}

const ApplicantsViewPage: React.FC = () => {
  const { opportunityId } = useParams<{ opportunityId: string }>();
  const { user } = useAuth();
  const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { t } = useTranslation(); // Initialize useTranslation

  const fetchApplicants = useCallback(async () => {
    if (!user || user.userType !== 'ONG' || !opportunityId) {
      setLoading(false);
      toast({
        title: t('opportunitiesPage.unauthorized'),
        description: t('opportunitiesPage.mustBeVolunteer'), // Reusing for unauthorized access
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // Fetch opportunity details
      const oppDetails = await apiService.getOpportunityById(opportunityId);
      console.log('Opportunity details:', oppDetails); // Adicione esta linha
      setOpportunity(oppDetails);

      // Fetch applicants for this opportunity
      const data = await apiService.getApplicantsForOpportunity(opportunityId);
      setApplicants(data);
    } catch (error) {
      console.error("Error fetching applicants:", error);
      toast({
        title: t('opportunitiesPage.error'),
        description: t('opportunitiesPage.failedToLoad'),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [user, opportunityId, t]);

  useEffect(() => {
    fetchApplicants();
  }, [fetchApplicants]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-15rem)] text-textSecondary">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg">{t('opportunitiesPage.loadingOpportunities')}</p>
      </div>
    );
  }

  if (!opportunity) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-15rem)] text-textSecondary">
        <Briefcase className="h-16 w-16 text-muted-foreground" />
        <p className="mt-4 text-xl font-semibold">{t('opportunitiesPage.noOpportunities')}</p>
        <p className="text-md">{t('opportunitiesPage.checkBackLater')}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-text mb-8 text-center">
        {t('applicantsViewPage.applicantsFor')} "{opportunity.title}"
      </h1>

      {applicants.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-25rem)] text-textSecondary">
          <Users className="h-16 w-16 text-muted-foreground" />
          <p className="mt-4 text-xl font-semibold">{t('applicantsViewPage.noApplicants')}</p>
          <p className="text-md">{t('applicantsViewPage.noApplicantsYetMessage')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {applicants.map((applicant) => (
            <Card key={applicant.id} className="bg-surface border-border shadow-lg rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${applicant.name}`} alt={applicant.name} />
                  <AvatarFallback>{applicant.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-xl font-bold text-primary">{applicant.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-textSecondary text-sm">{applicant.email}</p>
                {/* Add more applicant details here if available */}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApplicantsViewPage;
