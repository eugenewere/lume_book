import { H1, H2, H3, H4, H5, H6, Paragraph } from "../ui";

export const TypographyShowcase = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-black via-slate-950 to-zinc-900">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <H2
            size="3xl"
            variant="gradient"
            weight="bold"
            align="center"
            className="mb-6"
          >
            Typography System Showcase
          </H2>
          <Paragraph
            size="lg"
            variant="muted"
            align="center"
            className="max-w-2xl mx-auto"
          >
            Explore our enhanced typography components with gradient effects,
            responsive sizing, and consistent styling across the design system.
          </Paragraph>
        </div>

        <div className="grid gap-8 md:gap-12">
          {/* Headings Showcase */}
          <div className="space-y-6">
            <H3
              size="xl"
              variant="accent"
              weight="semibold"
              className="border-b border-gray-800 pb-2"
            >
              Heading Examples
            </H3>
            <div className="space-y-4">
              <H1 size="4xl" variant="gradient" weight="extrabold">
                H1 - Main Hero Heading
              </H1>
              <H2 size="3xl" variant="default" weight="bold">
                H2 - Section Heading
              </H2>
              <H3 size="2xl" variant="accent" weight="semibold">
                H3 - Subsection Title
              </H3>
              <H4 size="xl" variant="default" weight="medium">
                H4 - Content Heading
              </H4>
              <H5 size="lg" variant="muted" weight="medium">
                H5 - Minor Heading
              </H5>
              <H6 size="md" variant="muted" weight="normal">
                H6 - Small Heading
              </H6>
            </div>
          </div>

          {/* Paragraphs Showcase */}
          <div className="space-y-6">
            <H3
              size="xl"
              variant="accent"
              weight="semibold"
              className="border-b border-gray-800 pb-2"
            >
              Text Examples
            </H3>
            <div className="space-y-4">
              <Paragraph size="xl" variant="default" weight="medium">
                Extra large paragraph text for important introductory content
                that needs to stand out from regular body text.
              </Paragraph>
              <Paragraph size="lg" variant="default">
                Large paragraph text perfect for lead paragraphs and important
                descriptions that need emphasis.
              </Paragraph>
              <Paragraph size="md" variant="default">
                Standard paragraph text for regular body content. This is the
                most commonly used text size throughout the application.
              </Paragraph>
              <Paragraph size="sm" variant="muted">
                Small text for secondary information, captions, and supporting
                details that complement the main content.
              </Paragraph>
              <Paragraph size="xs" variant="muted" italic>
                Extra small italic text for fine print, disclaimers, and minimal
                supporting information.
              </Paragraph>
            </div>
          </div>

          {/* Variants Showcase */}
          <div className="space-y-6">
            <H3
              size="xl"
              variant="accent"
              weight="semibold"
              className="border-b border-gray-800 pb-2"
            >
              Color Variants
            </H3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <Paragraph variant="default">Default text color</Paragraph>
                <Paragraph variant="muted">Muted text color</Paragraph>
                <Paragraph variant="accent">Accent text color</Paragraph>
              </div>
              <div className="space-y-3">
                <Paragraph variant="error">Error text color</Paragraph>
                <Paragraph variant="success">Success text color</Paragraph>
                <Paragraph variant="warning">Warning text color</Paragraph>
              </div>
            </div>
          </div>

          {/* Typography Scale Showcase */}
          <div className="space-y-6">
            <H3
              size="xl"
              variant="accent"
              weight="semibold"
              className="border-b border-gray-800 pb-2"
            >
              Size Scale
            </H3>
            <div className="space-y-4">
              <div className="space-y-2">
                <H4 size="lg" variant="muted" weight="medium">
                  Heading Sizes:
                </H4>
                <div className="space-y-3 pl-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">4xl:</span>
                    <H2 size="4xl" variant="gradient">
                      Hero Heading
                    </H2>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">3xl:</span>
                    <H2 size="3xl" variant="default">
                      Large Heading
                    </H2>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">2xl:</span>
                    <H3 size="2xl" variant="default">
                      Medium Heading
                    </H3>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">xl:</span>
                    <H4 size="xl" variant="default">
                      Small Heading
                    </H4>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <H4 size="lg" variant="muted" weight="medium">
                  Text Sizes:
                </H4>
                <div className="space-y-2 pl-4">
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">xl:</span>
                    <Paragraph size="xl">Extra large body text</Paragraph>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">lg:</span>
                    <Paragraph size="lg">Large body text</Paragraph>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">md:</span>
                    <Paragraph size="md">Medium body text (default)</Paragraph>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">sm:</span>
                    <Paragraph size="sm">Small body text</Paragraph>
                  </div>
                  <div className="flex items-baseline gap-4">
                    <span className="text-gray-500 text-sm w-12">xs:</span>
                    <Paragraph size="xs">Extra small body text</Paragraph>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Usage Examples */}
          <div className="space-y-6">
            <H3
              size="xl"
              variant="accent"
              weight="semibold"
              className="border-b border-gray-800 pb-2"
            >
              Usage Examples
            </H3>
            <div className="space-y-8">
              {/* Hero Example */}
              <div className="p-6 bg-gradient-to-r from-slate-900/50 to-zinc-900/50 rounded-lg border border-gray-800">
                <Paragraph size="sm" variant="muted" className="mb-4">
                  Hero Section Example:
                </Paragraph>
                <H1
                  size="4xl"
                  variant="gradient"
                  weight="extrabold"
                  className="mb-4"
                >
                  Make Your Child the Hero
                </H1>
                <Paragraph size="lg" variant="default" className="max-w-2xl">
                  Create and personalize their bedtime story in minutes with our
                  AI-powered book creation platform.
                </Paragraph>
              </div>

              {/* Card Example */}
              <div className="p-6 bg-gradient-to-r from-slate-900/50 to-zinc-900/50 rounded-lg border border-gray-800">
                <Paragraph size="sm" variant="muted" className="mb-4">
                  Card Content Example:
                </Paragraph>
                <H3
                  size="xl"
                  variant="default"
                  weight="semibold"
                  className="mb-3"
                >
                  AI-Powered Magic
                </H3>
                <Paragraph size="md" variant="muted">
                  Advanced AI creates stunning, personalized illustrations
                  featuring your child as the main character in every story.
                </Paragraph>
              </div>

              {/* Form Example */}
              <div className="p-6 bg-gradient-to-r from-slate-900/50 to-zinc-900/50 rounded-lg border border-gray-800">
                <Paragraph size="sm" variant="muted" className="mb-4">
                  Form Content Example:
                </Paragraph>
                <H4
                  size="lg"
                  variant="default"
                  weight="medium"
                  className="mb-2"
                >
                  Child Information
                </H4>
                <Paragraph size="sm" variant="muted" className="mb-4">
                  Tell us about your child to personalize their story
                </Paragraph>
                <Paragraph size="xs" variant="error">
                  Please fill in all required fields
                </Paragraph>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
