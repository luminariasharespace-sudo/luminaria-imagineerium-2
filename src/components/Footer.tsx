import React from 'react';
import { Mail, Facebook, Instagram } from 'lucide-react';

const EMAIL = 'Imagineerium@theluminaria.com';
const BODY_FONT = { fontFamily: '"Plus Jakarta Sans", sans-serif' };

const SOCIAL_LINKS = [
  { label: 'Send email to Imagineerium', href: `mailto:${EMAIL}`, Icon: Mail, external: false },
  { label: 'Facebook: The Luminaria', href: 'https://facebook.com', Icon: Facebook, external: true },
  { label: 'Instagram: The Luminaria', href: 'https://instagram.com', Icon: Instagram, external: true },
];

export const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-[#2A1830] pt-16 pb-12 px-6 relative"
      style={{ backgroundColor: '#2A1830', color: '#FBF8F1' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
          {/* Left column: logo, description, icons */}
          <div className="max-w-md">
            <div className="flex flex-col mb-6">
              <span
                className="text-[30px] leading-none text-[#FBF8F1]"
                style={{ fontFamily: '"Newsreader", Georgia, serif', fontWeight: 500 }}
              >
                Luminaria
              </span>
              <span
                className="text-[12px] font-semibold uppercase mt-1 tracking-[0.25em] text-[#FBF8F1]/60"
                style={BODY_FONT}
              >
                IMAGINEERIUM
              </span>
            </div>

            <p
              className="text-[17px] font-normal leading-[1.6] mb-8 text-[#FBF8F1]/85"
              style={BODY_FONT}
            >
              Luminaria Imagineerium is an arts and innovation project building an online gallery for dreams of a thriving world, a space for collective imagination and creative action.
            </p>

            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ label, href, Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 bg-[#FBF8F1]/[0.08] text-[#FBF8F1] hover:bg-[#FF5C8A] hover:text-[#2A1830]"
                >
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Right column: contact */}
          <div className="w-full md:w-auto md:min-w-[280px]">
            <h4
              className="text-[13px] font-bold uppercase tracking-[0.14em] mb-4 text-[#FF5C8A]"
              style={BODY_FONT}
            >
              CONTACT
            </h4>
            <div className="space-y-4 text-[15px] text-[#FBF8F1]/85" style={BODY_FONT}>
              <p>
                Questions? Contact us at{' '}
                <a
                  href={`mailto:${EMAIL}`}
                  className="transition-colors text-[#FBF8F1]/85 hover:text-[#FF5C8A]"
                >
                  {EMAIL}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="pt-8 border-t border-[#FBF8F1]/15 space-y-5">
          <div className="max-w-4xl space-y-3">
            <p
              className="text-[13px] font-normal leading-[1.6] text-[#FBF8F1]/60"
              style={BODY_FONT}
            >
              Luminaria Imagineerium is a sponsored project of Fractured Atlas, a non-profit arts service organization. Contributions for the charitable purposes of Luminaria Imagineerium must be made payable to “Fractured Atlas” only and are tax-deductible to the extent permitted by law.
            </p>
            <p
              className="text-[13px] font-normal leading-[1.6] text-[#FBF8F1]/60"
              style={BODY_FONT}
            >
              You can view the{' '}
              <a
                href="https://identity.fracturedatlas.org/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors text-[#FBF8F1]/80 hover:text-[#FF5C8A]"
              >
                Fractured Atlas Privacy Policy
              </a>{' '}
              to learn how your donor data is protected.
            </p>
          </div>
          <p
            className="text-[12px] font-semibold uppercase tracking-[0.1em] pt-2 text-[#FBF8F1]/60"
            style={BODY_FONT}
          >
            &copy; 2026 Luminaria Imagineerium. Built with wonder.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
