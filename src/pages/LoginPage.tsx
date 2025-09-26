import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { apiService } from '@/services';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LoginPage: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const { login } = useAuth();
  const { t } = useTranslation();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const response = await apiService.login(email, password);
      const { id, email: userEmail, userType } = response; 
      
      login(id, userEmail, userType);

      toast({
        title: t('loginPage.loginSuccess'),
        description: t('loginPage.welcome', { userType }),
        variant: "default",
      });

      if (userType === 'ONG') {
        navigate('/dashboard');
      } else if (userType === 'VOLUNTEER') {
        navigate('/opportunities');
      }
    } catch (error: any) {
      console.error("Login error:", error);
      toast({
        title: t('loginPage.loginFailed'),
        description: error.response?.data?.message || t('loginPage.invalidCredentials'),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleTestApiConnection = async () => {
    try {
      const opportunities = await apiService.getOpportunities();
      console.log("API Connection Test - Opportunities:", opportunities);
      toast({
        title: t('loginPage.testApiConnection'),
        description: t('opportunitiesPage.applicationSuccess'),
        variant: "default",
      });
    } catch (error) {
      console.error("API Connection Test Failed:", error);
      toast({
        title: t('loginPage.testApiConnection'),
        description: t('opportunitiesPage.applicationError') + " " + t('opportunitiesPage.failedToLoad'),
        variant: "destructive",
      });
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-[380px] bg-surface border-border shadow-lg rounded-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-primary">{t('loginPage.welcomeBack')}</CardTitle>
          <CardDescription className="text-textSecondary">{t('loginPage.signInAccount')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">{t('loginPage.email')}</Label>
            <Input
              id="email"
              type="email"
              placeholder="your@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-background border-border text-text focus:border-primary"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{t('loginPage.password')}</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background border-border text-text focus:border-primary"
            />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button onClick={handleLogin} disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t('loginPage.pleaseWait')}
              </>
            ) : (
              t('loginPage.login')
            )}
          </Button>
          <Button onClick={handleTestApiConnection} variant="outline" className="w-full border-border text-text hover:bg-surface/50 transition-colors duration-300">
            {t('loginPage.testApiConnection')}
          </Button>
          <p className="text-center text-sm text-textSecondary">
            {t('loginPage.noAccount')}{' '}
            <a href="/register" className="text-primary hover:underline font-medium">
              {t('loginPage.registerHere')}
            </a>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginPage;
