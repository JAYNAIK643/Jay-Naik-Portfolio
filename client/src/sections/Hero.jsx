import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { FiDownload, FiArrowDown } from 'react-icons/fi';
import { FaLaptopCode, FaRocket, FaBolt, FaCode } from 'react-icons/fa';
import { SiReact, SiNodedotjs } from 'react-icons/si';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, floatAnimation } from '../utils/animations';
import { heroData, socialLinks } from '../data/portfolioData';

const Hero = () => {

  const heroAvatarRef = useRef(null);
  const avatarHeadRef = useRef(null);
  const leftPupilRef = useRef(null);
  const rightPupilRef = useRef(null);
  const pointerLineRef = useRef(null);
  const setAvatarTargetRef = useRef(() => {});
  const setPointerTargetRef = useRef(() => {});

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const head = avatarHeadRef.current;
    const leftPupil = leftPupilRef.current;
    const rightPupil = rightPupilRef.current;
    const pointer = pointerLineRef.current;

    if (!head || !leftPupil || !rightPupil) return;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const sectionTargets = {
      default: { head: 0, eyeX: 0, eyeY: 0 },
      about: { head: -5, eyeX: -4, eyeY: 0 },
      skills: { head: -4, eyeX: -3, eyeY: 1 },
      projects: { head: -3, eyeX: -2, eyeY: 2 },
      experience: { head: -2, eyeX: -1.5, eyeY: 1 },
      contact: { head: -1.5, eyeX: -1, eyeY: 1 },
    };

    const pointerToElement = (element) => {
      if (!pointer || !heroAvatarRef.current) return;
      if (!element) {
        pointer.classList.remove('active');
        return;
      }

      const fromRect = heroAvatarRef.current.getBoundingClientRect();
      const targetRect = element.getBoundingClientRect();
      const dx = targetRect.left + targetRect.width / 2 - (fromRect.left + fromRect.width / 2);
      const dy = targetRect.top + targetRect.height / 2 - (fromRect.top + fromRect.height / 2);
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      const distance = clamp(Math.hypot(dx, dy) - 24, 120, 280);

      pointer.style.width = `${distance}px`;
      pointer.style.transform = `rotate(${angle}deg)`;
      pointer.classList.add('active');
    };

    setPointerTargetRef.current = pointerToElement;

    const target = { head: 0, eyeX: 0, eyeY: 0 };
    let currentHead = 0;
    let currentEyeX = 0;
    let currentEyeY = 0;
    let raf = 0;

    const animateAvatar = () => {
      currentHead += (target.head - currentHead) * 0.1;
      currentEyeX += (target.eyeX - currentEyeX) * 0.14;
      currentEyeY += (target.eyeY - currentEyeY) * 0.14;

      head.style.transform = `rotate(${currentHead}deg)`;
      leftPupil.style.transform = `translate(${currentEyeX}px, ${currentEyeY}px)`;
      rightPupil.style.transform = `translate(${currentEyeX}px, ${currentEyeY}px)`;

      raf = requestAnimationFrame(animateAvatar);
    };

    const setAvatarTarget = (headAngle, eyeX, eyeY) => {
      target.head = clamp(headAngle, -8, 8);
      target.eyeX = clamp(eyeX, -7, 7);
      target.eyeY = clamp(eyeY, -6, 6);
    };

    setAvatarTargetRef.current = setAvatarTarget;

    const resetAvatar = () => {
      setAvatarTarget(sectionTargets.default.head, sectionTargets.default.eyeX, sectionTargets.default.eyeY);
      pointerToElement(null);
    };

    const handleMouseMove = (event) => {
      if (!heroAvatarRef.current) return;
      const rect = heroAvatarRef.current.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);

      setAvatarTarget(clamp(x * -6, -7, 7), clamp(x * 5, -6, 6), clamp(y * 3, -4, 4));
      pointerToElement(null);
    };

    const handleMouseLeave = () => resetAvatar();

    const createSectionHover = (sectionId) => () => {
      const targetData = sectionTargets[sectionId] || sectionTargets.default;
      setAvatarTarget(targetData.head, targetData.eyeX, targetData.eyeY);
      const targetElement = document.querySelector(`a[href="#${sectionId}"]`);
      if (targetElement) pointerToElement(targetElement);
    };

    const sectionIds = ['about', 'skills', 'projects', 'experience', 'contact'];
    const hoverListeners = [];
    sectionIds.forEach((sectionId) => {
      const link = document.querySelector(`a[href="#${sectionId}"]`);
      if (!link) return;
      const enter = createSectionHover(sectionId);
      link.addEventListener('mouseenter', enter);
      link.addEventListener('mouseleave', handleMouseLeave);
      hoverListeners.push({ link, enter });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const sectionId = entry.target.id;
        const targetData = sectionTargets[sectionId] || sectionTargets.default;
        setAvatarTarget(targetData.head, targetData.eyeX, targetData.eyeY);

        if (sectionId === 'projects') {
          const sectionEl = document.getElementById('projects');
          if (sectionEl) {
            pointerToElement(sectionEl);
            window.setTimeout(() => pointerToElement(null), 1400);
          }
        }
      });
    }, { threshold: 0.55 });

    sectionIds.forEach((sectionId) => {
      const section = document.getElementById(sectionId);
      if (section) observer.observe(section);
    });

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const initialTimeout = window.setTimeout(() => {
      setAvatarTarget(-4, -4, 0);
    }, 2000);

    raf = requestAnimationFrame(animateAvatar);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(initialTimeout);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      hoverListeners.forEach(({ link, enter }) => {
        link.removeEventListener('mouseenter', enter);
        link.removeEventListener('mouseleave', handleMouseLeave);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden
        bg-gradient-to-br from-light-bg via-white to-light-bg
        dark:from-dark-bg dark:via-dark-surface dark:to-dark-bg"
    >
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [90, 0, 90],
          }}
          transition={{ duration: 15, repeat: Infinity }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
          }}
          transition={{ duration: 18, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl"
        />
      </div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10"
      >
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div variants={fadeInLeft} className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="inline-block mb-4"
            >
              <span className="px-4 py-2 rounded-full text-sm font-medium bg-primary/10 text-primary border border-primary/20">
                Welcome to my Portfolio
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-light-text dark:text-dark-text mb-4"
            >
              Hi, I'm{' '}
              <span className="gradient-text">{heroData.name}</span>
            </motion.h1>

            <motion.div
              variants={fadeInUp}
              className="text-xl sm:text-2xl lg:text-3xl font-medium text-gray-600 dark:text-gray-400 mb-6 h-16"
            >
              <TypeAnimation
                sequence={heroData.rolePhrases.flatMap((phrase) => [phrase, 2000])}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="gradient-text"
              />
            </motion.div>

            <motion.p
              variants={fadeInUp}
              className="text-gray-600 dark:text-gray-400 text-lg mb-8 max-w-xl mx-auto lg:mx-0"
            >
              {heroData.description}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
            >
              <Link
                to="projects"
                smooth={true}
                duration={500}
                offset={-80}
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-primary flex items-center gap-2"
                >
                  View Projects
                  <FiArrowDown className="animate-bounce" />
                </motion.button>
              </Link>

              <motion.a
                href={heroData.resumeLink}
                download
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center gap-2"
              >
                <FiDownload />
                Download Resume
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeInUp}
              className="flex gap-4 justify-center lg:justify-start"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="p-3 rounded-full bg-white dark:bg-dark-surface shadow-lg
                    hover:shadow-primary/25 text-gray-700 dark:text-gray-300
                    hover:text-primary transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon size={22} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Profile Image */}
          <motion.div
            variants={fadeInRight}
            className="relative flex justify-center"
          >
            <motion.div
              {...floatAnimation}
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 120, damping: 18 }}
              className="relative group"
              ref={heroAvatarRef}
            >
              <div ref={pointerLineRef} className="pointer-line hidden sm:block" aria-hidden="true" />
              <div className="absolute inset-0 rounded-full ai-profile-glow" />

              <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full p-1 bg-gradient-to-r from-primary via-secondary to-accent shadow-[0_0_60px_rgba(99,102,241,0.18)] transition-shadow duration-500 group-hover:shadow-[0_0_90px_rgba(99,102,241,0.28)]">
                <div ref={avatarHeadRef} className="avatar-head rounded-full overflow-hidden bg-light-bg dark:bg-dark-bg w-full h-full relative">
                  <img
                    src={heroData.image}
                    alt="Jay Naik"
                    className="w-full h-full object-cover object-left"
                  />

                  <div className="avatar-eyes">
                    <div className="avatar-eye left">
                      <div ref={leftPupilRef} className="avatar-pupil" />
                    </div>
                    <div className="avatar-eye right">
                      <div ref={rightPupilRef} className="avatar-pupil" />
                    </div>
                  </div>
                </div>
              </div>

              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4"
              >
                <div className="ai-icon-card animate-float">
                  <FaLaptopCode className="icon text-primary" />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [6, -6, 6] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4"
              >
                <div className="ai-icon-card animate-float">
                  <FaRocket className="icon text-secondary" />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-1/2 -right-8"
              >
                <div className="ai-icon-card animate-float">
                  <FaBolt className="icon text-accent" />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-10 left-0"
              >
                <div className="ai-icon-card animate-float ai-icon-rotate-slow">
                  <FaCode className="icon text-slate-700 dark:text-slate-200" />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 5.7, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-5 left-14"
              >
                <div className="ai-icon-card animate-float ai-icon-rotate-slow">
                  <SiReact className="icon text-[#61dafb]" />
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-10 right-0"
              >
                <div className="ai-icon-card animate-float ai-icon-rotate-slow">
                  <SiNodedotjs className="icon text-[#3c873a]" />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <Link to="about" smooth={true} duration={500} className="cursor-pointer">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center text-gray-500 dark:text-gray-400"
            >
              <span className="text-sm mb-2">Scroll Down</span>
              <FiArrowDown size={20} />
            </motion.div>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
