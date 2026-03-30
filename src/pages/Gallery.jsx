import { useState } from 'react';
import { GlobeDemo } from '../components/GlobeDemo';

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Placeholder gallery items - replace with actual images
  const galleryItems = [
    { id: 1, category: 'cities', title: 'New York', location: 'Manhattan Skyline', image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800' },
    { id: 2, category: 'travel', title: 'Paris, France', location: 'Eiffel Tower at Sunset', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800' },
    { id: 3, category: 'cities', title: 'Los Angeles', location: 'City of Angels', image: 'https://images.unsplash.com/photo-1534190239940-9ba8944ea261?w=800' },
    { id: 4, category: 'cities', title: 'San Francisco', location: 'Golden Gate Bridge', image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=800' },
    { id: 5, category: 'cities', title: 'Houston, TX', location: 'Downtown Skyline', image: 'https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?w=800' },
    { id: 6, category: 'cities', title: 'New Orleans', location: 'French Quarter', image: 'https://images.unsplash.com/photo-1568849676085-51415703900f?w=800' },
    { id: 7, category: 'cities', title: 'Miami', location: 'South Beach', image: 'https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=800' },
    { id: 8, category: 'travel', title: 'Egypt', location: 'Pyramids of Giza', image: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=800' },
    { id: 9, category: 'travel', title: 'Greece', location: 'Santorini', image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800' },
  ];

  const categories = ['all', 'travel', 'cities'];

  const filteredItems = selectedCategory === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-dark-bg-primary">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-depth relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-accent-teal/10 to-transparent"></div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">Captured Moments</h1>
            <p className="text-xl text-dark-text-secondary leading-relaxed">
              Adventures, cities, and memories from around the world
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-20 z-40 bg-dark-surface-100 border-b border-dark-border shadow-elevation-2">
        <div className="container-custom py-6">
          <div className="flex justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 capitalize ${
                  selectedCategory === category
                    ? 'bg-accent-teal text-white shadow-glow-teal'
                    : 'bg-dark-surface-300 text-dark-text-secondary hover:bg-dark-elevated-200 hover:text-accent-teal'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="card card-hover overflow-hidden group cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg-primary via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-accent-teal text-sm">{item.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Globe */}
      <section className="section-padding bg-dark-surface-100">
        <div className="container-custom">
          <GlobeDemo />
        </div>
      </section>

    </div>
  );
}

export default Gallery;
