import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../utils/animations';
import { aboutData } from '../data/portfolioData';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const { sectionLabel, sectionTitle, summary, objective, intro, technicalFocus, strengths, softSkills, professionalInterests, coreExpertise, personalHighlights, currentCareerGoal, stats, image } = aboutData;

  return (
    <section
      id="about"
      ref={ref}
      className="section-padding bg-white dark:bg-dark-surface relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-lg">{sectionLabel}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mt-2">
            {sectionTitle}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={fadeInLeft}
            className="relative"
          >
            <div className="relative max-w-md mx-auto">
              <motion.div
                whileHover={{ rotate: 0 }}
                className="relative bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 
                  rounded-3xl p-8 transform rotate-3 transition-transform duration-500"
              >
                <div className="bg-white dark:bg-dark-bg rounded-2xl p-6 transform -rotate-3 transition-transform duration-500 hover:rotate-0 shadow-xl">
                  <div className="aspect-square rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center overflow-hidden border border-white/50 shadow-inner">
                    <img
                      src={image}
                      alt="Jay Naik"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-white/90 dark:bg-dark-bg/90 rounded-2xl shadow-xl p-4 border border-gray-100 dark:border-gray-800 backdrop-blur-md"
              >
                <div className="text-center">
                  <span className="text-3xl font-bold gradient-text">BE</span>
                  <p className="text-sm text-gray-600 dark:text-gray-400">IT Graduate</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
                transition={{ delay: 0.7 }}
                className="absolute -top-4 -left-4 bg-white/90 dark:bg-dark-bg/90 rounded-2xl shadow-xl p-4 border border-gray-100 dark:border-gray-800 backdrop-blur-md"
              >
                <span className="text-2xl">🎯</span>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="space-y-6"
          >
            {intro.map((paragraph, index) => (
              <motion.p
                key={index}
                variants={fadeInRight}
                className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed"
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div variants={fadeInUp} className="rounded-3xl border border-primary/10 bg-primary/5 p-6 shadow-lg shadow-primary/5">
              <p className="text-sm uppercase tracking-[0.2em] text-primary font-semibold mb-3">Career Objective</p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{summary}</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="rounded-3xl border border-secondary/10 bg-secondary/5 p-6 shadow-lg shadow-secondary/5">
              <p className="text-sm uppercase tracking-[0.2em] text-secondary font-semibold mb-3">Current Goal</p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{currentCareerGoal}</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="pt-4">
              <h3 className="text-xl font-semibold text-light-text dark:text-dark-text mb-4">Core Expertise</h3>
              <div className="flex flex-wrap gap-3">
                {coreExpertise.map((item, index) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
                    transition={{ delay: 0.05 * index }}
                    className="px-4 py-2 rounded-full bg-white dark:bg-dark-bg border border-gray-200 dark:border-gray-800 text-sm font-medium text-light-text dark:text-dark-text shadow-sm"
                  >
                    {item}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeInUp} className="pt-4">
              <h3 className="text-xl font-semibold text-light-text dark:text-dark-text mb-4">Strengths</h3>
              <div className="grid grid-cols-2 gap-3">
                {strengths.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ delay: 0.05 * index }}
                    className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-light-bg dark:bg-dark-bg p-4 text-sm text-gray-600 dark:text-gray-400"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              custom={index}
              whileHover={{ y: -10 }}
              className="bg-light-bg dark:bg-dark-bg rounded-2xl p-6 text-center
                border border-gray-100 dark:border-gray-800 card-hover"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br 
                from-primary to-secondary flex items-center justify-center">
                <stat.icon className="text-white text-2xl" />
              </div>
              <h3 className="text-3xl font-bold gradient-text mb-2">{stat.value}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
