import React from 'react';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const services = [
    {
      title: 'Coupe sur-mesure',
      description:
        'Coupes personnalisées adaptées à votre morphologie et à votre style de vie.',
      icon: '✂️',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
    },
    {
      title: 'Coloration professionnelle',
      description:
        'Techniques de coloration avancées pour un résultat naturel et éclatant.',
      icon: '🎨',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80',
    },
    {
      title: 'Mise en plis & Coiffage',
      description:
        'Coiffages élégants pour toutes occasions : mariages, événements, soirées.',
      icon: '💇',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80',
    },
    {
      title: 'Soins capillaires',
      description:
        'Traitements revitalisants pour cheveux abîmés, secs ou colorés.',
      icon: '✨',
      image: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=800&q=80',
    },
    {
      title: 'Brushing professionnel',
      description:
        'Brushing expert pour un volume et une brillance exceptionnels.',
      icon: '💨',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80',
    },
    {
      title: 'Conseil en image',
      description:
        'Accompagnement personnalisé pour trouver le style qui vous correspond.',
      icon: '👗',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <section
      id="services"
      className="py-20 sm:py-24 bg-gradient-to-b from-black via-gray-900 to-black"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">
            Nos <span className="bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Des prestations d'exception adaptées à vos besoins
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-white/10 hover:border-amber-400/50 transition-all duration-300"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-4 right-4 text-4xl">{service.icon}</div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-rose-400/0 to-amber-400/0 group-hover:from-amber-400/5 group-hover:via-rose-400/5 group-hover:to-amber-400/5 transition-all duration-300" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
