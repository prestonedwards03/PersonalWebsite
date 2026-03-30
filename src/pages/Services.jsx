import { Link } from 'react-router-dom';
import GlowingEffect from '../components/GlowingEffect';
import RadialOrbitalTimeline from '../components/ui/radial-orbital-timeline';
import { Lightbulb, PenTool, Code, Rocket, TrendingUp } from 'lucide-react';

function Services() {
  const services = [
    {
      title: 'Web & Web App Development',
      icon: '🌐',
      description: 'Modern, scalable web applications built with cutting-edge frameworks. From landing pages to complex SaaS platforms.',
      features: [
        'React, Next.js, TypeScript development',
        'Responsive, mobile-first design',
        'RESTful & GraphQL API integration',
        'Performance optimization & SEO',
        'Progressive Web Apps (PWAs)',
        'E-commerce solutions',
      ],
      outcomes: [
        'Lightning-fast load times (<3s)',
        '100% mobile responsiveness',
        'Scalable architecture for growth',
        'SEO-optimized for visibility',
      ],
    },
    {
      title: 'AI & Automation Development',
      icon: '🤖',
      description: 'Intelligent systems that learn, adapt, and scale. From simple workflows to complex multi-agent orchestration.',
      features: [
        'Custom AI agent development',
        'Business process automation',
        'Natural language processing',
        'Workflow orchestration',
        'Integration with OpenAI, LangChain, etc.',
        'Data pipeline automation',
      ],
      outcomes: [
        '60%+ reduction in manual tasks',
        'Real-time intelligent decision making',
        'Scalable autonomous workflows',
        'Measurable ROI within 90 days',
      ],
    },
    {
      title: 'Mobile App Development',
      icon: '📱',
      description: 'Native-quality mobile experiences that work seamlessly across iOS and Android. Built for performance and user delight.',
      features: [
        'React Native cross-platform apps',
        'Native iOS & Android development',
        'Offline-first architecture',
        'Push notifications & real-time sync',
        'App Store & Play Store deployment',
        'Mobile-optimized backend APIs',
      ],
      outcomes: [
        'Single codebase, dual platforms',
        '60% faster development cycles',
        'Native-quality user experience',
        'Ongoing maintenance & updates',
      ],
    },
  ];

  const processTimeline = [
    {
      id: 1,
      title: 'Analysis',
      date: 'Week 1',
      content: 'Understand your vision, challenges, and success metrics. Deep dive into requirements and project goals.',
      category: 'Planning',
      icon: Lightbulb,
      relatedIds: [2],
      status: 'completed',
      energy: 100,
    },
    {
      id: 2,
      title: 'Design',
      date: 'Week 2',
      content: 'Design technical architecture and project roadmap. Create wireframes and system design.',
      category: 'Design',
      icon: PenTool,
      relatedIds: [1, 3],
      status: 'completed',
      energy: 90,
    },
    {
      id: 3,
      title: 'Development',
      date: 'Weeks 3-6',
      content: 'Agile sprints with continuous feedback and iteration. Build core features with regular demos.',
      category: 'Development',
      icon: Code,
      relatedIds: [2, 4],
      status: 'in-progress',
      energy: 80,
    },
    {
      id: 4,
      title: 'Launch',
      date: 'Week 7',
      content: 'Deploy, monitor, and optimize for peak performance. Final testing and production deployment.',
      category: 'Testing',
      icon: Rocket,
      relatedIds: [3, 5],
      status: 'in-progress',
      energy: 70,
    },
    {
      id: 5,
      title: 'Support',
      date: 'Ongoing',
      content: 'Ongoing support, enhancements, and scaling. Continuous improvement and feature expansion.',
      category: 'Release',
      icon: TrendingUp,
      relatedIds: [4],
      status: 'pending',
      energy: 60,
    },
  ];

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-purple/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">Services That Transform</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed">
              Not just development—transformation. Every solution is engineered to drive measurable business impact.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="relative h-full">
                <GlowingEffect
                  spread={40}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                  disabled={false}
                />
                <div className="card p-8 group hover:shadow-elevation-4 transition-all duration-500 h-full flex flex-col">
                  <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                <h2 className="text-2xl mb-4 text-dark-text-primary group-hover:text-gradient transition-all duration-300">
                  {service.title}
                </h2>
                <p className="text-dark-text-secondary mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-dark-text-primary mb-3">What's Included</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start">
                        <svg className="w-4 h-4 text-accent-teal mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-dark-text-tertiary text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 border-t border-dark-border">
                  <h4 className="text-sm font-semibold text-dark-text-primary mb-3">Expected Outcomes</h4>
                  <ul className="space-y-2">
                    {service.outcomes.map((outcome, oIndex) => (
                      <li key={oIndex} className="flex items-start">
                        <svg className="w-4 h-4 text-accent-blue mr-2 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-dark-text-tertiary text-sm">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Process Timeline */}
      <section className="section-padding bg-dark-surface-100">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="mb-4">How We Work Together</h2>
            <p className="text-xl text-dark-text-secondary max-w-2xl mx-auto">
              A proven process refined through dozens of successful projects
            </p>
          </div>
          <RadialOrbitalTimeline timelineData={processTimeline} />
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-dark-text-secondary mb-8 max-w-2xl mx-auto">
            Let's discuss your project and explore how we can create something exceptional together.
          </p>
          <Link to="/contact" className="btn-primary text-lg px-8 py-4">
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Services;
