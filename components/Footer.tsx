import { useTranslation } from 'next-i18next';
import Link from 'next/link';
import { Facebook, Linkedin, Twitter, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const { t } = useTranslation('common');

  return (
    <footer className="bg-dark/50 border-t border-primary/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold gradient-text mb-4">Crown</h3>
            <p className="text-light/70 text-sm">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-primary font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-light/70 hover:text-primary text-sm transition">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-light/70 hover:text-primary text-sm transition">
                  {t('nav.products')}
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-light/70 hover:text-primary text-sm transition">
                  {t('nav.news')}
                </Link>
              </li>
              <li>
                <Link href="/cases" className="text-light/70 hover:text-primary text-sm transition">
                  {t('nav.cases')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-primary font-semibold mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2 text-light/70">
                <Phone size={16} />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center gap-2 text-light/70">
                <Mail size={16} />
                info@crown-smartdoor.com
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-primary font-semibold mb-4">{t('footer.followUs')}</h4>
            <div className="flex gap-4">
              <a href="#" className="text-light/70 hover:text-primary transition">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-light/70 hover:text-primary transition">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-light/70 hover:text-primary transition">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-primary/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-light/50">
          <p>&copy; 2026 Crown SmartDoor & Cleanroom. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link href="#" className="hover:text-primary transition">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
