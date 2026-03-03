import { Link } from 'react-router-dom';
import { Linkedin, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-heading font-bold">c3.ai</span>
            </Link>
            <p className="text-sm text-background/80">
              Enterprise AI applications for digital transformation across industries.
            </p>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-heading font-bold mb-4">Products</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/applications" className="text-sm text-background/80 hover:text-background transition-colors">
                  AI Applications
                </Link>
              </li>
              <li>
                <a href="#" className="text-sm text-background/80 hover:text-background transition-colors">
                  AI Platform
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/80 hover:text-background transition-colors">
                  Development Tools
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-heading font-bold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/case-studies" className="text-sm text-background/80 hover:text-background transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-background/80 hover:text-background transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-background/80 hover:text-background transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-heading font-bold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-background/80 hover:text-background transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/60">
              © 2026 c3.ai. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-background/60 hover:text-background transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
