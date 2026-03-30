import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AnimatedShaderBackground from '../components/AnimatedShaderBackground';
import GlowingEffect from '../components/GlowingEffect';
import { Card } from '../components/Card';
import { Spotlight } from '../components/Spotlight';
import { SplineScene } from '../components/SplineScene';

function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    { title: 'Web Development', icon: '🌐', desc: 'Modern, scalable websites and web applications' },
    { title: 'AI & Automation', icon: '🤖', desc: 'Intelligent systems that transform operations' },
    { title: 'Mobile Apps', icon: '📱', desc: 'Cross-platform mobile experiences' },
  ];

  const highlights = [
    { label: 'Years Experience', value: '8+' },
    { label: 'Projects Delivered', value: '100+' },
    { label: 'Technologies Mastered', value: '20+' },
    { label: 'Client Satisfaction', value: '100%' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with "Wow Moment" */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-dark-bg-primary">
        {/* Animated Shader Background */}
        <AnimatedShaderBackground />

        {/* Hero Content */}
        <div className={`relative z-10 w-full section-padding transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="container-custom max-w-7xl mx-auto">
            {/* Centered Badge */}
            <div className="text-center mb-12">
              <div className="inline-block px-6 py-2 bg-dark-surface-200 rounded-full border border-dark-border shadow-elevation-2">
                <span className="text-accent-blue font-semibold">✨ Available for New Projects</span>
              </div>
            </div>

            {/* Two Column Grid: Text Left, Image Right */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-12">
              {/* Left Column - Text Content */}
              <div className="text-center lg:text-left">
                <h1 className="mb-6 animate-fade-in">
                  Get Your Product Launched in <span className="text-gradient">Weeks, Not Months</span>
                </h1>

                <p className="text-xl md:text-2xl text-dark-text-secondary leading-relaxed">
                  Elite Software Engineering talent to help you tackle your most ambitious technology projects
                </p>
              </div>

              {/* Right Column - Image */}
              <div className="relative h-[350px] lg:h-[450px]">
                <div className="w-full h-full rounded-lg overflow-hidden">
                  <SplineScene
                    scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                    className="w-full h-full"
                  />
                </div>
              </div>
            </div>

            {/* Centered CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/projects"
                className="btn-primary shadow-elevation-3"
              >
                View My Work
              </Link>
              <Link
                to="/services"
                className="btn-secondary"
              >
                Explore Services
              </Link>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <svg className="w-6 h-6 text-accent-teal" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
            </svg>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-dark-bg-secondary section-padding border-y border-dark-border">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {highlights.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 bg-dark-surface-200 rounded-lg shadow-elevation-2 hover:shadow-elevation-3 transition-all duration-300"
              >
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">{stat.value}</div>
                <div className="text-dark-text-tertiary">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="section-padding bg-dark-bg-primary">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="mb-4">What I Deliver</h2>
            <p className="text-xl text-dark-text-secondary max-w-2xl mx-auto">
            The technical firepower to dominate your market. Every solution engineered 
            to amplify your strengths, accelerate your growth, and cement your competitive edge.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="relative h-full">
                <GlowingEffect
                  spread={40}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                  disabled={false}
                />
                <div className="card card-hover p-8 text-center group h-full flex flex-col">
                  <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl mb-3 text-dark-text-primary">{service.title}</h3>
                  <p className="text-dark-text-tertiary mb-6 flex-grow">{service.desc}</p>
                  <Link
                    to="/services"
                    className="text-accent-blue hover:text-accent-teal transition-colors duration-300 inline-flex items-center justify-center"
                  >
                    Learn More
                    <svg className="w-4 h-4 ml-2" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M9 5l7 7-7 7"></path>
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 to-transparent"></div>
        <div className="container-custom relative z-10 max-w-4xl">
          <div className="relative">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <Card className="w-full bg-black/95 relative overflow-hidden">
              <Spotlight
                className="-top-40 left-0 md:left-60 md:-top-20"
                fill="#64B5F6"
              />

              <div className="p-8 lg:p-12 relative z-10 text-center">
                <h2 className="text-3xl lg:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-dark-text-secondary mb-6">
                  Ready to Build Something Remarkable?
                </h2>
                <p className="text-lg lg:text-xl text-dark-text-secondary mb-8 max-w-2xl mx-auto">
                  Let's collaborate on solutions that don't just meet expectations—they redefine them.
                </p>
                <div>
                  <Link
                    to="/contact"
                    className="btn-primary text-lg px-8 py-4 shadow-elevation-4 inline-block"
                  >
                    Start a Conversation
                  </Link>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
