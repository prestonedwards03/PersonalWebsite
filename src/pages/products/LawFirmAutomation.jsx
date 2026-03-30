import { Link } from 'react-router-dom';
import { Briefcase, CheckCircle2, ArrowRight, ArrowLeft } from 'lucide-react';
import GlowingEffect from '../../components/GlowingEffect';

function LawFirmAutomation() {
  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Breadcrumb Navigation */}
      <section className="py-6 bg-dark-surface-100 border-b border-dark-border">
        <div className="container-custom">
          <Link
            to="/courses"
            className="inline-flex items-center text-accent-blue hover:text-accent-teal transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Link>
        </div>
      </section>

      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 to-transparent"></div>
        <div className="container-custom max-w-6xl relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-lg bg-dark-surface-300 text-accent-blue mb-6">
              <Briefcase size={40} />
            </div>
            <h1 className="mb-4">Law Firm Automation Playbook</h1>
            <p className="text-2xl md:text-3xl text-accent-blue font-semibold mb-6">
              Eliminate Manual Work & Scale Your Practice
            </p>
            <p className="text-xl text-dark-text-secondary leading-relaxed max-w-3xl mx-auto mb-8">
              Transform your law firm with proven automation strategies that save 20+ hours per week and increase profitability by 40%
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="#purchase"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('purchase')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary text-lg px-8 py-4 shadow-elevation-4"
              >
                Get the Playbook - $99
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem - Stat Callout */}
      <section className="section-padding">
        <div className="container-custom max-w-6xl">
          <div className="relative mb-12">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12 bg-gradient-to-br from-red-950/20 to-dark-surface-200">
              <div className="text-center mb-8">
                <div className="text-6xl md:text-7xl font-bold text-red-400 mb-4">80%</div>
                <h2 className="text-2xl md:text-3xl text-dark-text-primary mb-4">
                  Failure Rate of AI & Automation Implementations
                </h2>
              </div>
              <p className="text-lg text-dark-text-secondary leading-relaxed text-center max-w-4xl mx-auto">
                The primary reason behind the 80% failure rate of AI and automation implementations isn't technological limitations or employee resistance—it's a <span className="text-accent-blue font-semibold">lack of foundational knowledge and strategic direction from executive leadership</span>. When leadership fails to understand the basics and provide clear guidance to make informed decisions, even the most promising automation initiatives fall short.
              </p>
            </div>
          </div>

          {/* Why It Fails */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="relative">
              <GlowingEffect
                spread={40}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
                disabled={false}
              />
              <div className="card p-8 h-full">
                <h3 className="text-2xl text-dark-text-primary mb-4">Why Implementations Fail</h3>
                <p className="text-dark-text-secondary leading-relaxed mb-4">
                  While implementing automation doesn't require extraordinary technical expertise, the absence of a proven framework and best practices can make the process unnecessarily complex.
                </p>
                <p className="text-dark-text-secondary leading-relaxed">
                  Success requires executives who understand how to navigate common pitfalls and establish clear strategic priorities from the outset.
                </p>
              </div>
            </div>

            <div className="relative">
              <GlowingEffect
                spread={40}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
                disabled={false}
              />
              <div className="card p-8 h-full bg-gradient-to-br from-accent-blue/10 to-dark-surface-200">
                <h3 className="text-2xl text-dark-text-primary mb-4">What This Playbook Provides</h3>
                <p className="text-dark-text-secondary leading-relaxed mb-4">
                  This playbook consolidates insights from numerous successful and unsuccessful AI and automation implementations, providing a comprehensive framework to help you avoid the most common pitfalls business leaders encounter during digital transformation.
                </p>
              </div>
            </div>
          </div>

          {/* Addressing Objections */}
          <div className="relative mb-12">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12">
              <h3 className="text-2xl text-dark-text-primary mb-6">"But My Firm Is Different..."</h3>
              <p className="text-dark-text-secondary leading-relaxed mb-4">
                You may be thinking: <span className="italic">"My business operates differently,"</span> <span className="italic">"My firm faces unique challenges,"</span> or <span className="italic">"I need a solution tailored specifically to my sector."</span>
              </p>
              <p className="text-dark-text-secondary leading-relaxed mb-4">
                While every law firm has distinct characteristics, the fundamental principles of successful automation remain universal. <span className="text-accent-blue font-semibold">If your organization employs people to complete work, these principles apply to you.</span>
              </p>
            </div>
          </div>

          {/* What You'll Learn */}
          <div className="relative mb-12">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12">
              <h3 className="text-2xl text-dark-text-primary mb-6">What You&apos;ll Learn</h3>
              <p className="text-dark-text-secondary leading-relaxed mb-6">
                This playbook delivers the foundational knowledge and strategic framework necessary to understand how AI and automation implementations succeed. Rather than prescribing rigid solutions, it equips you with the analytical tools to assess your specific scenarios and make informed decisions.
              </p>
              <p className="text-dark-text-secondary leading-relaxed mb-8">
                You&apos;ll develop the <span className="text-accent-blue font-semibold">critical thinking skills</span> needed to evaluate automation opportunities within your unique business context while avoiding the mistakes that derail most implementations.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'Strategic Framework',
                    desc: 'Proven methodology for identifying, prioritizing, and implementing automation opportunities that deliver real ROI',
                  },
                  {
                    title: 'Common Pitfalls',
                    desc: 'Learn from the mistakes of failed implementations and develop strategies to avoid them in your firm',
                  },
                  {
                    title: 'Decision-Making Tools',
                    desc: 'Analytical frameworks to evaluate automation vendors, technologies, and implementation partners',
                  },
                  {
                    title: 'Change Management',
                    desc: 'Strategies for getting team buy-in, managing resistance, and ensuring successful adoption',
                  },
                ].map((item, index) => (
                  <div key={index} className="p-4 bg-dark-surface-300 rounded-lg">
                    <h4 className="text-lg text-accent-blue font-semibold mb-2">{item.title}</h4>
                    <p className="text-dark-text-tertiary text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Modules */}
          <div className="relative mb-12">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12">
              <h3 className="text-2xl text-dark-text-primary mb-8">What's Inside the Playbook</h3>

              <div className="space-y-6">
                {[
                  {
                    module: 'Module 1: Foundation & Strategy',
                    items: [
                      'Assessment framework for identifying automation opportunities',
                      'ROI calculation templates and cost-benefit analysis tools',
                      'Strategic prioritization matrix for implementation roadmap',
                      'Stakeholder alignment and executive buy-in strategies',
                    ],
                  },
                  {
                    module: 'Module 2: Client Intake & Onboarding',
                    items: [
                      '15+ workflow templates for automated client intake',
                      'Document collection and e-signature automation',
                      'Client portal setup and communication workflows',
                      'CRM integration guides (Salesforce, HubSpot, Clio)',
                    ],
                  },
                  {
                    module: 'Module 3: Document & Case Management',
                    items: [
                      'Automated document generation templates',
                      'Case management workflow automation',
                      'Deadline tracking and calendar management systems',
                      'Template library for common legal documents',
                    ],
                  },
                  {
                    module: 'Module 4: Communication & Collaboration',
                    items: [
                      'Email automation and response templates',
                      'Client update and status communication workflows',
                      'Internal team collaboration automation',
                      'Meeting scheduling and calendar coordination',
                    ],
                  },
                  {
                    module: 'Module 5: Implementation & Scale',
                    items: [
                      'Step-by-step implementation guide',
                      'Team training and onboarding resources',
                      'Measuring success: KPIs and metrics dashboard',
                      'Scaling automation across practice areas',
                    ],
                  },
                ].map((module, index) => (
                  <div key={index} className="pb-6 border-b border-dark-border last:border-b-0">
                    <h4 className="text-xl text-accent-blue font-semibold mb-4">{module.module}</h4>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {module.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start">
                          <CheckCircle2 className="w-5 h-5 text-accent-teal mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-dark-text-secondary text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-dark-elevated-200 rounded-lg">
                <h4 className="text-lg text-dark-text-primary font-semibold mb-3">Bonus Resources</h4>
                <ul className="space-y-2">
                  {[
                    'Private community access for ongoing support',
                    'Monthly office hours and Q&A sessions',
                    'Vendor evaluation scorecards',
                    'Implementation checklist and project plan templates',
                    'Lifetime updates as automation technology evolves',
                  ].map((bonus, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent-blue mr-2 mt-0.5 flex-shrink-0" />
                      <span className="text-dark-text-secondary text-sm">{bonus}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Who It's For */}
          <div className="relative mb-12">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12">
              <h3 className="text-2xl text-dark-text-primary mb-6">Who This Is For</h3>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: 'Law Firm Partners',
                    desc: 'Looking to scale operations without proportional headcount growth',
                  },
                  {
                    title: 'Managing Attorneys',
                    desc: 'Seeking to improve efficiency and reduce administrative burden on legal staff',
                  },
                  {
                    title: 'Legal Operations Leaders',
                    desc: 'Tasked with digital transformation and process improvement initiatives',
                  },
                ].map((persona, index) => (
                  <div key={index} className="text-center p-6 bg-dark-surface-300 rounded-lg">
                    <h4 className="text-lg text-accent-blue font-semibold mb-2">{persona.title}</h4>
                    <p className="text-dark-text-tertiary text-sm">{persona.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Purchase CTA */}
      <section id="purchase" className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 to-transparent"></div>
        <div className="container-custom max-w-4xl relative z-10">
          <div className="text-center">
            <div className="inline-block relative">
              <GlowingEffect
                spread={40}
                proximity={64}
                inactiveZone={0.01}
                borderWidth={3}
                disabled={false}
              />
              <div className="card p-8 md:p-12">
                <h2 className="mb-6">Ready to Transform Your Firm?</h2>
                <div className="mb-6">
                  <div className="text-5xl font-bold text-gradient mb-2">$99</div>
                  <p className="text-dark-text-tertiary">One-time payment • Lifetime access</p>
                </div>
                <button className="btn-primary text-lg px-12 py-4 shadow-elevation-4 inline-flex items-center mb-4">
                  Get the Playbook Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <p className="text-dark-text-tertiary text-sm">30-day money-back guarantee</p>

                <div className="mt-8 pt-8 border-t border-dark-border">
                  <h4 className="text-lg text-dark-text-primary font-semibold mb-4">What You Get:</h4>
                  <div className="grid md:grid-cols-2 gap-3 text-left">
                    {[
                      '50+ automation workflow templates',
                      'Integration setup guides',
                      'ROI calculator and planning tools',
                      'Private community access',
                      'Monthly office hours & Q&A',
                      'Lifetime updates',
                    ].map((item, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-accent-blue mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-dark-text-secondary text-sm">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default LawFirmAutomation;
