import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '@/services';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const CreateOpportunityPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [technologies, setTechnologies] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || user.userType !== 'ONG') {
      toast({
        title: t('opportunitiesPage.unauthorized'),
        description: t('opportunitiesPage.mustBeVolunteer'),
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const technologiesArray = technologies.split(',').map(tech => tech.trim()).filter(tech => tech.length > 0);
      await apiService.createOpportunity({
        title,
        description,
        technologies: technologiesArray,
        organizationId: user.id,
      });
      toast({
        title: t('createOpportunityPage.opportunityCreated'),
        description: t('createOpportunityPage.opportunitySuccess'),
        variant: "default",
      });
      navigate('/dashboard');
    } catch (error: any) {
      console.error("Error creating opportunity:", error);
      toast({
        title: t('createOpportunityPage.failedToCreate'),
        description: error.response?.data?.message || t('opportunitiesPage.applicationError'),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-[500px] bg-surface border-border shadow-lg rounded-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-primary">{t('createOpportunityPage.createOpportunity')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title">{t('createOpportunityPage.opportunityTitle')}</Label>
            <Input
              id="title"
              type="text"
              placeholder={t('createOpportunityPage.opportunityTitle')}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-background border-border text-text focus:border-primary"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">{t('createOpportunityPage.description')}</Label>
            <Textarea
              id="description"
              placeholder={t('createOpportunityPage.description')}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-background border-border text-text focus:border-primary min-h-[120px]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="technologies">{t('createOpportunityPage.technologies')}</Label>
            <Input
              id="technologies"
              type="text"
              placeholder={t('createOpportunityPage.commaSeparated')}
              value={technologies}
              onChange={(e) => setTechnologies(e.target.value)}
              className="bg-background border-border text-text focus:border-primary"
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button onClick={handleSubmit} disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t('createOpportunityPage.creating')}
              </>
            ) : (
              t('createOpportunityPage.create')
            )}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default CreateOpportunityPage;
