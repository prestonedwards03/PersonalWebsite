import { useState } from 'react';
import { Link } from 'react-router-dom';
import GlowingEffect from '../components/GlowingEffect';

function Projects() {
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      title: 'SmartRes.ai',
      category: 'AI/Automation',
      description: 'AI-powered restaurant reservation system that learns customer preferences and optimizes table management. Built with intelligent agent workflows.',
      tech: ['React', 'Node.js', 'OpenAI', 'PostgreSQL'],
      impact: '40% increase in booking efficiency, 25% reduction in no-shows',
      link: '#',
      featured: true,
    },
    {
      title: 'Agentzy',
      category: 'AI/Automation',
      description: 'Autonomous agent platform for business process automation. Orchestrates multi-agent workflows with natural language control.',
      tech: ['Python', 'LangChain', 'React', 'Redis'],
      impact: 'Automated 100+ business workflows, saving 1000+ hours monthly',
      link: '#',
      featured: true,
    },
    {
      title: 'Atlantic Automation Hub',
      category: 'Automation',
      description: 'Enterprise automation platform streamlining operations across sales, marketing, and customer success teams.',
      tech: ['TypeScript', 'Next.js', 'Prisma', 'AWS'],
      impact: '60% reduction in manual tasks, $500K annual cost savings',
      link: '#',
      featured: false,
    },
    {
      title: 'Yeezy Store Clone',
      category: 'Web Development',
      description: 'Pixel-perfect recreation of Yeezy e-commerce experience with advanced animations and micro-interactions.',
      tech: ['React', 'Framer Motion', 'Tailwind CSS', 'Stripe'],
      impact: 'Showcase of advanced frontend engineering and design systems',
      link: '#',
      featured: false,
    },
    {
      title: 'SKIMS Digital Experience',
      category: 'Web Development',
      description: 'High-performance e-commerce clone featuring advanced product visualization and seamless checkout flow.',
      tech: ['Next.js', 'Three.js', 'GraphQL', 'Shopify'],
      impact: 'Demonstrates mastery of 3D web experiences and performance optimization',
      link: '#',
      featured: false,
    },
    {
      title: 'Nike Campaign Platform',
      category: 'Web Development',
      description: 'Interactive storytelling platform inspired by Nike approach to digital campaigns and emotional design.',
      tech: ['React', 'GSAP', 'WebGL', 'Sanity CMS'],
      impact: 'Created immersive brand experiences with scroll-driven narratives',
      link: '#',
      featured: false,
    },
  ];

  const categories = ['all', 'AI/Automation', 'Automation', 'Web Development'];

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-teal/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">Projects That Transform</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed">
              Each project represents a challenge conquered, a system reimagined, or a new paradigm established.
              This is where ideas become impact.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="sticky top-[80px] z-40 bg-dark-surface-100 border-b border-dark-border shadow-elevation-2">
        <div className="container-custom py-6">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                  filter === category
                    ? 'bg-accent-blue text-white shadow-glow-blue'
                    : 'bg-dark-surface-300 text-dark-text-secondary hover:bg-dark-elevated-200 hover:text-accent-teal'
                }`}
              >
                {category === 'all' ? 'All Projects' : category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className={`relative ${project.featured ? 'md:col-span-2' : ''}`}
              >
                <GlowingEffect
                  spread={40}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                  disabled={false}
                />
                <div className="card card-hover group relative overflow-hidden h-full">
                  {project.featured && (
                    <div className="absolute top-4 right-4 bg-accent-purple text-white px-3 py-1 rounded-full text-sm font-semibold z-10">
                      Featured
                    </div>
                  )}

                  <div className="p-8">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-dark-elevated-200 text-accent-teal rounded-full text-sm font-semibold">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl mb-3 text-dark-text-primary group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </h3>

                  <p className="text-dark-text-secondary mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-dark-text-primary mb-2">Impact</h4>
                    <p className="text-dark-text-tertiary text-sm">{project.impact}</p>
                  </div>

                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-dark-surface-300 text-dark-text-tertiary rounded text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={project.link}
                    className="inline-flex items-center text-accent-blue hover:text-accent-teal transition-colors duration-300 font-semibold"
                  >
                    View Project
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                    </svg>
                  </a>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-dark-surface-100">
        <div className="container-custom text-center">
          <h2 className="mb-6">Let's Build Your Next Project</h2>
          <p className="text-xl text-dark-text-secondary mb-8 max-w-2xl mx-auto">
            Whether you need AI automation, web development, or mobile apps—let's create something that drives real results.
          </p>
          <Link to="/contact" className="btn-primary text-lg px-8 py-4">
            Start a Project
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Projects;
