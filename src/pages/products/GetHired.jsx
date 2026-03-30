import { Link } from 'react-router-dom';
import { Target, ArrowRight, ArrowLeft } from 'lucide-react';
import GlowingEffect from '../../components/GlowingEffect';

function GetHired() {
  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Breadcrumb Navigation */}
      <section className="py-6 bg-dark-surface-100 border-b border-dark-border">
        <div className="container-custom">
          <Link
            to="/courses"
            className="inline-flex items-center text-accent-purple hover:text-accent-blue transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Courses
          </Link>
        </div>
      </section>

      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-purple/10 to-transparent"></div>
        <div className="container-custom max-w-6xl relative z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-lg bg-dark-surface-300 text-accent-purple mb-6">
              <Target size={40} />
            </div>
            <h1 className="mb-4">Get Hired as a Software Engineer</h1>
            <p className="text-2xl md:text-3xl text-accent-purple font-semibold mb-6">
              Land Your Dream Dev Job in 90 Days or Less
            </p>
            <p className="text-xl text-dark-text-secondary leading-relaxed max-w-3xl mx-auto mb-8">
              The exact system I used to go from teaching high school to software engineer at enterprise companies. No CS degree required
            </p>
          </div>
        </div>
      </section>

      {/* Placeholder Content */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="relative">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12 text-center">
              <h2 className="mb-6">Playbook Details Coming Soon</h2>
              <p className="text-dark-text-secondary text-lg mb-8 leading-relaxed">
                We're finalizing this comprehensive job search system that helped me land roles at enterprise companies.
                Join the waitlist to be notified when it launches and get exclusive early access.
              </p>
              <button className="btn-primary text-lg px-12 py-4 shadow-elevation-4 inline-flex items-center">
                Join Waitlist
                <ArrowRight className="ml-2 w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default GetHired;
