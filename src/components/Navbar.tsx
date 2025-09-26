import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Home, Briefcase, PlusCircle, LogOut, User } from 'lucide-react'; 
import { useTranslation } from 'react-i18next'; 
import LanguageSwitcher from './LanguageSwitcher'; 

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation(); 

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-surface p-4 shadow-lg rounded-xl mb-8 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <Link to="/" className="text-primary text-2xl font-bold flex items-center gap-2">
          <Home className="h-6 w-6" />
          {t('navbar.home')}
        </Link>
        {user && user.userType === 'VOLUNTEER' && (
          <Link to="/opportunities" className="text-textSecondary hover:text-primary transition-colors flex items-center gap-1">
            <Briefcase className="h-4 w-4" /> {t('navbar.opportunities')}
          </Link>
        )}
        {user && user.userType === 'ONG' && (
          <>
            <Link to="/dashboard" className="text-textSecondary hover:text-primary transition-colors flex items-center gap-1">
              <Briefcase className="h-4 w-4" /> {t('navbar.myDashboard')}
            </Link>
            <Link to="/create-opportunity" className="text-textSecondary hover:text-primary transition-colors flex items-center gap-1">
              <PlusCircle className="h-4 w-4" /> {t('navbar.createOpportunity')}
            </Link>
          </>
        )}
      </div>
      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <span className="text-textSecondary flex items-center gap-1">
              <User className="h-4 w-4" /> {t(`navbar.${user.userType.toLowerCase()}`)}: {user.id}
            </span>
            <Button onClick={handleLogout} variant="outline" className="text-textSecondary hover:text-error hover:border-error transition-colors flex items-center gap-1">
              <LogOut className="h-4 w-4" /> {t('navbar.logout')}
            </Button>
          </>
        ) : (
          <Link to="/login">
            <Button variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
              {t('navbar.login')}
            </Button>
          </Link>
        )}
        <LanguageSwitcher /> {/* Add Language Switcher */}
      </div>
    </nav>
  );
};

export default Navbar;
