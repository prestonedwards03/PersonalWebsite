import { Link } from 'react-router-dom';
import { Code, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import GlowingEffect from '../../components/GlowingEffect';

function LearnToCode() {
  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Breadcrumb Navigation */}
      <section className="py-6 bg-dark-surface-100 border-b border-dark-border">
        <div className="container-custom">
          <Link
            to="/courses"
            className="inline-flex items-center text-accent-teal hover:text-accent-blue transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Link>
        </div>
      </section>

      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-teal/10 to-transparent"></div>
        <div className="container-custom max-w-6xl relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-lg bg-dark-surface-300 text-accent-teal mb-6">
              <Code size={40} />
            </div>
            <h1 className="mb-4">Learn to Code</h1>
            <p className="text-2xl md:text-3xl text-accent-teal font-semibold mb-6">
              Job-Ready Full-Stack Developer in 12 Weeks
            </p>
            <p className="text-xl text-dark-text-secondary leading-relaxed max-w-3xl mx-auto mb-8">
              A self-paced online course that'll teach you how to write code and build actual applications from scratch. Whether you want to build that app idea you've been thinking about or land a full-time job as a software engineer, this course gives you the foundational knowledge to make it happen.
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
                Start Learning - $99
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* My Story */}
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
            <div className="card p-8 md:p-12 bg-gradient-to-br from-accent-teal/10 to-dark-surface-200">
              <h2 className="text-2xl md:text-3xl text-dark-text-primary mb-6">Here's the thing:</h2>
              <p className="text-lg text-dark-text-secondary leading-relaxed mb-4">
                Coding literally changed my life. I went from living with my parents to living my dream life—all because I learned how to code during a 6-month bootcamp.
              </p>
              <p className="text-lg text-accent-teal font-semibold">
                And I'm not special. If I can do it, you absolutely can too.
              </p>
            </div>
          </div>

          {/* The Problem */}
          <div className="relative mb-12">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12">
              <h3 className="text-2xl text-dark-text-primary mb-6">The problem with most bootcamps?</h3>
              <p className="text-dark-text-secondary leading-relaxed mb-4">
                They're crazy expensive (we're talking <span className="text-red-400 font-semibold">$10K-$20K+</span>) and they teach a bunch of outdated tech that honestly just makes it harder to focus on what actually matters.
              </p>
              <p className="text-dark-text-secondary leading-relaxed">
                I created this course to cut through all that noise and teach you what you really need to know, <span className="text-accent-teal font-semibold">without the insane price tag or the fluff</span>.
              </p>
            </div>
          </div>

          {/* What You'll Get */}
          <div className="relative mb-12">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12">
              <h3 className="text-2xl text-dark-text-primary mb-8">What you'll get:</h3>

              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'A clear path from zero experience to building real applications',
                    desc: 'No prior coding knowledge required. Start from the basics and progressively build your skills with hands-on projects.',
                  },
                  {
                    title: 'The core programming skills that\'ll help you think like a developer',
                    desc: 'Learn problem-solving, debugging, and architectural thinking—the skills that separate good developers from great ones.',
                  },
                  {
                    title: 'Modern, relevant technologies that companies actually use',
                    desc: 'React, Node.js, PostgreSQL, Git, and deployment tools. The stack that gets you hired in 2025.',
                  },
                  {
                    title: 'The foundation to either build your own projects or get hired',
                    desc: 'Whether you want to launch your own startup or join a tech company, you\'ll have the skills to make it happen.',
                  },
                ].map((item, index) => (
                  <div key={index} className="p-6 bg-dark-surface-300 rounded-lg">
                    <div className="flex items-start mb-3">
                      <CheckCircle2 className="w-6 h-6 text-accent-teal mr-3 mt-0.5 flex-shrink-0" />
                      <h4 className="text-lg text-accent-teal font-semibold">{item.title}</h4>
                    </div>
                    <p className="text-dark-text-tertiary text-sm pl-9">{item.desc}</p>
                  </div>
                ))}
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
            <div className="card p-8 md:p-12 text-center">
              <h3 className="text-2xl text-dark-text-primary mb-6">This course is for anyone who's ready to learn</h3>
              <p className="text-lg text-dark-text-secondary leading-relaxed mb-4">
                This course is for anyone who's ready to learn an incredibly powerful skill that can open up so many doors.
              </p>
              <p className="text-xl text-accent-teal font-semibold">
                Learn at your own pace, skip the debt, and start building the future you want.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Purchase CTA */}
      <section id="purchase" className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-teal/10 to-transparent"></div>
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
                <h2 className="mb-6">Ready to Start Your Coding Journey?</h2>
                <div className="mb-6">
                  <div className="text-5xl font-bold text-gradient mb-2">$99</div>
                  <p className="text-dark-text-tertiary">One-time payment • Lifetime access</p>
                </div>
                <button className="btn-primary text-lg px-12 py-4 shadow-elevation-4 inline-flex items-center mb-4">
                  Start Learning Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </button>
                <p className="text-dark-text-tertiary text-sm">30-day money-back guarantee</p>

                <div className="mt-8 pt-8 border-t border-dark-border">
                  <h4 className="text-lg text-dark-text-primary font-semibold mb-4">What You Get:</h4>
                  <div className="grid md:grid-cols-2 gap-3 text-left">
                    {[
                      'Self-paced video lessons',
                      'Hands-on coding projects',
                      'Modern tech stack training',
                      'Career guidance & resources',
                      'Community support',
                      'Lifetime updates',
                    ].map((item, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-accent-teal mr-2 mt-0.5 flex-shrink-0" />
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

export default LearnToCode;
