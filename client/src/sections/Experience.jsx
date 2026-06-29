import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCalendar, FiMapPin, FiAward, FiBookOpen, FiTarget } from 'react-icons/fi';
import { FaGraduationCap, FaBriefcase, FaCertificate } from 'react-icons/fa';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../utils/animations';
import { experienceData } from '../data/portfolioData';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const { education, experience, certifications } = experienceData;

  const TimelineItem = ({ item, index, isLeft }) => (
    <motion.div
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={isLeft ? fadeInLeft : fadeInRight}
      className={`flex items-center gap-4 ${isLeft ? 'md:flex-row-reverse md:text-right' : ''}`}
    >
      {/* Content */}
      <div className="flex-1">
        <motion.div
          whileHover={{ y: -5 }}
          className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-lg
            border border-gray-100 dark:border-gray-800 card-hover"
        >
          {/* Header */}
          <div className={`flex items-start gap-4 mb-4 ${isLeft ? 'md:flex-row-reverse' : ''}`}>
            <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} flex-shrink-0`}>
              <item.icon className="text-2xl text-white" />
            </div>
            <div className={isLeft ? 'md:text-right' : ''}>
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text">
                {item.title}
              </h3>
              <p className="text-primary font-medium">
                {item.institution || item.company}
              </p>
            </div>
          </div>

          {/* Meta Info */}
          <div className={`flex flex-wrap gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400
            ${isLeft ? 'md:justify-end' : ''}`}>
            <span className="flex items-center gap-1">
              <FiCalendar />
              {item.period}
            </span>
            <span className="flex items-center gap-1">
              <FiMapPin />
              {item.location}
            </span>
          </div>

          {/* Description */}
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {item.description}
          </p>

          {/* Achievements/Responsibilities */}
          {(item.achievements || item.responsibilities) && (
            <div className={`space-y-2 ${isLeft ? 'md:text-right' : ''}`}>
              {(item.achievements || item.responsibilities).map((point, idx) => (
                <div
                  key={idx}
                  className={`flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400
                    ${isLeft ? 'md:flex-row-reverse' : ''}`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {point}
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Timeline Node (visible only on desktop) */}
      <div className="hidden md:flex flex-col items-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : { scale: 0 }}
          transition={{ delay: index * 0.2 }}
          className="w-4 h-4 rounded-full bg-gradient-to-r from-primary to-secondary"
        />
      </div>

      {/* Spacer for opposite side */}
      <div className="hidden md:block flex-1" />
    </motion.div>
  );

  return (
    <section
      id="experience"
      ref={ref}
      className="section-padding bg-light-bg dark:bg-dark-bg relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 left-0 w-72 h-72 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Title */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-lg">My Journey</span>
          <h2 className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mt-2">
            Experience & Education
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Education Column */}
          <div>
            <motion.h3
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={fadeInUp}
              className="text-2xl font-bold text-light-text dark:text-dark-text mb-8 
                flex items-center gap-3"
            >
              <FaGraduationCap className="text-primary" />
              Education
            </motion.h3>

            {/* Timeline Line */}
            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b 
                from-primary via-secondary to-accent hidden md:block" />
              
              <motion.div
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={staggerContainer}
                className="space-y-8"
              >
                {education.map((item, index) => (
                  <motion.div
                    key={item.title}
                    variants={fadeInUp}
                    className="relative pl-0 md:pl-16"
                  >
                    {/* Timeline Dot */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : { scale: 0 }}
                      transition={{ delay: index * 0.2 }}
                      className="absolute left-4 top-6 w-4 h-4 rounded-full 
                        bg-gradient-to-r from-primary to-secondary hidden md:block
                        ring-4 ring-light-bg dark:ring-dark-bg"
                    />

                    <motion.div
                      whileHover={{ y: -5 }}
                      className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-lg
                        border border-gray-100 dark:border-gray-800 card-hover"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color}`}>
                          <item.icon className="text-2xl text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-bold text-light-text dark:text-dark-text">
                            {item.title}
                          </h4>
                          <p className="text-primary font-medium">{item.institution}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <FiCalendar />
                          {item.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <FiMapPin />
                          {item.location}
                        </span>
                      </div>

                      <p className="text-gray-600 dark:text-gray-400 mb-4">{item.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {item.achievements.map((achievement, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-full bg-primary/10 text-primary 
                              text-sm font-medium"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>

                      {item.majorProject && (
                        <div className="mt-4 rounded-xl border border-primary/10 bg-primary/5 p-4">
                          <p className="text-sm font-semibold text-light-text dark:text-dark-text">Major Project</p>
                          <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{item.majorProject}</p>
                        </div>
                      )}

                      {item.activities && item.activities.length > 0 && (
                        <div className="mt-4">
                          <p className="text-sm font-semibold text-light-text dark:text-dark-text">Activities</p>
                          <ul className="mt-2 space-y-2">
                            {item.activities.map((activity, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                                <span>{activity}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Experience & Certifications Column */}
          <div className="space-y-12">
            {/* Experience */}
            <div>
              <motion.h3
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={fadeInUp}
                className="text-2xl font-bold text-light-text dark:text-dark-text mb-8 
                  flex items-center gap-3"
              >
                <FaBriefcase className="text-primary" />
                Experience
              </motion.h3>

              <motion.div
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={staggerContainer}
                className="space-y-6"
              >
                {experience.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={fadeInUp}
                    whileHover={{ y: -5 }}
                    className="bg-white dark:bg-dark-surface rounded-2xl p-6 shadow-lg
                      border border-gray-100 dark:border-gray-800 card-hover"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color}`}>
                        <item.icon className="text-2xl text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-light-text dark:text-dark-text">
                          {item.title}
                        </h4>
                        <p className="text-primary font-medium">{item.company}</p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <FiCalendar />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiMapPin />
                        {item.location}
                      </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 mb-4">{item.description}</p>

                    <div className="space-y-2">
                      {item.responsibilities.map((resp, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>

                    {item.achievements && item.achievements.length > 0 && (
                      <div className="mt-4 rounded-xl border border-primary/10 bg-primary/5 p-4">
                        <p className="text-sm font-semibold text-light-text dark:text-dark-text">Key Achievements</p>
                        <ul className="mt-2 space-y-2">
                          {item.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 flex-shrink-0" />
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {item.technologies && item.technologies.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm font-semibold text-light-text dark:text-dark-text">Technologies Used</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {item.technologies.map((tech, idx) => (
                            <span key={idx} className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600 dark:bg-dark-bg dark:text-gray-400">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {item.impact && item.impact.length > 0 && (
                      <div className="mt-4">
                        <p className="text-sm font-semibold text-light-text dark:text-dark-text">Impact</p>
                        <ul className="mt-2 space-y-2">
                          {item.impact.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Certifications */}
            <div>
              <motion.h3
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={fadeInUp}
                className="text-2xl font-bold text-light-text dark:text-dark-text mb-8 
                  flex items-center gap-3"
              >
                <FiAward className="text-primary" />
                Certifications
              </motion.h3>

              <motion.div
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                variants={staggerContainer}
                className="grid gap-4"
              >
                {certifications.length > 0 ? (
                  certifications.map((cert) => (
                    <motion.div
                      key={cert.title}
                      variants={fadeInUp}
                      whileHover={{ x: 10 }}
                      className="flex items-center gap-4 p-4 bg-white dark:bg-dark-surface 
                        rounded-xl border border-gray-100 dark:border-gray-800
                        hover:border-primary/50 transition-colors duration-300"
                    >
                      <div className="p-2 rounded-lg bg-primary/10">
                        <cert.icon className="text-xl text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-light-text dark:text-dark-text">
                          {cert.title}
                        </h4>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {cert.issuer} • {cert.date}
                        </p>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
                    No Certifications Added Yet
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
