import { useState } from 'react';
import { ContactChat } from '../components/ContactChat';
import GlowingEffect from '../components/GlowingEffect';

function Contact() {
  const handleSubmit = (data) => {
    console.log('Message submitted:', data);
    alert('Thank you for your message! I will get back to you soon.');
  };

  const contactMethods = [
    {
      icon: '✉️',
      label: 'Email',
      value: 'Preston@atlanticautomation.ai',
      link: 'mailto:Preston@atlanticautomation.ai',
    },
    {
      icon: '📱',
      label: 'Phone',
      value: 'Available upon request',
      link: null,
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Los Angeles, CA',
      link: null,
    },
  ];

  const socialLinks = [
    { platform: 'GitHub', url: 'https://github.com/prestonedwards', icon: '🔗' },
    { platform: 'LinkedIn', url: 'https://linkedin.com/in/prestonedwards', icon: '💼' },
    { platform: 'Twitter', url: 'https://twitter.com/prestonedwards', icon: '🐦' },
  ];

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">Let's Build Something Great</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed">
              Whether you have a project in mind, a question, or just want to connect—
              I'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding">
        <div className="container-custom max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Chat */}
            <div className="lg:col-span-3">
              <div className="relative">
                <GlowingEffect
                  spread={40}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                  disabled={false}
                />
                <div className="card p-8 md:p-10">
                  <ContactChat onSubmit={handleSubmit} />
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Methods */}
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-dark-text-primary mb-6">Contact Info</h3>
                <div className="space-y-4">
                  {contactMethods.map((method, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="text-3xl">{method.icon}</div>
                      <div>
                        <h4 className="text-sm font-semibold text-dark-text-tertiary mb-1">
                          {method.label}
                        </h4>
                        {method.link ? (
                          <a
                            href={method.link}
                            className="text-accent-blue hover:text-accent-teal transition-colors duration-300"
                          >
                            {method.value}
                          </a>
                        ) : (
                          <p className="text-dark-text-primary">{method.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Social Links */}
              <div className="card p-6">
                <h3 className="text-xl font-semibold text-dark-text-primary mb-6">Connect</h3>
                <div className="space-y-3">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 bg-dark-surface-300 rounded-lg
                               hover:bg-dark-elevated-200 hover:shadow-glow-blue
                               transition-all duration-300 group"
                    >
                      <span className="text-2xl">{social.icon}</span>
                      <span className="text-dark-text-secondary group-hover:text-accent-blue transition-colors duration-300 font-medium">
                        {social.platform}
                      </span>
                      <svg className="w-4 h-4 ml-auto text-dark-text-tertiary group-hover:text-accent-blue group-hover:translate-x-1 transition-all duration-300" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M9 5l7 7-7 7"></path>
                      </svg>
                    </a>
                  ))}
                </div>
              </div>

              {/* Availability */}
              <div className="card p-6 bg-gradient-depth">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-3 h-3 bg-accent-blue rounded-full animate-pulse shadow-glow-blue"></div>
                  <h3 className="text-lg font-semibold text-dark-text-primary">Available for Projects</h3>
                </div>
                <p className="text-dark-text-secondary text-sm">
                  Currently accepting select projects for Q2 2025.
                  Response time: within 24 hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ / Quick Info */}
      <section className="section-padding bg-dark-surface-100">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="mb-8">Frequently Asked</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-xl text-accent-blue mb-2">⏱️ Response Time</h3>
              <p className="text-dark-text-tertiary">Typically within 24 hours</p>
            </div>
            <div>
              <h3 className="text-xl text-accent-teal mb-2">💼 Project Types</h3>
              <p className="text-dark-text-tertiary">Web, AI/Automation, Mobile</p>
            </div>
            <div>
              <h3 className="text-xl text-accent-purple mb-2">🌍 Timezone</h3>
              <p className="text-dark-text-tertiary">PST (Pacific Time)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
