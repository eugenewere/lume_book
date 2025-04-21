import { useState } from "react";
import { useTranslation } from "react-i18next";
import { languages } from "../../i18n/i18n";
import { cn } from "../../utils/cn";

/**
 * LanguageSwitcher component for changing the application language
 */
export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const currentLanguage = i18n.language;

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("i18nextLng", lng);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        type="button"
        className="flex items-center rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-700 dark:bg-gray-800"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="mr-1">
          {languages[currentLanguage as keyof typeof languages]?.flag}
        </span>
        <span className="hidden sm:inline">
          {languages[currentLanguage as keyof typeof languages]?.nativeName}
        </span>
        <svg
          className={cn(
            "ml-2 h-4 w-4 transition-transform",
            isOpen && "rotate-180"
          )}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none dark:bg-gray-800 dark:ring-gray-700">
          <ul
            className="py-1"
            role="listbox"
            aria-labelledby="language-button"
            aria-activedescendant={currentLanguage}
          >
            {Object.keys(languages).map((lng) => (
              <li
                key={lng}
                role="option"
                aria-selected={lng === currentLanguage}
                className={cn(
                  "cursor-pointer px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700",
                  lng === currentLanguage &&
                    "bg-primary-50 text-primary-600 dark:bg-primary-900/20 dark:text-primary-400"
                )}
                onClick={() => changeLanguage(lng)}
              >
                <div className="flex items-center">
                  <span className="mr-2">
                    {languages[lng as keyof typeof languages].flag}
                  </span>
                  <span>
                    {languages[lng as keyof typeof languages].nativeName}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
