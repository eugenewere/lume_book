import { useState } from "react";
import { Link } from "react-router-dom";
import { MetaTags } from "../components/seo/MetaTags";
import { TypographyShowcase } from "../components/sandbox/TypographyShowcase";
import { H1, H2, Paragraph, Button } from "../components/ui";
import {
  Code,
  Palette,
  Type,
  Layout,
  Zap,
  Settings,
  ArrowLeft,
  Home,
} from "lucide-react";
import { ROUTES } from "../constants/app.constants";

type SandboxSection =
  | "typography"
  | "components"
  | "colors"
  | "layout"
  | "animations"
  | "settings";

interface SandboxNav {
  id: SandboxSection;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  available: boolean;
  description: string;
}

const sandboxNavigation: SandboxNav[] = [
  {
    id: "typography",
    label: "Typography",
    icon: Type,
    available: true,
    description: "Heading and text components with various sizes and styles",
  },
  {
    id: "components",
    label: "Components",
    icon: Layout,
    available: false,
    description: "UI components showcase (buttons, forms, cards, etc.)",
  },
  {
    id: "colors",
    label: "Colors",
    icon: Palette,
    available: false,
    description: "Color palette and theme variables",
  },
  {
    id: "layout",
    label: "Layout",
    icon: Code,
    available: false,
    description: "Grid systems, spacing, and layout utilities",
  },
  {
    id: "animations",
    label: "Animations",
    icon: Zap,
    available: false,
    description: "Transition effects and micro-interactions",
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    available: false,
    description: "Design system configuration and preferences",
  },
];

export const SandboxPage = () => {
  const [activeSection, setActiveSection] =
    useState<SandboxSection>("typography");

  const renderContent = () => {
    switch (activeSection) {
      case "typography":
        return <TypographyShowcase />;
      case "components":
        return (
          <div className="py-16 text-center">
            <H2 size="2xl" variant="muted" className="mb-4">
              Components Showcase
            </H2>
            <Paragraph variant="muted">Coming soon...</Paragraph>
          </div>
        );
      case "colors":
        return (
          <div className="py-16 text-center">
            <H2 size="2xl" variant="muted" className="mb-4">
              Color Palette
            </H2>
            <Paragraph variant="muted">Coming soon...</Paragraph>
          </div>
        );
      case "layout":
        return (
          <div className="py-16 text-center">
            <H2 size="2xl" variant="muted" className="mb-4">
              Layout System
            </H2>
            <Paragraph variant="muted">Coming soon...</Paragraph>
          </div>
        );
      case "animations":
        return (
          <div className="py-16 text-center">
            <H2 size="2xl" variant="muted" className="mb-4">
              Animations
            </H2>
            <Paragraph variant="muted">Coming soon...</Paragraph>
          </div>
        );
      case "settings":
        return (
          <div className="py-16 text-center">
            <H2 size="2xl" variant="muted" className="mb-4">
              Settings
            </H2>
            <Paragraph variant="muted">Coming soon...</Paragraph>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <MetaTags
        title="Design System Sandbox - AI Children's Book Creator"
        description="Development sandbox for exploring and testing design system components"
      />

      <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-zinc-900">
        {/* Header */}
        <header className="border-b border-gray-800 bg-black/50 backdrop-blur-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Back to Home Link */}
                <Link
                  to={ROUTES.HOME}
                  className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-400 
                           hover:text-white transition-all duration-300 rounded-lg 
                           hover:bg-gray-800/50 backdrop-blur-sm group"
                  title="Back to Homepage"
                >
                  <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  <Home className="w-4 h-4" />
                  <span className="hidden sm:inline">Back to Home</span>
                </Link>

                <div className="h-6 w-px bg-gray-700"></div>

                <div>
                  <H1 size="2xl" variant="gradient" weight="bold">
                    Design System Sandbox
                  </H1>
                  <Paragraph size="sm" variant="muted" className="mt-1">
                    Development environment for design system components
                  </Paragraph>
                </div>
              </div>

              <div className="px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full">
                <Paragraph size="xs" variant="error">
                  Development Only
                </Paragraph>
              </div>
            </div>
          </div>
        </header>

        {/* Navigation */}
        <nav className="border-b border-gray-800 bg-slate-900/50 backdrop-blur-sm">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-1 overflow-x-auto py-4">
              {sandboxNavigation.map((nav) => {
                const Icon = nav.icon;
                const isActive = activeSection === nav.id;

                return (
                  <Button
                    key={nav.id}
                    onClick={() => nav.available && setActiveSection(nav.id)}
                    variant={isActive ? "solid" : "ghost"}
                    size="sm"
                    disabled={!nav.available}
                    className={`
                      flex items-center gap-2 whitespace-nowrap transition-all duration-300
                      ${
                        isActive
                          ? "bg-gradient-to-r from-primary-600 to-blue-600 text-white shadow-lg shadow-primary-500/25"
                          : nav.available
                          ? "text-gray-300 hover:text-white hover:bg-gray-800/50"
                          : "text-gray-500 cursor-not-allowed opacity-50"
                      }
                    `}
                    title={nav.description}
                  >
                    <Icon className="w-4 h-4" />
                    {nav.label}
                    {!nav.available && (
                      <span className="text-xs bg-gray-700 px-1.5 py-0.5 rounded">
                        Soon
                      </span>
                    )}
                  </Button>
                );
              })}
            </div>
          </div>
        </nav>

        {/* Content */}
        <main className="relative">
          {/* Section Info */}
          <div className="border-b border-gray-800 bg-gradient-to-r from-slate-900/30 to-zinc-900/30">
            <div className="container mx-auto px-4 py-6">
              <div className="flex items-center gap-3">
                {(() => {
                  const currentNav = sandboxNavigation.find(
                    (nav) => nav.id === activeSection
                  );
                  if (!currentNav) return null;
                  const Icon = currentNav.icon;
                  return (
                    <>
                      <div className="p-2 bg-primary-500/20 rounded-lg border border-primary-500/30">
                        <Icon className="w-5 h-5 text-primary-400" />
                      </div>
                      <div>
                        <H2 size="lg" variant="default" weight="semibold">
                          {currentNav.label}
                        </H2>
                        <Paragraph size="sm" variant="muted">
                          {currentNav.description}
                        </Paragraph>
                      </div>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>

          {/* Dynamic Content */}
          <div className="transition-all duration-500 ease-out">
            {renderContent()}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-800 bg-black/50 py-8">
          <div className="container mx-auto px-4 text-center">
            <Paragraph size="sm" variant="muted">
              This sandbox is available only in development mode for testing and
              showcasing design system components.
            </Paragraph>
          </div>
        </footer>
      </div>
    </>
  );
};
