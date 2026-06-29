import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { fadeInUp, staggerContainer } from '../utils/animations';
import { skillsData } from '../data/portfolioData';

const Skills = () => {
  const { sectionLabel, sectionTitle, description, categories, mernStack } = skillsData;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const SkillBar = ({ skill, index }) => (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
      transition={{ delay: index * 0.1 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-3">
          <div
            className="p-2 rounded-lg transition-all duration-300 group-hover:scale-110"
            style={{ backgroundColor: `${skill.color}20` }}
          >
            <skill.icon
              className="text-xl transition-colors duration-300"
              style={{ color: skill.color }}
            />
          </div>
          <span className="font-medium text-light-text dark:text-dark-text">
            {skill.name}
          </span>
        </div>
        <span className="text-sm font-semibold text-gray-500 dark:text-gray-400">
          {skill.level}%
        </span>
      </div>

      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)`,
          }}
        />
      </div>
    </motion.div>
  );

  return (
    <section
      id="skills"
      ref={ref}
      className="section-padding bg-light-bg dark:bg-dark-bg relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-lg">{sectionLabel}</span>
          <h2 className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mt-2">
            {sectionTitle}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            {description}
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {categories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={fadeInUp}
              className="bg-white dark:bg-dark-surface rounded-2xl p-6 
                border border-gray-100 dark:border-gray-800 card-hover"
            >
              <h3 className="text-xl font-bold gradient-text mb-6 text-center">
                {category.title}
              </h3>
              <div className="space-y-5">
                {category.skills.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    skill={skill} 
                    index={categoryIndex * 5 + index} 
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* MERN Stack Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 
            rounded-3xl p-8 border border-primary/20"
        >
          <h3 className="text-2xl font-bold text-center text-light-text dark:text-dark-text mb-8">
            MERN Stack Specialist
          </h3>
          <div className="flex flex-wrap justify-center gap-8">
            {mernStack.map((tech, index) => (
              <motion.div
                key={tech.name}
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ delay: 0.7 + index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="flex flex-col items-center gap-3"
              >
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center bg-white dark:bg-dark-bg shadow-lg"
                  style={{ boxShadow: `0 10px 40px ${tech.color}30` }}
                >
                  <tech.icon className="text-4xl" style={{ color: tech.color }} />
                </div>
                <span className="font-medium text-light-text dark:text-dark-text">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
