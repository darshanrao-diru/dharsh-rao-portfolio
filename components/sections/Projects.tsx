import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Task Collaboration Platform',
      description: 'Full-stack SaaS application for team task management with real-time updates, role-based access control, and Kanban board views. Implemented JWT authentication, WebSocket support, and optimistic UI updates.',
      technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Socket.io', 'Tailwind CSS'],
      link: 'https://task-collaboration-platform-eight.vercel.app/',
      github: 'https://github.com/darshanrao-diru/task-collaboration-platform',
      featured: true,
    },
    {
      id: 2,
      title: 'Analytics Dashboard for SaaS',
      description: 'Interactive analytics dashboard displaying real-time metrics with interactive charts, filtering, and data export functionality. Built custom data aggregation pipelines and implemented CSV/PDF export features.',
      technologies: ['React', 'Next.js', 'Recharts', 'Tailwind CSS', 'Zustand', 'TypeScript'],
      link: 'https://analytics-dashboard-ten-taupe.vercel.app/',
      github: 'https://github.com/darshanrao-diru/analytics-dashboard',
      featured: true,
    },
    {
      id: 3,
      title: 'Social Media Content Scheduler',
      description: 'Web application for scheduling and publishing content across multiple platforms. Integrated with Twitter, LinkedIn, and Instagram APIs with analytics tracking and post performance metrics.',
      technologies: ['Next.js', 'TypeScript', 'Firebase', 'OAuth 2.0', 'React Calendar', 'Tailwind CSS'],
      link: 'https://social-media-scheduler-taupe-eta.vercel.app/',
      github: 'https://github.com/darshanrao-diru/social-media-scheduler',
      featured: true,
    },
    {
      id: 4,
      title: 'Weather App',
      description: 'API-driven weather dashboard with city search, live current conditions, and location-aware insights. Uses server-side API routes to fetch and normalize weather data from Open-Meteo.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Open-Meteo API'],
      link: 'https://weather-app-swart-delta-69.vercel.app/',
      github: 'https://github.com/darshanrao-diru/weather-app',
    },
    {
      id: 5,
      title: 'Photo Gallery',
      description: 'Responsive image gallery that fetches a remote photo feed with filtering by photographer name. Built with optimized rendering patterns and lightweight API integration for smooth browsing.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Next Image', 'Picsum API'],
      link: 'https://photo-gallery-eight-zeta.vercel.app/',
      github: 'https://github.com/darshanrao-diru/photo-gallery',
    },
    {
      id: 6,
      title: 'AI Resume Analyzer',
      description: 'Resume-to-job-description matching tool that scores keyword alignment, highlights missing skills, and suggests actionable resume improvements. Designed for recruiter-ready optimization workflows.',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'NLP-style keyword scoring'],
      link: 'https://ai-resume-analyzer-eta-neon.vercel.app/',
      github: 'https://github.com/darshanrao-diru/ai-resume-analyzer',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {projects
            .filter((p) => p.featured)
            .map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                className="group relative bg-white dark:bg-secondary rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-accent/50 transition-all duration-300 hover:shadow-xl dark:hover:shadow-accent/20"
              >
                {/* Background gradient on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative p-6 z-10">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 text-xs bg-accent/10 text-accent rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors text-sm font-semibold"
                    >
                      Live Demo
                      <FiExternalLink size={16} />
                    </a>
                    <a
                      href={project.github}
                      className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors text-sm font-semibold"
                    >
                      GitHub
                      <FiGithub size={16} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
        </motion.div>

        {/* All Projects Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {projects
            .filter((p) => !p.featured)
            .map((project) => (
              <motion.div
                key={project.id}
                variants={itemVariants}
                className="bg-white dark:bg-secondary rounded-lg p-6 border border-gray-200 dark:border-gray-800 hover:border-accent/50 transition-all duration-300"
              >
                <h3 className="text-lg font-bold mb-2 hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs bg-accent/10 text-accent rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-5">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors text-sm font-semibold"
                  >
                    Live Demo
                    <FiExternalLink size={16} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors text-sm font-semibold"
                  >
                    GitHub
                    <FiGithub size={16} />
                  </a>
                </div>
              </motion.div>
            ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/darshanrao-diru"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3 border-2 border-accent text-accent hover:bg-accent hover:text-white rounded-lg font-semibold transition-all duration-200"
          >
            View All Projects
            <FiExternalLink />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
