import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiService } from '@/services';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const RegisterPage: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [userType, setUserType] = useState<'VOLUNTEER' | 'ONG'>('VOLUNTEER');
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleRegister = async () => {
    setLoading(true);
    try {
      await apiService.register(name, email, password, userType);
      toast({
        title: t('registerPage.registerSuccess'),
        description: t('loginPage.welcome', { userType }),
        variant: "default",
      });
      navigate('/login');
    } catch (error: any) {
      console.error("Registration error:", error);
      toast({
        title: t('registerPage.registerFailed'),
        description: error.response?.data?.message || t('loginPage.invalidCredentials'),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-[380px] bg-surface border-border shadow-lg rounded-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-primary">{t('registerPage.createAccount')}</CardTitle>
          <CardDescription className="text-textSecondary">{t('registerPage.signUpAccount')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">{t('registerPage.name')}</Label>
            <Input
              id="name"
              type="text"
              placeholder={t('registerPage.name')}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background border-border text-text focus:border-primary"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">{t('registerPage.email')}</Label>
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
            <Label htmlFor="password">{t('registerPage.password')}</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-background border-border text-text focus:border-primary"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="userType">{t('registerPage.userType')}</Label>
            <Select value={userType} onValueChange={(value: 'VOLUNTEER' | 'ONG') => setUserType(value)}>
              <SelectTrigger className="w-full bg-background border-border text-text focus:border-primary">
                <SelectValue placeholder={t('registerPage.userType')} />
              </SelectTrigger>
              <SelectContent className="bg-surface border-border text-text">
                <SelectItem value="VOLUNTEER">{t('registerPage.volunteer')}</SelectItem>
                <SelectItem value="ONG">{t('registerPage.ngo')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <Button onClick={handleRegister} disabled={loading} className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300">
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> {t('loginPage.pleaseWait')}
              </>
            ) : (
              t('registerPage.register')
            )}
          </Button>
          <p className="text-center text-sm text-textSecondary">
            {t('registerPage.alreadyHaveAccount')}{' '}
            <a href="/login" className="text-primary hover:underline font-medium">
              {t('registerPage.loginHere')}
            </a>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default RegisterPage;
