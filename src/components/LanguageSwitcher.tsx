import React from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'pt' ? 'en' : 'pt';
    i18n.changeLanguage(newLang);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="text-textSecondary hover:bg-surface/50 hover:text-primary transition-colors flex items-center gap-1"
    >
      <Globe className="h-4 w-4" />
      {i18n.language.toUpperCase()}
    </Button>
  );
};

export default LanguageSwitcher;
