'use client';

import { useTranslation } from 'react-i18next';
import { usePathname, useRouter } from 'next/navigation';
import i18nConfig from '@/i18nConfig';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  const currentLocale = i18n.language;
  const router = useRouter();
  const currentPathname = usePathname();

  const handleChange = (newLocale: string) => {
    // set cookie for next-i18n-router
    const days = 30;
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = date.toUTCString();
    document.cookie = `NEXT_LOCALE=${newLocale};expires=${expires};path=/`;

    // redirect to the new locale path
    if (
      currentLocale === i18nConfig.defaultLocale &&
      !i18nConfig.prefixDefault
    ) {
      router.push('/' + newLocale + currentPathname);
    } else {
      // If switching to default locale and prefixDefault is false, remove the locale from path
      if (newLocale === i18nConfig.defaultLocale && !i18nConfig.prefixDefault) {
        const newPath = currentPathname.replace(`/${currentLocale}`, '');
        router.push(newPath || '/');
      } else {
        router.push(
          currentPathname.replace(`/${currentLocale}`, `/${newLocale}`)
        );
      }
    }

    router.refresh();
  };

  return (
    <div className="flex items-center gap-1">
      <Select value={currentLocale} onValueChange={handleChange}>
        <SelectTrigger className="h-8 md:w-[130px] w-auto border-none shadow-none bg-transparent hover:bg-accent/50 focus:ring-0 gap-2">
          <Globe className="h-4 w-4" />
          <span className="hidden md:inline">
            {currentLocale === 'en' ? 'English' : 'Indonesia'}
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">English (US)</SelectItem>
          <SelectItem value="id">Indonesia</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
