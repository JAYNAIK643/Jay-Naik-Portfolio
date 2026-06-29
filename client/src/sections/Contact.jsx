import { motion, useInView } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { FiMail, FiMapPin, FiPhone, FiSend, FiCheck, FiAlertCircle, FiX, FiExternalLink } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import axios from 'axios';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from '../utils/animations';
import { contactData } from '../data/portfolioData';

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [activeModal, setActiveModal] = useState(null);

  const { contactInfo } = contactData;

  const socialLinks = [
    { label: 'GitHub', href: 'https://github.com/jaynaik', icon: FaGithub, action: 'external' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jaynaikdeveloper/', icon: FaLinkedin, action: 'external' },
    { label: 'Twitter', href: '#', icon: FaTwitter, action: 'modal' },
    { label: 'Instagram', href: '#', icon: FaInstagram, action: 'modal' },
  ];

  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '');
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSocialClick = (social) => {
    if (social.action === 'modal') {
      setActiveModal(social.label.toLowerCase());
      return;
    }

    if (social.href) {
      window.open(social.href, '_blank', 'noopener,noreferrer');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
      const payload = {
        ...formData,
        submittedAt: new Date().toISOString(),
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'Unavailable',
      };

      await axios.post(`${API_URL}/api/contact`, payload);

      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_email: 'JAYNAIK419@gmail.com',
            submitted_at: new Date().toLocaleString(),
            user_agent: payload.userAgent,
          },
          publicKey,
        );
      }

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      className="section-padding bg-white dark:bg-dark-surface relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={fadeInUp}
          className="text-center mb-16"
        >
          <span className="text-primary font-semibold text-lg">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold text-light-text dark:text-dark-text mt-2">
            Contact Me
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out. I am always open to discussing new opportunities.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
            className="space-y-8"
          >
            <motion.div variants={fadeInLeft} className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10, y: -2 }}
                  className="flex items-center gap-4 p-4 bg-light-bg/80 dark:bg-dark-bg/80 rounded-2xl border border-gray-100/80 dark:border-gray-800/80 shadow-sm hover:border-primary/50 transition-all duration-300"
                >
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg shadow-primary/20">
                    <info.icon className="text-xl text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{info.title}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="font-medium text-light-text dark:text-dark-text hover:text-primary transition-colors duration-300"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="font-medium text-light-text dark:text-dark-text">{info.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={fadeInLeft}>
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-4">Connect With Me</h3>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => (
                  <motion.button
                    key={social.label}
                    type="button"
                    onClick={() => handleSocialClick(social)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-3 rounded-xl bg-light-bg/80 dark:bg-dark-bg/80 border border-gray-100/80 dark:border-gray-800/80 text-gray-600 dark:text-gray-400 hover:text-primary hover:border-primary/50 transition-all duration-300 shadow-sm"
                    aria-label={social.label}
                  >
                    <social.icon size={22} />
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeInLeft}
              className="hidden lg:block p-6 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 shadow-lg shadow-primary/10"
            >
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text mb-2">Let&apos;s Build Something Amazing</h3>
              <p className="text-gray-600 dark:text-gray-400">
                I am currently available for freelance projects and full-time opportunities. If you have a vision that needs a polished digital experience, I would love to hear about it.
              </p>
            </motion.div>
          </motion.div>

          <motion.div initial="hidden" animate={isInView ? 'visible' : 'hidden'} variants={fadeInRight}>
            <form onSubmit={handleSubmit} noValidate className="relative overflow-hidden rounded-3xl border border-gray-100/80 dark:border-gray-800/80 bg-white/70 dark:bg-dark-surface/70 backdrop-blur-xl shadow-2xl shadow-primary/10">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
              <div className="relative space-y-6 p-6 sm:p-8">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    className={`w-full px-4 py-3 rounded-2xl bg-light-bg/90 dark:bg-dark-bg/90 border ${errors.name ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} text-light-text dark:text-dark-text focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300`}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} id="name-error" className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <FiAlertCircle />
                      {errors.name}
                    </motion.p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={`w-full px-4 py-3 rounded-2xl bg-light-bg/90 dark:bg-dark-bg/90 border ${errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} text-light-text dark:text-dark-text focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} id="email-error" className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <FiAlertCircle />
                      {errors.email}
                    </motion.p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`w-full px-4 py-3 rounded-2xl bg-light-bg/90 dark:bg-dark-bg/90 border ${errors.message ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'} text-light-text dark:text-dark-text focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all duration-300 resize-none`}
                    placeholder="Tell me about your project..."
                  />
                  {errors.message && (
                    <motion.p initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} id="message-error" className="mt-2 text-sm text-red-500 flex items-center gap-1">
                      <FiAlertCircle />
                      {errors.message}
                    </motion.p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 shadow-lg transition-all duration-300 ${isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-gradient-to-r from-primary via-secondary to-accent hover:shadow-primary/30'}`}
                >
                  {isSubmitting ? (
                    <>
                      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend />
                      Send Message
                    </>
                  )}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="status" aria-live="polite" className="p-4 rounded-2xl bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 flex items-start gap-2">
                    <FiCheck className="text-xl mt-0.5" />
                    <div>
                      <p className="font-semibold">Message sent successfully!</p>
                      <p className="text-sm">I will get back to you soon.</p>
                    </div>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} role="alert" className="p-4 rounded-2xl bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 flex items-start gap-2">
                    <FiAlertCircle className="text-xl mt-0.5" />
                    <div>
                      <p className="font-semibold">Something went wrong.</p>
                      <p className="text-sm">Please try again or email me directly at JAYNAIK419@gmail.com.</p>
                    </div>
                  </motion.div>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {activeModal && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4">
          <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} role="dialog" aria-modal="true" aria-labelledby="social-modal-title" className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl dark:bg-dark-surface">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Profile Unavailable</p>
                <h3 id="social-modal-title" className="mt-1 text-2xl font-semibold text-light-text dark:text-dark-text">404 - Profile Not Available</h3>
              </div>
              <button type="button" onClick={() => setActiveModal(null)} className="rounded-full p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-dark-bg dark:hover:text-gray-300" aria-label="Close dialog">
                <FiX />
              </button>
            </div>
            <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
              This profile is not currently available. Please reach out through another channel or email me directly.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="mailto:JAYNAIK419@gmail.com" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-white">
                <FiMail />
                Contact via Email
              </a>
              <button type="button" onClick={() => setActiveModal(null)} className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-light-text dark:border-gray-700 dark:text-dark-text">
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
};

export default Contact;
