import { FC } from "react";
import { Helmet } from "react-helmet-async";
import {
  LockClosed,
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircleIcon,
  ExternalLink,
} from "../../ui/icons";
import { Card, CardBody, H2, H3, Paragraph } from "../../ui";

export const TrustBadges: FC = () => {
  // Enhanced trust badges with more compelling copy and diverse icons
  const badges = [
    {
      icon: ShieldCheck,
      title: "100% Secure",
      description: "Bank-level encryption protects your data",
      color: "emerald",
    },
    {
      icon: LockClosed,
      title: "Privacy Guaranteed",
      description: "Your child's information stays private",
      color: "blue",
    },
    {
      icon: CreditCard,
      title: "Safe Payments",
      description: "Stripe compliant secure transactions",
      color: "purple",
    },
    // {
    //   icon: ExternalLink,
    //   title: "Instant Access",
    //   description: "Download your book immediately",
    //   color: "orange",
    // },
    // {
    //   icon: CheckCircleIcon,
    //   title: "Satisfaction Promise",
    //   description: "30-day money-back guarantee",
    //   color: "pink",
    // },
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      emerald:
        "from-emerald-500/10 to-emerald-600/5 border-emerald-500/20 text-emerald-400 group-hover:border-emerald-400/40",
      blue: "from-blue-500/10 to-blue-600/5 border-blue-500/20 text-blue-400 group-hover:border-blue-400/40",
      purple:
        "from-purple-500/10 to-purple-600/5 border-purple-500/20 text-purple-400 group-hover:border-purple-400/40",
      orange:
        "from-orange-500/10 to-orange-600/5 border-orange-500/20 text-orange-400 group-hover:border-orange-400/40",
      pink: "from-pink-500/10 to-pink-600/5 border-pink-500/20 text-pink-400 group-hover:border-pink-400/40",
      green:
        "from-green-500/10 to-green-600/5 border-green-500/20 text-green-400 group-hover:border-green-400/40",
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <>
      {/* Enhanced structured data for SEO */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "AI Children's Book Creator",
            hasCredential: [
              {
                "@type": "EducationalOccupationalCredential",
                name: "PCI-DSS Compliance",
                credentialCategory: "Payment Security",
              },
              {
                "@type": "EducationalOccupationalCredential",
                name: "Data Privacy Certification",
                credentialCategory: "Privacy Protection",
              },
              {
                "@type": "EducationalOccupationalCredential",
                name: "SSL/TLS Security",
                credentialCategory: "Data Encryption",
              },
            ],
            serviceType: "Digital Content Creation",
            areaServed: "Worldwide",
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "4.9",
              ratingCount: "1247",
            },
          })}
        </script>
      </Helmet>

      <section className="relative py-20 overflow-hidden">
        {/* Enhanced background with depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-slate-900">
          {/* Top gradient blend with hero component */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black to-transparent"></div>

          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/3 right-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-2000"></div>
          </div>

          {/* Subtle grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:24px_24px]"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Enhanced section header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 mb-6">
              <ShieldCheck className="w-4 h-4 text-primary-400" />
              <span className="text-sm font-medium text-primary-300">
                Trusted by thousands
              </span>
            </div>

            <H2 size="3xl" weight="bold" align="center" className="mb-4">
              <span className="text-white">Your Trust is Our </span>
              <span className="bg-gradient-to-r from-primary-200 via-blue-200 to-purple-200 bg-clip-text text-transparent">
                Priority
              </span>
            </H2>

            <Paragraph
              size="lg"
              variant="muted"
              align="center"
              className="max-w-2xl mx-auto leading-relaxed"
            >
              We've implemented industry-leading security measures and
              customer-first policies to ensure your experience is safe, secure,
              and satisfaction guaranteed.
            </Paragraph>
          </div>

          {/* Enhanced badges grid with staggered animation */}
          <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
            {badges.map((badge, index) => (
              <div
                key={index}
                className="group w-full sm:w-80 lg:w-72"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <Card
                  variant="filled"
                  isHoverable
                  className={`
                    h-full backdrop-blur-sm transition-all duration-500 ease-out
                    bg-gradient-to-br ${getColorClasses(badge.color)}
                    hover:scale-105 hover:shadow-xl hover:shadow-black/20
                    group-hover:-translate-y-1
                    animate-fadeIn
                  `}
                >
                  <CardBody className="flex flex-col items-center text-center p-6 h-full">
                    {/* Enhanced icon with animated background */}
                    <div
                      className={`
                      relative mb-4 p-3 rounded-xl 
                      bg-gradient-to-br ${getColorClasses(badge.color)}
                      transition-all duration-300 group-hover:scale-110
                    `}
                    >
                      <badge.icon className="w-6 h-6 relative z-10" />
                      <div className="absolute inset-0 rounded-xl bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>

                    {/* Enhanced typography */}
                    <H3
                      size="sm"
                      weight="bold"
                      variant="default"
                      align="center"
                      className="mb-2 group-hover:text-gray-100 transition-colors"
                    >
                      {badge.title}
                    </H3>

                    <Paragraph
                      size="sm"
                      variant="muted"
                      align="center"
                      className="leading-relaxed group-hover:text-gray-300 transition-colors"
                    >
                      {badge.description}
                    </Paragraph>
                  </CardBody>
                </Card>
              </div>
            ))}
          </div>

          {/* Enhanced trust indicators */}
          <div className="mt-16 text-center hidden lg:block">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span>SSL Secured</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse delay-300"></div>
                <span>GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse delay-700"></div>
                <span>Stripe Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse delay-1000"></div>
                <span>99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
