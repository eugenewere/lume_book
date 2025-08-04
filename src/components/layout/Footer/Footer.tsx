import { Link } from "react-router-dom";
import { APP_NAME, ROUTES } from "../../../constants/app.constants";
import Logo from "../../../assets/images/logos/Whimsy_logo_squre_transparent.png";
import { VersionInfo } from "./VersionInfo";
import {
  Facebook,
  Instagram,
  Twitter,
  Youtube,
  ArrowRight,
} from "lucide-react";
import { Button, Input } from "../../ui";
import { useState } from "react";
import {cn} from "../../../utils/cn.ts";

const footerLinks = {
  legal: [
    { label: "Privacy Policy", href: ROUTES.PRIVACY_POLICY },
    { label: "Terms of Service", href: ROUTES.TERMS_OF_SERVICE },
    { label: "Shipping Policy", href: ROUTES.SHIPPING_POLICY },
    { label: "FAQ", href: ROUTES.FAQ },
  ],
  social: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61576015991916",
      icon: Facebook,
      available: true,
    },
    { label: "Instagram", href: "https://instagram.com", icon: Instagram, available: false },
    { label: "Twitter", href: "https://twitter.com", icon: Twitter, available: false  },
    { label: "YouTube", href: "https://youtube.com", icon: Youtube, available: false  },
  ],
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  // const [email, setEmail] = useState("");

  // const handleSubscribe = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   // TODO: Implement newsletter subscription
  //   console.log("Subscribe:", email);
  // };

  return (
    <>
      <footer id="main-footer" className="relative bg-black text-white">
        {/* Gradient overlay at the top of the footer for a smooth transition */}
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent to-black opacity-80"></div>

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
          {/* Main content - Column on mobile, Row on desktop */}
          <div className="flex flex-col md:flex-row md:justify-center md:space-x-8 items-center">
            {/* Left side - Brand and subscription */}
            <div className="w-full md:w-1/2 mb-8 md:mb-0">
              <div className="text-center">
                <Link to="/" className="inline-flex flex-col items-center">
                  <div className="flex items-center">
                    <img
                      src={Logo}
                      alt={`${APP_NAME} logo`}
                      className="h-10 w-10 mr-2"
                    />
                    <span className="text-xl font-bold text-white">
                      {APP_NAME}
                    </span>
                  </div>
                  <p className="text-sm mt-1">MAGIC IN EVERY BOOK</p>
                </Link>
              </div>

              {/* Stay Connected */}
              {/*<div className="mt-8 max-w-md mx-auto">*/}
              {/*  <h3 className="text-lg font-bold text-center">*/}
              {/*    Stay Connected*/}
              {/*  </h3>*/}
              {/*  <p className="mt-2 text-center">*/}
              {/*    Subscribe to our mailing list for new book releases, special*/}
              {/*    offers, and more!*/}
              {/*  </p>*/}
              {/*  <form onSubmit={handleSubscribe} className="mt-4">*/}
              {/*    <div className="flex items-center">*/}
              {/*      <Input*/}
              {/*        type="email"*/}
              {/*        placeholder="Enter your email address"*/}
              {/*        value={email}*/}
              {/*        onChange={(e) => setEmail(e.target.value)}*/}
              {/*        required*/}
              {/*        variant="outline"*/}
              {/*        className="flex-1 rounded-r-none border-gray-600 bg-transparent text-white placeholder:text-gray-400 focus:border-primary-500 focus:ring-primary-500"*/}
              {/*        rightAddon={*/}
              {/*          <Button*/}
              {/*            type="submit"*/}
              {/*            variant="solid"*/}
              {/*            colorScheme="primary"*/}
              {/*            size="md"*/}
              {/*            rightIcon={<ArrowRight size={16} />}*/}
              {/*            className="rounded-l-none"*/}
              {/*            aria-label="Subscribe to newsletter"*/}
              {/*          >*/}
              {/*            Subscribe*/}
              {/*          </Button>*/}
              {/*        }*/}
              {/*      />*/}
              {/*    </div>*/}
              {/*  </form>*/}
              {/*</div>*/}
            </div>

            {/* Right side - Legal links */}
            <div className="w-full md:w-1/3">
              <div className="text-center">
                <ul className="space-y-4">
                  {footerLinks.legal.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="text-white hover:text-teal-400"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Social Icons */}
          <div className="mt-12 flex justify-center space-x-6">
            {footerLinks.social.map((link) => (
              <a
                key={link.href}
                href={!link.available ? '#main-footer' : link.href}
                target={!link.available ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className={cn(link.available ? "text-white hover:text-teal-400" : "text-gray-400")}
                aria-label={link.label}
              >
                {/* Render the Lucide icon component */}
                {link.icon && <link.icon size={24} />}
                <span className="sr-only">{link.label}</span>
              </a>
            ))}
          </div>

          {/* Copyright */}
          <div className="mt-10 pt-6 border-t border-gray-800">
            <p className="text-center text-sm text-gray-400 pb-6">
              © {currentYear} {APP_NAME}. All rights reserved.
            </p>
            <VersionInfo />
          </div>
        </div>
      </footer>
    </>
  );
};
