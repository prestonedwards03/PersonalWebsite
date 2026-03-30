import { Link } from 'react-router-dom';
import { Briefcase, Code, Target, CheckCircle2, ArrowRight } from 'lucide-react';
import GlowingEffect from '../components/GlowingEffect';

function Courses() {
  const products = [
    {
      id: 1,
      title: 'Law Firm Automation Playbook',
      subtitle: 'Eliminate Manual Work & Scale Your Practice',
      description: 'Transform your law firm with proven automation strategies that save 20+ hours per week and increase profitability by 40%',
      icon: Briefcase,
      accentColor: 'accent-blue',
      price: '$99',
      benefits: [
        'Automate client intake and onboarding workflows',
        'Eliminate repetitive document generation tasks',
        'Streamline case management and communication',
        'Integrate Salesforce, HubSpot, and legal software',
        'Scale operations without hiring more staff',
        'Proven templates and implementation guides',
      ],
      includes: [
        '50+ automation workflow templates',
        'Integration setup guides',
        'ROI calculator and planning tools',
        'Private community access',
        'Lifetime updates',
      ],
      cta: 'Get the Playbook',
      tag: 'Best for Firm Owners',
    },
    {
      id: 2,
      title: 'Learn to Code',
      subtitle: 'Job-Ready Full-Stack Developer in 12 Weeks',
      description: 'Master modern web development from zero to production deployment. Build real projects and launch your software engineering career',
      icon: Code,
      accentColor: 'accent-teal',
      price: '$99',
      benefits: [
        'Full-stack JavaScript (React, Node.js, PostgreSQL)',
        'Build 5 portfolio-ready projects from scratch',
        'Modern deployment with AWS and Docker',
        'Git, testing, and professional workflows',
        'Career coaching and resume optimization',
        'Job search strategy and interview prep',
      ],
      includes: [
        '12-week structured curriculum',
        '60+ hours of video instruction',
        'Live coding sessions & Q&A',
        'Code review and personalized feedback',
        'Career support and mentorship',
      ],
      cta: 'Start Learning',
      tag: 'Upskill',
    },
    {
      id: 3,
      title: 'Get Hired as a Software Engineer',
      subtitle: 'Land Your Dream Dev Job in 90 Days or Less',
      description: 'The exact system I used to go from teaching high school to software engineer at enterprise companies. No CS degree required',
      icon: Target,
      accentColor: 'accent-purple',
      price: '$99',
      benefits: [
        'Job search strategy that actually works',
        'Portfolio optimization for maximum impact',
        'LinkedIn and networking tactics that get responses',
        'Technical interview preparation system',
        'Salary negotiation frameworks',
        'Offer evaluation and decision-making guides',
      ],
      includes: [
        'Step-by-step job search playbook',
        'Resume and portfolio templates',
        'Interview question database (200+)',
        'Salary negotiation scripts',
        'Email templates and outreach strategies',
      ],
      cta: 'Get the System',
      tag: 'Career Fast-Track',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-purple/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-6 inline-block px-6 py-2 bg-dark-surface-200 rounded-full border border-dark-border shadow-elevation-2">
              <span className="text-accent-teal font-semibold">📚 Digital Products & Courses</span>
            </div>
            <h1 className="mb-6">Level Up Your Career</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed max-w-3xl mx-auto">
              Proven frameworks and systems that helped me transition from teaching to tech and build successful automation businesses
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding">
        <div className="container-custom max-w-7xl">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {products.map((product) => {
              const Icon = product.icon;
              return (
                <div key={product.id} className="relative h-full">
                  <GlowingEffect
                    spread={40}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                    disabled={false}
                  />
                  <div className="card p-8 h-full flex flex-col hover:shadow-elevation-4 transition-all duration-500 group">
                    {/* Tag */}
                    <div className="mb-4">
                      <span className={`inline-block px-3 py-1 bg-dark-elevated-200 text-${product.accentColor} rounded-full text-sm font-semibold`}>
                        {product.tag}
                      </span>
                    </div>

                    {/* Icon & Title */}
                    <div className="mb-6">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-lg bg-dark-surface-300 text-${product.accentColor} mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                        <Icon size={32} />
                      </div>
                      <h2 className="text-2xl md:text-3xl text-dark-text-primary mb-2">
                        {product.title}
                      </h2>
                      <h3 className={`text-lg text-${product.accentColor} mb-3`}>
                        {product.subtitle}
                      </h3>
                      <p className="text-dark-text-tertiary leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    {/* Price */}
                    <div className="mb-6">
                      <div className="text-4xl font-bold text-gradient mb-2">
                        {product.price}
                      </div>
                      <p className="text-dark-text-tertiary text-sm">One-time payment • Lifetime access</p>
                    </div>

                    {/* Benefits */}
                    <div className="mb-6 flex-grow">
                      <h4 className="text-sm font-semibold text-dark-text-primary mb-3 uppercase tracking-wide">
                        What You'll Get
                      </h4>
                      <ul className="space-y-2">
                        {product.benefits.map((benefit, index) => (
                          <li key={index} className="flex items-start">
                            <CheckCircle2 className={`w-5 h-5 text-${product.accentColor} mr-2 mt-0.5 flex-shrink-0`} />
                            <span className="text-dark-text-secondary text-sm">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Includes */}
                    <div className="mb-6 p-4 bg-dark-surface-300 rounded-lg">
                      <h4 className="text-sm font-semibold text-dark-text-primary mb-2">
                        Includes:
                      </h4>
                      <ul className="space-y-1">
                        {product.includes.map((item, index) => (
                          <li key={index} className="text-dark-text-tertiary text-sm flex items-start">
                            <span className={`text-${product.accentColor} mr-2`}>•</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* CTA */}
                    <Link
                      to={`/courses/${product.id === 1 ? 'law-firm-automation' : product.id === 2 ? 'learn-to-code' : 'get-hired'}`}
                      className={`w-full py-4 px-6 rounded-lg bg-${product.accentColor} text-white font-semibold hover:opacity-90 transition-all duration-300 flex items-center justify-center group-hover:shadow-elevation-3`}
                    >
                      {product.cta}
                      <ArrowRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="section-padding bg-dark-surface-100">
        <div className="container-custom max-w-5xl">
          <h2 className="text-center mb-12">Trusted by Professionals Worldwide</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "The automation playbook saved our firm 25+ hours per week. ROI in the first month.",
                author: "Sarah Mitchell",
                role: "Partner, Mitchell & Associates",
              },
              {
                quote: "Landed my first dev job 8 weeks after starting the course. Best investment I've made.",
                author: "Marcus Chen",
                role: "Software Engineer, Tech Startup",
              },
              {
                quote: "Went from 0 interviews to 3 offers in 60 days using the job search system.",
                author: "Jennifer Park",
                role: "Full-Stack Developer",
              },
            ].map((testimonial, index) => (
              <div key={index} className="relative">
                <GlowingEffect
                  spread={40}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                  disabled={false}
                />
                <div className="card p-6 h-full">
                  <div className="text-accent-teal text-4xl mb-4">"</div>
                  <p className="text-dark-text-secondary mb-4 italic">
                    {testimonial.quote}
                  </p>
                  <div className="border-t border-dark-border pt-4">
                    <p className="text-dark-text-primary font-semibold">
                      {testimonial.author}
                    </p>
                    <p className="text-dark-text-tertiary text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <h2 className="text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                question: "Do I need any prior experience?",
                answer: "Each product is designed for different experience levels. The Learn to Code course starts from zero, while the automation playbook is best for firm owners, and the job search system works for anyone ready to land their first or next dev role.",
              },
              {
                question: "What if I need help during the course?",
                answer: "You'll have access to community support, code reviews (for Learn to Code), and I personally respond to questions. Most products include direct access to me via email or community channels.",
              },
              {
                question: "How long do I have access?",
                answer: "Lifetime access to all materials, including future updates. Once you purchase, the content is yours forever.",
              },
              {
                question: "Is there a refund policy?",
                answer: "Yes, 30-day money-back guarantee on all products. If you're not satisfied, just email me for a full refund—no questions asked.",
              },
            ].map((faq, index) => (
              <div key={index} className="relative">
                <GlowingEffect
                  spread={40}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                  disabled={false}
                />
                <div className="card p-6">
                  <h3 className="text-xl text-dark-text-primary mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-dark-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 to-transparent"></div>
        <div className="container-custom relative z-10 max-w-4xl text-center">
          <h2 className="mb-6">Ready to Accelerate Your Career?</h2>
          <p className="text-xl text-dark-text-secondary mb-8 leading-relaxed">
            Join hundreds of professionals who've transformed their careers with these proven systems
          </p>
          <a
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-primary text-lg px-8 py-4 shadow-elevation-4 inline-block"
          >
            View All Products
          </a>
        </div>
      </section>
    </div>
  );
}

export default Courses;
