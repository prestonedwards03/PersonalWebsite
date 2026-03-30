function Blog() {
  const posts = [
    {
      title: 'Building Autonomous Agents: Lessons from Production',
      date: 'March 2025',
      category: 'AI & Automation',
      excerpt: 'After deploying 50+ AI agents to production, here are the hard-earned lessons on what works, what doesn\'t, and the patterns that emerge.',
      readTime: '8 min read',
      featured: true,
    },
    {
      title: 'The Art of Technical Founding',
      date: 'February 2025',
      category: 'Startups',
      excerpt: 'What I learned as founding engineer at Hardline: architecting for uncertainty, building team culture, and making the right technical bets.',
      readTime: '6 min read',
      featured: true,
    },
    {
      title: 'From Idea to MVP in 30 Days',
      date: 'January 2025',
      category: 'Product',
      excerpt: 'A framework for rapid prototyping that I\'ve used to ship dozens of MVPs. Speed matters, but so does not cutting the wrong corners.',
      readTime: '5 min read',
      featured: false,
    },
    {
      title: 'Why Your Automation Strategy is Failing',
      date: 'December 2024',
      category: 'AI & Automation',
      excerpt: 'Most automation projects fail not because of technology, but because of process. Here\'s how to think differently about business automation.',
      readTime: '7 min read',
      featured: false,
    },
    {
      title: 'The Future of Software Engineering',
      date: 'November 2024',
      category: 'Technology',
      excerpt: 'AI won\'t replace engineers—it will amplify them. But the skillset required is evolving faster than most realize.',
      readTime: '6 min read',
      featured: false,
    },
    {
      title: 'Building in Public: 90-Day Experiment',
      date: 'October 2024',
      category: 'Startups',
      excerpt: 'What happened when I built an entire SaaS product in public, sharing every win, failure, and pivot along the way.',
      readTime: '9 min read',
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-blue/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">Thoughts & Insights</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed">
              Lessons from building products, shipping code, and navigating the intersection
              of technology and entrepreneurship.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="section-padding">
        <div className="container-custom max-w-6xl">
          <h2 className="mb-8">Featured</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {posts
              .filter(post => post.featured)
              .map((post, index) => (
                <article
                  key={index}
                  className="card card-hover p-8 group cursor-pointer"
                >
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 bg-accent-blue text-white rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                  </div>

                  <h3 className="text-2xl mb-3 text-dark-text-primary group-hover:text-gradient transition-all duration-300">
                    {post.title}
                  </h3>

                  <p className="text-dark-text-secondary mb-4 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-dark-text-tertiary">
                    <span>{post.date}</span>
                    <span>{post.readTime}</span>
                  </div>

                  <div className="mt-6 inline-flex items-center text-accent-blue hover:text-accent-teal transition-colors duration-300 font-semibold">
                    Read More
                    <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                    </svg>
                  </div>
                </article>
              ))}
          </div>

          {/* All Posts */}
          <h2 className="mb-8">All Posts</h2>
          <div className="space-y-6">
            {posts
              .filter(post => !post.featured)
              .map((post, index) => (
                <article
                  key={index}
                  className="card card-hover p-6 flex flex-col md:flex-row md:items-center md:justify-between group cursor-pointer"
                >
                  <div className="flex-1">
                    <div className="mb-2">
                      <span className="inline-block px-3 py-1 bg-dark-elevated-200 text-accent-teal rounded-full text-xs font-semibold">
                        {post.category}
                      </span>
                    </div>

                    <h3 className="text-xl mb-2 text-dark-text-primary group-hover:text-gradient transition-all duration-300">
                      {post.title}
                    </h3>

                    <p className="text-dark-text-tertiary text-sm mb-2">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-4 text-xs text-dark-text-tertiary">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <div className="mt-4 md:mt-0 md:ml-6">
                    <span className="inline-flex items-center text-accent-blue hover:text-accent-teal transition-colors duration-300 font-semibold text-sm">
                      Read
                      <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                        <path d="M9 5l7 7-7 7"></path>
                      </svg>
                    </span>
                  </div>
                </article>
              ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="section-padding bg-dark-surface-100">
        <div className="container-custom text-center">
          <h2 className="mb-6">Stay Updated</h2>
          <p className="text-xl text-dark-text-secondary mb-8 max-w-2xl mx-auto">
            Get notified when I publish new insights on building products, AI, and startups.
          </p>
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 bg-dark-surface-300 border border-dark-border rounded-lg text-dark-text-primary placeholder-dark-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent-blue"
            />
            <button className="btn-primary">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blog;
