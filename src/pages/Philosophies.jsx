import { Link } from 'react-router-dom';

function Philosophies() {
  const philosophies = [
    {
      title: 'Build for 10x, Launch for 1x',
      icon: '🚀',
      description: 'Architect systems that can scale 10x, but ship the minimal version that delivers value today. Over-engineering kills startups; under-architecting kills scale.',
      principle: 'Balance ambition with pragmatism.',
    },
    {
      title: 'Technology Serves Humans',
      icon: '🤝',
      description: 'Every line of code should make someone\'s life measurably better. If you can\'t articulate the human impact, you\'re building the wrong thing.',
      principle: 'Empathy drives great engineering.',
    },
    {
      title: 'Constraints Breed Creativity',
      icon: '💡',
      description: 'The best solutions emerge from tight constraints—limited time, budget, or resources. Constraints force clarity and eliminate analysis paralysis.',
      principle: 'Embrace limitations as features.',
    },
    {
      title: 'Systems Thinking Over Hero Engineering',
      icon: '⚙️',
      description: 'Great engineers design systems that work without them. Processes, documentation, and automation outlast individual brilliance.',
      principle: 'Make yourself dispensable.',
    },
    {
      title: 'Continuous Learning is Non-Negotiable',
      icon: '📚',
      description: 'Technology evolves exponentially. Spend 20% of your time learning, or risk spending 100% becoming obsolete.',
      principle: 'Invest in yourself relentlessly.',
    },
    {
      title: 'Shipping Beats Perfection',
      icon: '📦',
      description: 'Imperfect software in users\' hands teaches more than perfect software on your laptop. Iteration, not perfection, is the path forward.',
      principle: 'Learn through deployment.',
    },
    {
      title: 'Automate or Delegate',
      icon: '🤖',
      description: 'If you do it more than twice, automate it. If you can\'t automate it, delegate it. Your time is your most valuable resource.',
      principle: 'Leverage scales; manual effort doesn\'t.',
    },
    {
      title: 'Context Over Dogma',
      icon: '🎯',
      description: 'There are no universal "best practices"—only practices that work in specific contexts. Understand the trade-offs, then choose deliberately.',
      principle: 'Think critically, not tribally.',
    },
  ];

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-purple/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">Engineering Philosophies</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed">
              The principles that guide every decision, from architecture to team culture.
              These aren't rules—they're lenses for clearer thinking.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophies Grid */}
      <section className="section-padding">
        <div className="container-custom max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {philosophies.map((philosophy, index) => (
              <div
                key={index}
                className="card card-hover p-8 group"
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-5xl transform group-hover:scale-110 transition-transform duration-300">
                    {philosophy.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl text-dark-text-primary mb-2 group-hover:text-gradient transition-all duration-300">
                      {philosophy.title}
                    </h3>
                    <p className="text-accent-teal font-semibold italic">
                      "{philosophy.principle}"
                    </p>
                  </div>
                </div>

                <p className="text-dark-text-secondary leading-relaxed">
                  {philosophy.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Statement */}
      <section className="section-padding bg-dark-surface-100">
        <div className="container-custom max-w-4xl">
          <div className="card p-12 text-center">
            <h2 className="mb-6">The Meta-Philosophy</h2>
            <p className="text-xl text-dark-text-secondary leading-relaxed mb-6">
              Great engineering isn't about memorizing patterns or following frameworks blindly.
              It's about cultivating judgment—knowing when to break the rules, when to follow them,
              and why each decision matters.
            </p>
            <p className="text-lg text-dark-text-tertiary">
              These philosophies aren't dogma. They're starting points for deeper questions.
              Question everything, including these.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="mb-6">Let's Build with Intention</h2>
          <p className="text-xl text-dark-text-secondary mb-8 max-w-2xl mx-auto">
            Want to work with someone who thinks deeply about what we build and why? Let's talk.
          </p>
          <Link to="/contact" className="btn-primary text-lg px-8 py-4">
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Philosophies;
