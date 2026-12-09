import React, { useState } from 'react';
import { Compass, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onGoHome: () => void;
  onScrollToCalculator: () => void;
  onScrollToYogaDirectory: () => void;
  onGoToSection: (sectionId: string) => void;
  onOpenAbout: () => void;
  onOpenContact: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onGoHome,
  onScrollToCalculator,
  onScrollToYogaDirectory,
  onGoToSection,
  onOpenAbout,
  onOpenContact
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: string; label: string; onSelect: () => void }> = [
    { id: 'nav-yoga-checker', label: 'Kundli Yog Calculator', onSelect: onScrollToCalculator },
    { id: 'nav-classical-guide', label: 'Classical Yogas Directory', onSelect: onScrollToYogaDirectory },
    { id: 'nav-how-it-works', label: 'How It Works', onSelect: () => onGoToSection('how-it-works') },
    { id: 'nav-faq', label: 'FAQ', onSelect: () => onGoToSection('faq') },
    { id: 'nav-about', label: 'About', onSelect: onOpenAbout },
    { id: 'nav-contact', label: 'Contact', onSelect: onOpenContact }
  ];

  const handleMobileSelect = (onSelect: () => void) => {
    setIsMobileMenuOpen(false);
    onSelect();
  };

  return (
    <header className="w-full">
      {/* Main Nav Header */}
      <nav
        id="main-navigation"
        className="border-b border-[#E2DCB9] bg-white sticky top-0 z-40 transition-colors shadow-xs"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-16 py-2 md:py-0 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-2">
          <BrandLogo
            variant="full"
            size="md"
            onClick={onGoHome}
            className="hover:opacity-90 transition cursor-pointer"
          />

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center space-x-6 text-sm text-[#2C3138] font-semibold">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={item.id}
                type="button"
                onClick={item.onSelect}
                className="hover:text-[#003865] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0 max-sm:w-full max-sm:justify-end">
            <button
              id="header-cta-btn"
              onClick={onScrollToCalculator}
              className="px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#FBAF3C] hover:bg-[#e59f30] text-[#003865] border border-[#e59f30] transition-colors flex items-center space-x-1.5 shadow-xs cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Check My Chart</span>
              <span className="xs:hidden">Calculate</span>
            </button>

            {/* Mobile menu toggle */}
            <button
              id="mobile-menu-toggle"
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="md:hidden p-2 rounded-xl border border-[#E2DCB9] bg-[#FAF8F2] text-[#003865] hover:bg-[#EFE6C8] transition cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {isMobileMenuOpen && (
          <div id="mobile-navigation" className="md:hidden border-t border-[#E2DCB9] bg-white">
            <ul className="px-4 py-3 space-y-1 text-sm font-semibold text-[#2C3138]">
              {navItems.map((item) => (
                <li key={`mobile-${item.id}`}>
                  <button
                    id={`mobile-${item.id}`}
                    type="button"
                    onClick={() => handleMobileSelect(item.onSelect)}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-[#FAF8F2] hover:text-[#003865] transition cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};
