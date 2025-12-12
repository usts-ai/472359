import React from 'react';
import { motion } from 'framer-motion';

const Locations: React.FC = () => {
  const locations = [
    {
      city: 'Paris',
      districts: ['1er arrondissement', '2e arrondissement', '3e arrondissement', '4e arrondissement'],
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    },
    {
      city: 'Lyon',
      districts: ['Lyon 1er', 'Lyon 2e', 'Lyon 3e', 'Lyon 4e'],
      image: 'https://images.unsplash.com/photo-1531928351158-2f736078e0a1?w=800&q=80',
    },
    {
      city: 'Marseille',
      districts: ['1er arrondissement', '2e arrondissement', '3e arrondissement', '6e arrondissement'],
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    },
    {
      city: 'Toulouse',
      districts: ['Centre-ville', 'Capitole', 'Saint-Cyprien', 'Carmes'],
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80',
    },
  ];

  return (
    <section
      id="zones"
      className="py-20 sm:py-24 bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Zones <span className="bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">d'Intervention</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Service à domicile disponible dans plusieurs villes et quartiers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {locations.map((location, index) => (
            <motion.div
              key={location.city}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-white/10 hover:border-amber-400/50 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={location.image}
                  alt={location.city}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent" />
                <h3 className="absolute bottom-6 left-6 text-3xl font-bold text-white">
                  {location.city}
                </h3>
              </div>
              <div className="p-6">
                <h4 className="text-lg font-semibold text-amber-400 mb-4">
                  Quartiers desservis :
                </h4>
                <div className="flex flex-wrap gap-2">
                  {location.districts.map((district) => (
                    <motion.span
                      key={district}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1 bg-white/10 text-white rounded-full text-sm hover:bg-amber-400/20 transition-colors"
                    >
                      {district}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 text-lg mb-6">
            Autres zones disponibles sur demande
          </p>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 bg-gradient-to-r from-amber-400 to-rose-400 text-black font-bold text-lg rounded-full shadow-lg hover:shadow-amber-400/50 transition-all duration-300"
          >
            Vérifier ma zone
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Locations;
