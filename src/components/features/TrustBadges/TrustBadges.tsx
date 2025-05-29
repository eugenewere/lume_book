import { FC } from "react";
import { Helmet } from "react-helmet-async";
import { LockClosed, ShieldCheck, CreditCard, Truck } from "../../ui/icons";
import { Card, CardBody } from "../../ui";

export const TrustBadges: FC = () => {
  // Trust badges data
  const badges = [
    {
      icon: ShieldCheck,
      title: "100% Secure",
      description: "Your data is protected and never shared",
    },
    {
      icon: LockClosed,
      title: "Privacy First",
      description: "We respect your privacy and child's data",
    },
    {
      icon: CreditCard,
      title: "Secure Payment",
      description: "All transactions are encrypted and secure",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Quick digital delivery, 5-7 days printing",
    },
  ];

  return (
    <>
      {/* Structured data for SEO */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "AI Children's Book Creator",
            hasCredential: [
              {
                "@type": "EducationalOccupationalCredential",
                name: "Secure Payment Processing",
                credentialCategory: "Data Security",
              },
              {
                "@type": "EducationalOccupationalCredential",
                name: "Privacy Commitment",
                credentialCategory: "Data Protection",
              },
            ],
          })}
        </script>
      </Helmet>

      <section className="py-8 bg-gradient-to-b from-black via-zinc-950 to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-6xl mx-auto">
            {badges.map((badge, index) => (
              <Card
                key={index}
                variant="filled"
                isHoverable
                className="bg-black/40 backdrop-blur-sm border-gray-800/30 hover:border-primary-500/30 transition-colors"
              >
                <CardBody className="flex flex-col items-center text-center p-4">
                  <badge.icon className="w-8 h-8 text-primary-200 mb-3" />
                  <h3 className="text-white font-bold text-sm sm:text-base mb-1">
                    {badge.title}
                  </h3>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    {badge.description}
                  </p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
