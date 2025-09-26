import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { apiService } from '@/services';
import { useAuth } from '@/context/AuthContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, PlusCircle, Users, Briefcase } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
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
  applicantCount: number; 
}

const NGODashboard: React.FC = () => {
  const { user } = useAuth();
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const { t } = useTranslation(); 

  const fetchOpportunities = useCallback(async () => {
    if (!user || user.userType !== 'ONG') {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const data = await apiService.getOpportunitiesByOrganization(user.id);
      setOpportunities(data);
    } catch (error) {
      console.error("Error fetching NGO opportunities:", error);
      toast({
        title: t('opportunitiesPage.error'),
        description: t('opportunitiesPage.failedToLoad'),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }, [user, t]);

  useEffect(() => {
    fetchOpportunities();
  }, [fetchOpportunities]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-15rem)] text-textSecondary">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg">{t('opportunitiesPage.loadingOpportunities')}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-text mb-8 text-center">{t('dashboardPage.myOpportunities')}</h1>
      <div className="flex justify-center mb-8">
        <Link to="/create-opportunity">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors flex items-center gap-2">
            <PlusCircle className="h-5 w-5" /> {t('dashboardPage.createOpportunity')}
          </Button>
        </Link>
      </div>

      {opportunities.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-25rem)] text-textSecondary">
          <Briefcase className="h-16 w-16 text-muted-foreground" />
          <p className="mt-4 text-xl font-semibold">{t('dashboardPage.noOpportunitiesCreated')}</p>
          <p className="text-md">{t('dashboardPage.createFirstOpportunity')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((opportunity) => (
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
              <CardFooter className="pt-4 flex justify-between items-center">
                <div className="flex items-center text-textSecondary">
                  <Users className="h-4 w-4 mr-1" />
                  <span>{opportunity.applicantCount || 0} {t('dashboardPage.viewApplicants')}</span>
                </div>
                <Link to={`/opportunities/${opportunity.id}/applicants`}>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 transition-colors">
                    {t('dashboardPage.viewApplicants')}
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default NGODashboard;
