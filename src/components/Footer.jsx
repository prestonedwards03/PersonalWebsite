import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { path: '/about', label: 'About' },
    { path: '/projects', label: 'Projects' },
    { path: '/services', label: 'Services' },
    { path: '/blog', label: 'Blog' },
  ];

  const socialLinks = [
    { href: 'https://github.com/prestonedwards', label: 'GitHub', icon: 'github' },
    { href: 'https://linkedin.com/in/prestonedwards', label: 'LinkedIn', icon: 'linkedin' },
    { href: 'https://twitter.com/prestonedwards', label: 'Twitter', icon: 'twitter' },
    { href: 'mailto:contact@prestonedwards.com', label: 'Email', icon: 'email' },
  ];

  return (
    <footer className="bg-dark-surface-100 border-t border-dark-border mt-auto">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold text-gradient mb-4">Preston Edwards</h3>
            <p className="text-dark-text-tertiary mb-4">
              Technologist, Software Engineer, and Thought Leader in AI & Automation
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-dark-surface-300 rounded-lg flex items-center justify-center
                           hover:bg-dark-elevated-200 hover:shadow-glow-blue transition-all duration-300
                           group"
                  aria-label={social.label}
                >
                  {social.icon === 'github' && (
                    <svg className="w-5 h-5 text-dark-text-secondary group-hover:text-accent-blue transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  )}
                  {social.icon === 'linkedin' && (
                    <svg className="w-5 h-5 text-dark-text-secondary group-hover:text-accent-blue transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  )}
                  {social.icon === 'twitter' && (
                    <svg className="w-5 h-5 text-dark-text-secondary group-hover:text-accent-blue transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                    </svg>
                  )}
                  {social.icon === 'email' && (
                    <svg className="w-5 h-5 text-dark-text-secondary group-hover:text-accent-blue transition-colors duration-300" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-dark-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-dark-text-tertiary hover:text-accent-teal transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter/Contact */}
          <div>
            <h4 className="text-lg font-semibold text-dark-text-primary mb-4">Stay Connected</h4>
            <p className="text-dark-text-tertiary mb-4">
              Get updates on my latest projects and insights
            </p>
            <Link
              to="/contact"
              className="inline-block btn-secondary"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-dark-border flex flex-col md:flex-row justify-between items-center">
          <p className="text-dark-text-tertiary text-sm mb-4 md:mb-0">
            &copy; {currentYear} Preston Edwards. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <Link to="/philosophies" className="text-dark-text-tertiary hover:text-accent-blue transition-colors duration-300">
              Philosophies
            </Link>
            <span className="text-dark-text-tertiary opacity-50 cursor-not-allowed">
              Privacy
            </span>
            <span className="text-dark-text-tertiary opacity-50 cursor-not-allowed">
              Terms
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
