import { Link } from 'react-router-dom';
import { useState } from 'react';
import ImageTiles from '../components/ImageTiles';
import CityGalleryModal from '../components/CityGalleryModal';
import GlowingEffect from '../components/GlowingEffect';
import { cityGalleries } from '../data/cityGalleries';
import sphinxImg from '../assets/MyStory/sphinx.jpeg';
import img3552 from '../assets/MyStory/IMG_3552.jpeg';
import img8031 from '../assets/MyStory/IMG_8031.jpeg';

function About() {
  const [selectedCity, setSelectedCity] = useState(null);
  const interests = [
    { name: 'Flag Football', icon: '🏈', desc: 'Competitive strategy and teamwork' },
    { name: 'Chess', icon: '♟️', desc: 'Strategic thinking and pattern recognition' },
    { name: 'Hyrox Training', icon: '💪', desc: 'Endurance and mental resilience' },
  ];

  const places = [
    { city: 'Los Angeles', country: 'California', years: '2023-Present' },
    { city: 'San Francisco', country: 'California', years: '2022-2023' },
    { city: 'Houston', country: 'Texas', years: '2017-2022' },
    { city: 'New Orleans', country: 'Louisiana', years: '2013-2017' },
  ];

  const experiences = [
    {
      company: 'Hardline',
      url: 'https://www.hardlineapp.com',
      role: 'Founding Engineer',
      period: '2025 - Present',
      location: 'Los Angeles, CA',
      description: 'Second engineering hire, building the foundation of a construction management platform from 0 to 1.',
      achievements: [
        'Architected and built full-stack mobile application from ground zero as founding engineer for AI-powered voice orchestration platform, enabling construction teams to transform verbal conversations into automated documentation, punchlists, and daily logs without typing',
        'Engineered real-time speech-to-text pipeline with bilingual NLP capabilities (English/Spanish) to process jobsite conversations, implementing AI agent orchestration that automatically generates timestamped documentation and syncs data across team systems',
        'Developed voice-first mobile architecture for iOS and Android that reduced documentation time from 30+ minutes to under 60 seconds per interaction, eliminating friction for non-technical field workers with zero onboarding required',
        'Drove technical due diligence and product demonstrations for $2M pre-seed funding round, articulating complex AI/ML architecture and go-to-market technical strategy to venture capital investors and construction industry stakeholders',
        'Pioneered industry-specific AI application that addresses $1.5B+ construction documentation pain point, translating domain expertise into technical requirements and building MVP that achieved product-market fit with first field users reporting immediate workflow transformation',
      ],
      tech: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker'],
    },
    {
      company: 'Lumen Technologies',
      url: 'https://www.lumen.com/en-us/home.html',
      role: 'AI Agent Developer',
      period: '2023 - 2025',
      location: 'Los Angeles, CA',
      description: 'Leading the development of intelligent agentic systems that autonomously manage network infrastructure and customer support workflows.',
      achievements: [
        'Architected and deployed enterprise AI agent ecosystem using Microsoft Copilot Studio and Azure AI Foundry, enabling internal stakeholders across Customer Experience organization to automate complex business processes and query enterprise data using natural language, reducing manual workflow time by 70%',
        'Developed customer-facing AI solution for Lumen\'s Customer Advisory Board, creating specialized agents that help enterprise clients like the Tampa Bay Buccaneers optimize Lumen products for Smart Stadium implementations and real-time venue operations',
        'Designed and implemented BucVision AI agent - a conversational assistant that helps the Tampa Bay Buccaneers leverage Lumen\'s edge compute and analytics platform to deliver hyper-personalized fan experiences, optimize venue operations, and drive revenue through AI-powered recommendations',
        'Partnered with Palantir team to master Foundry platform and Ontology architecture, translating complex customer and operational data into machine-readable ontological models that enabled enterprise-wide AI agent deployment and natural language data access across Customer Experience organization',
      ],
      tech: ['Python', 'LangChain', 'React', 'Kubernetes', 'Redis', 'OpenAI API'],
    },
    {
      company: 'Agentzy',
      url: 'https://agentzy.co',
      role: 'CEO and Principal Consultant',
      period: '2019 - Present',
      location: 'Los Angeles, CA',
      description: 'Developed custom automation solutions for enterprise clients, focusing on sales and marketing workflows.',
      achievements: [
        'Created no-code automation platform serving 200+ business users',
        'Automated lead qualification pipeline processing 50K leads monthly',
        'Built custom Salesforce integrations reducing manual data entry by 90%',
        'Designed webhook orchestration system for cross-platform automation',
      ],
      tech: ['Python', 'JavaScript', 'Zapier', 'Salesforce', 'HubSpot', 'REST APIs'],
    },
  ];

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-purple/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">Who I Am</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed">
            I'm obsessed with becoming the best version of myself—fueled by those who've achieved greatness and willing to pay any price to get there.
            </p>
          </div>
        </div>
      </section>

      {/* Image Tiles */}
      <section className="py-12 bg-dark-bg-primary">
        <div className="flex justify-center">
          <ImageTiles
            leftImage={sphinxImg}
            middleImage={img3552}
            rightImage={img8031}
          />
        </div>
      </section>

      {/* Main Story */}
      <section className="section-padding">
        <div className="container-custom max-w-4xl">
          <div className="relative mb-12">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12">
              <h2 className="mb-6 text-dark-text-primary">My Story</h2>
              <div className="space-y-4 text-dark-text-secondary leading-relaxed">
              <p>
                I consider myself a modern technologist with a passion for problem-solving, strategic thinking, and complex challenges. Software development allows me to combine all three of these interests, and I'm deeply committed to my craft. I find great fulfillment in helping others bring their visions to life through technology.
              </p>
              <p>
                Outside of work, I enjoy traveling, staying active through fitness and sports, and spending time at the beach.
              </p>
              <p>
                I'm a firm believer in goal-setting and building intentional routines that support my aspirations. I view adversity as an opportunity for growth and strive to treat everyone with respect and kindness. Meditation and holistic wellness practices have been instrumental in helping me navigate challenges and achieve my goals.
              </p>
              <p>
                I'm also drawn to hermetic philosophy and the wisdom of Ancient Egypt.
              </p>
              <p>
                I attended Xavier University of Louisiana, where I studied Biology on a pre-medical track. During my senior year, I realized medicine wasn't the right path for me, though I wasn't certain what direction to take next. A video by Michio Kaku about the future of artificial intelligence sparked my curiosity and opened new possibilities.
              </p>
              <p>
                After graduation, I began my career teaching high school Biology and Chemistry. However, this position ended abruptly when I was asked to resign following a personal incident—a difficult experience at 22 as I worked to determine my next steps. Fortunately, Steve Bain offered me an opportunity at his law firm, Bain & Barkley. While working there, I enrolled in a coding bootcamp, which proved to be a transformative decision that set me on my current career path.
              </p>
              <p>
                In 2023, I relocated to Los Angeles, a city I've come to love for its climate, vibrant culture, and lifestyle. From stunning architecture and scenery to exceptional dining and breathtaking sunsets, Los Angeles offers an inspiring and dynamic environment.
              </p>
            </div>
            </div>
          </div>

          {/* Interests */}
          <div className="mb-12">
            <h2 className="mb-8 text-center">Beyond the Code</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {interests.map((interest, index) => (
                <div key={index} className="relative">
                  <GlowingEffect
                    spread={40}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                    disabled={false}
                  />
                  <div className="card card-hover p-6 text-center group h-full">
                    <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                      {interest.icon}
                    </div>
                    <h3 className="text-xl mb-2 text-dark-text-primary">{interest.name}</h3>
                    <p className="text-dark-text-tertiary">{interest.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Places Lived */}
          <div className="relative">
            <GlowingEffect
              spread={40}
              proximity={64}
              inactiveZone={0.01}
              borderWidth={3}
              disabled={false}
            />
            <div className="card p-8 md:p-12">
              <h2 className="mb-8 text-dark-text-primary">Places I've Called Home 📍</h2>
              <p className="text-dark-text-tertiary mb-6 text-center">Click on any city to explore photos and memories</p>
              <div className="space-y-6">
                {places.map((place, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-dark-surface-300 rounded-lg hover:bg-dark-elevated-200 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:shadow-elevation-3"
                    onClick={() => setSelectedCity(place.city)}
                  >
                    <div>
                      <h3 className="text-xl text-dark-text-primary">{place.city}</h3>
                      <p className="text-dark-text-tertiary">{place.country}</p>
                    </div>
                    <div className="text-accent-blue font-semibold">{place.years}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="section-padding">
        <div className="container-custom max-w-5xl">
          <h2 className="mb-12 text-center">Professional Experience</h2>
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                <GlowingEffect
                  spread={40}
                  proximity={64}
                  inactiveZone={0.01}
                  borderWidth={3}
                  disabled={false}
                />
                <div className="card p-8 md:p-10 hover:shadow-elevation-4 transition-all duration-500 group">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h2 className="text-3xl text-dark-text-primary mb-2 transition-all duration-300">
                      <a
                        href={exp.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gradient transition-all duration-300"
                      >
                        {exp.company}
                      </a>
                    </h2>
                    <h3 className="text-xl text-accent-teal mb-2">{exp.role}</h3>
                    <p className="text-dark-text-tertiary">{exp.location}</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="inline-block px-4 py-2 bg-dark-elevated-200 text-accent-blue rounded-lg font-semibold">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <p className="text-dark-text-secondary mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-dark-text-primary mb-4">Key Achievements</h4>
                  <ul className="space-y-3">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start">
                        <svg className="w-5 h-5 text-accent-blue mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-dark-text-tertiary">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-dark-text-primary mb-3">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-dark-surface-300 text-dark-text-tertiary rounded text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* City Gallery Modal */}
      <CityGalleryModal
        isOpen={selectedCity !== null}
        onClose={() => setSelectedCity(null)}
        city={selectedCity}
        galleryData={selectedCity ? cityGalleries[selectedCity] : []}
      />
    </div>
  );
}

export default About;
