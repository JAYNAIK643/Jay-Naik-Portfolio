import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { FiGithub, FiExternalLink, FiFolder } from 'react-icons/fi';
import { SiMongodb, SiExpress, SiReact, SiNodedotjs, SiJavascript, SiTailwindcss, SiJsonwebtokens, SiDocker, SiKubernetes, SiNpm } from 'react-icons/si';
import { fadeInUp, staggerContainer } from '../utils/animations';
import { projectsData } from '../data/portfolioData';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredIndex, setHoveredIndex] = useState(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = gsap.utils.toArray('.project-card');

    gsap.set(cards, { autoAlpha: 0, y: 40 });

    cards.forEach((card, index) => {
      gsap.to(card, {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: index * 0.1,
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
          once: true,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const techIcons = {
    'MongoDB': SiMongodb,
    'Express': SiExpress,
    'React': SiReact,
    'Node.js': SiNodedotjs,
    'JavaScript': SiJavascript,
    'Tailwind CSS': SiTailwindcss,
    'JWT': SiJsonwebtokens,
    'Docker': SiDocker,
    'Kubernetes': SiKubernetes,
    'NPM': SiNpm,
  };

  const projects = projectsData;

  const ProjectCard = ({ project, index }) => {
    const isHovered = hoveredIndex === index;

    return (
      <motion.div
        className={`project-card group relative ${project.featured ? 'md:col-span-2' : ''}`}
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
      >
        <motion.div
          animate={{
            rotateX: isHovered ? 3 : 0,
            rotateY: isHovered ? -3 : 0,
          }}
          transition={{ duration: 0.35, ease: 'power2.out' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="h-full rounded-[32px] overflow-hidden border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_22px_80px_rgba(15,23,42,0.12)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_120px_rgba(59,130,246,0.18)]"
        >
          <div className={`relative h-48 overflow-hidden ${project.featured ? 'md:h-64' : ''}`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-90`} />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: isHovered ? 1.12 : 1 }}
                transition={{ duration: 0.35, ease: 'power2.out' }}
                className="text-white/80"
              >
                <FiFolder className="text-6xl" />
              </motion.div>
            </div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.25),_transparent_35%)]" />

            <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/90 bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
                {project.category}
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/90 bg-white/10 px-3 py-1 rounded-full backdrop-blur-sm border border-white/10">
                {project.status}
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-slate-950/40 flex items-center justify-center gap-4 opacity-0"
            >
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-white text-slate-900 shadow-lg shadow-slate-900/10 transition-all duration-300"
                aria-label="GitHub repository"
              >
                <FiGithub size={22} />
              </motion.a>
              {project.live ? (
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-white text-slate-900 shadow-lg shadow-slate-900/10 transition-all duration-300"
                  aria-label="Live demo"
                >
                  <FiExternalLink size={22} />
                </motion.a>
              ) : null}
            </motion.div>
          </div>

          <div className="p-6">
            <div className="mb-4 flex flex-wrap gap-3 items-center justify-between">
              <span className="text-sm font-semibold uppercase tracking-[0.28em] text-primary">
                {project.category}
              </span>
              <span className="text-sm rounded-full border border-white/20 bg-slate-950/10 px-3 py-1 text-slate-900 dark:bg-white/10 dark:text-white">
                {project.status}
              </span>
            </div>

            <h3 className="text-2xl font-bold text-light-text dark:text-dark-text mb-4">
              {project.title}
            </h3>

            <p className="text-gray-600 dark:text-gray-300 mb-5">{project.description}</p>

            <div className="mb-5 rounded-3xl border border-white/15 bg-white/20 p-4 text-sm text-gray-700 dark:bg-slate-950/30 dark:text-gray-300">
              <p className="font-semibold text-slate-900 dark:text-white mb-3">Role</p>
              <p>{project.role}</p>
            </div>

            <div className="mb-5 space-y-3">
              {project.keyFeatures.map((feature, featureIndex) => (
                <div key={featureIndex} className="flex gap-3 text-gray-600 dark:text-gray-300">
                  <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => {
                const Icon = techIcons[tech];
                return (
                  <motion.span
                    key={tech}
                    whileHover={{ y: -2, scale: 1.02 }}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-900/10 px-3 py-2 text-sm text-slate-900 dark:bg-white/10 dark:text-white transition-all duration-300"
                  >
                    {Icon && <Icon className="text-base text-primary" />}
                    {tech}
                  </motion.span>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-300"
              >
                GitHub
              </motion.a>
              {project.live ? (
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03 }}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-light-text dark:text-dark-text transition-all duration-300"
                >
                  Live Demo
                </motion.a>
              ) : (
                <span className="inline-flex items-center justify-center rounded-full border border-white/15 bg-slate-100/80 px-5 py-3 text-sm font-semibold text-slate-600 dark:bg-slate-900/60 dark:text-slate-300">
                  Live Demo Coming Soon
                </span>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <section
      id="projects"
      ref={ref}
      className="section-padding bg-light-bg dark:bg-dark-bg relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-lg">My Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mt-2">
            Project Showcase
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Projects built with modern web technologies, user-first design, and production-ready code.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/jaynaik"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-secondary/20 transition-all duration-300"
          >
            <FiGithub />
            View More on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
