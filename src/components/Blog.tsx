import React from 'react';
import { motion } from 'framer-motion';

const Blog: React.FC = () => {
  const articles = [
    {
      title: 'Les tendances coiffure 2024',
      excerpt:
        'Découvrez les coupes et colorations qui marqueront cette année. Des styles modernes et audacieux pour tous.',
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80',
      date: '15 Janvier 2024',
      category: 'Tendances',
    },
    {
      title: 'Comment entretenir ses cheveux colorés',
      excerpt:
        'Conseils d\'expert pour préserver l\'éclat et la santé de vos cheveux après une coloration professionnelle.',
      image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80',
      date: '8 Janvier 2024',
      category: 'Conseils',
    },
    {
      title: 'Coiffure à domicile : avantages et conseils',
      excerpt:
        'Pourquoi choisir un service de coiffure à domicile ? Tous les avantages et comment bien préparer votre rendez-vous.',
      image: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=800&q=80',
      date: '2 Janvier 2024',
      category: 'Service',
    },
  ];

  return (
    <section
      id="blog"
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
            Notre <span className="bg-gradient-to-r from-amber-400 to-rose-400 bg-clip-text text-transparent">Blog</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Conseils, tendances et actualités de la coiffure
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <motion.article
              key={article.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl bg-gray-800/50 backdrop-blur-sm border border-white/10 hover:border-amber-400/50 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-amber-400/90 text-black text-sm font-semibold rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-400 text-sm mb-2">{article.date}</p>
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  {article.title}
                </h3>
                <p className="text-gray-400 leading-relaxed mb-4">
                  {article.excerpt}
                </p>
                <motion.a
                  href="#"
                  whileHover={{ x: 5 }}
                  className="inline-flex items-center text-amber-400 font-semibold group-hover:text-rose-400 transition-colors"
                >
                  Lire la suite
                  <svg
                    className="w-5 h-5 ml-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-8 py-4 border-2 border-white text-white font-bold text-lg rounded-full hover:bg-white hover:text-black transition-all duration-300"
          >
            Voir tous les articles
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Blog;
