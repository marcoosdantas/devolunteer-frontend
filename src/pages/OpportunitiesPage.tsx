import React, { useEffect, useState } from 'react';
import { apiService } from '@/services'; 
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { Loader2, CheckCircle, XCircle, Briefcase } from 'lucide-react';
import { useTranslation } from 'react-i18next'; 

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

const OpportunitiesPage: React.FC = () => {
  const { user } = useAuth();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [applying, setApplying] = useState<string | null>(null);
  const [appliedOpportunityIds, setAppliedOpportunityIds] = useState<string[]>([]);
  const [loadingApplied, setLoadingApplied] = useState<boolean>(false);
  const { t } = useTranslation(); 

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      setLoadingApplied(true);
      try {
        const opportunitiesData = await apiService.getOpportunities();
        setOpportunities(opportunitiesData);

        if (user && user.userType === 'VOLUNTEER') {
          if (apiService.getVolunteerApplications) {
            const appliedData = await apiService.getVolunteerApplications(user.id);
            setAppliedOpportunityIds(appliedData);
          } else {
            const appliedIds: string[] = [];
            for (const opportunity of opportunitiesData) {
              try {
                const applicants = await apiService.getApplicantsForOpportunity(opportunity.id);
                if (applicants.some((applicant: any) => applicant.email === user.email)) {
                  appliedIds.push(opportunity.id);
                }
              } catch (error) {
                console.error(`Error fetching applicants for opportunity ${opportunity.id}:`, error);
              }
            }
            setAppliedOpportunityIds(appliedIds);
          }
        }
      } catch (error) {
        toast({
          title: t('opportunitiesPage.error'),
          description: t('opportunitiesPage.failedToLoad'),
          variant: "destructive",
        });
      } finally {
        setLoading(false);
        setLoadingApplied(false);
      }
    };

    fetchAllData();
  }, [user, t]); 

  const handleApply = async (opportunityId: string) => {
    if (!user || user.userType !== 'VOLUNTEER') {
      toast({
        title: t('opportunitiesPage.unauthorized'),
        description: t('opportunitiesPage.mustBeVolunteer'),
        variant: "destructive",
      });
      return;
    }

    if (appliedOpportunityIds.includes(opportunityId)) {
      toast({
        title: t('opportunitiesPage.alreadyApplied'),
        description: t('opportunitiesPage.alreadyApplied'),
        variant: "default",
      });
      return;
    }

    setApplying(opportunityId);
    try {
      await apiService.applyForOpportunity(opportunityId, user.id);
      toast({
        title: t('opportunitiesPage.applicationSent'),
        description: t('opportunitiesPage.applicationSuccess'),
        variant: "default",
        action: <CheckCircle className="text-success" />,
      });
      setAppliedOpportunityIds(prev => [...prev, opportunityId]);
    } catch (error: any) {
      console.error("Error applying for opportunity:", error);
      toast({
        title: t('opportunitiesPage.applicationFailed'),
        description: t('opportunitiesPage.applicationError') + " " + (error.response?.data?.message || error.message),
        variant: "destructive",
        action: <XCircle className="text-error" />,
      });
    } finally {
      setApplying(null);
    }
  };

  if (loading || loadingApplied) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-15rem)] text-textSecondary">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg">{t('opportunitiesPage.loadingOpportunities')}</p>
      </div>
    );
  }

  if (opportunities.length === 0) {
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
      <h1 className="text-4xl font-extrabold text-text mb-8 text-center">{t('opportunitiesPage.exploreOpportunities')}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {opportunities.map((opportunity) => {
          const hasApplied = appliedOpportunityIds.includes(opportunity.id);
          const isVolunteer = user?.userType === 'VOLUNTEER';
          const isDisabled = applying === opportunity.id || !isVolunteer || hasApplied;

          return (
            <Card key={opportunity.id} className="bg-surface border-border shadow-lg rounded-xl overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-primary">{opportunity.title}</CardTitle>
                <CardDescription className="text-textSecondary">
                  <span className="font-semibold text-text">{t('opportunitiesPage.ngo')}:</span> {opportunity.organization?.name || `NGO ${opportunity.organization?.id}`}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-textSecondary text-sm leading-relaxed">
                  {opportunity.description || t('opportunitiesPage.noDescription')}
                </p>
                <div className="flex flex-wrap gap-2">
                  {opportunity.technologies && opportunity.technologies.length > 0 ? (
                    opportunity.technologies.map((tech, index) => (
                      <Badge key={index} variant="secondary" className="bg-secondary/20 text-secondary-foreground border-secondary/50 px-3 py-1 rounded-full text-xs font-medium">
                        {tech}
                      </Badge>
                    ))
                  ) : (
                    <Badge variant="outline" className="text-textSecondary border-border">{t('opportunitiesPage.noSpecificTechnologies')}</Badge>
                  )}
                </div>
              </CardContent>
              <CardFooter className="pt-4">
                {isVolunteer ? (
                  <Button
                    onClick={() => handleApply(opportunity.id)}
                    disabled={isDisabled}
                    className={`w-full transition-all duration-300 ease-in-out flex items-center justify-center gap-2
                      ${hasApplied ? 'bg-success text-success-foreground hover:bg-success/90 cursor-not-allowed' : 'bg-primary text-primary-foreground hover:bg-primary/90'}
                      ${applying === opportunity.id ? 'opacity-70 cursor-not-allowed' : ''}
                    `}
                  >
                    {applying === opportunity.id ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> {t('opportunitiesPage.applying')}
                      </>
                    ) : hasApplied ? (
                      <>
                        <CheckCircle className="h-4 w-4" /> {t('opportunitiesPage.applied')}
                      </>
                    ) : (
                      t('opportunitiesPage.applyNow')
                    )}
                  </Button>
                ) : (
                  <Button disabled className="w-full bg-gray-700 text-gray-400 cursor-not-allowed">
                    {t('opportunitiesPage.loginAsVolunteer')}
                  </Button>
                )}
              </CardFooter>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default OpportunitiesPage;
