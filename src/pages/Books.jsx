function Books() {
  const books = [
    {
      title: 'The Lean Startup',
      author: 'Eric Ries',
      category: 'Business & Startups',
      why: 'Shaped my approach to building products iteratively. The Build-Measure-Learn feedback loop is fundamental to how I approach software development.',
      rating: 5,
    },
    {
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      category: 'Engineering',
      why: 'The definitive guide to modern distributed systems. Essential reading for anyone building scalable applications.',
      rating: 5,
    },
    {
      title: 'Zero to One',
      author: 'Peter Thiel',
      category: 'Business & Startups',
      why: 'Challenges conventional thinking about innovation. The emphasis on creating monopolies through unique value resonates with my product philosophy.',
      rating: 5,
    },
    {
      title: 'Deep Work',
      author: 'Cal Newport',
      category: 'Productivity',
      why: 'Transformed how I structure my days. The ability to focus intensely is the superpower of the 21st century engineer.',
      rating: 5,
    },
    {
      title: 'The Innovator\'s Dilemma',
      author: 'Clayton Christensen',
      category: 'Business & Startups',
      why: 'Explains why great companies fail. Understanding disruptive innovation is critical for building products that last.',
      rating: 4,
    },
    {
      title: 'Atomic Habits',
      author: 'James Clear',
      category: 'Personal Development',
      why: 'Small changes compound into remarkable results. This book changed how I approach learning new technologies.',
      rating: 5,
    },
    {
      title: 'The Phoenix Project',
      author: 'Gene Kim',
      category: 'Engineering',
      why: 'DevOps principles told through an engaging story. Changed how I think about software delivery and organizational culture.',
      rating: 4,
    },
    {
      title: 'Thinking, Fast and Slow',
      author: 'Daniel Kahneman',
      category: 'Psychology',
      why: 'Understanding cognitive biases makes you a better engineer. Critical for building AI systems that actually help users.',
      rating: 5,
    },
  ];

  const categories = [...new Set(books.map(b => b.category))];

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-purple/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">Books That Shaped Me</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed">
              The ideas, frameworks, and mental models that influenced my thinking on technology,
              business, and life.
            </p>
          </div>
        </div>
      </section>

      {/* Books Grid */}
      <section className="section-padding">
        <div className="container-custom max-w-6xl">
          {categories.map((category) => (
            <div key={category} className="mb-16">
              <h2 className="text-2xl mb-8 text-accent-teal">{category}</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {books
                  .filter(book => book.category === category)
                  .map((book, index) => (
                    <div
                      key={index}
                      className="card card-hover p-6 group"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-dark-text-primary mb-1 group-hover:text-gradient transition-all duration-300">
                            {book.title}
                          </h3>
                          <p className="text-dark-text-tertiary">by {book.author}</p>
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <svg
                              key={i}
                              className={`w-5 h-5 ${
                                i < book.rating ? 'text-accent-blue' : 'text-dark-border'
                              }`}
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                          ))}
                        </div>
                      </div>

                      <div className="border-l-4 border-accent-blue pl-4">
                        <p className="text-dark-text-secondary italic leading-relaxed">
                          "{book.why}"
                        </p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reading Philosophy */}
      <section className="section-padding bg-dark-surface-100">
        <div className="container-custom max-w-4xl text-center">
          <h2 className="mb-6">My Reading Philosophy</h2>
          <p className="text-xl text-dark-text-secondary leading-relaxed mb-8">
            I read to challenge my assumptions, expand my mental models, and stay intellectually
            curious. Every book is a conversation with some of the brightest minds across time.
          </p>
          <p className="text-dark-text-tertiary">
            Currently reading: <span className="text-accent-blue font-semibold">Staff Engineer by Will Larson</span>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Books;
