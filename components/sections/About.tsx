import { motion } from 'framer-motion';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              I'm a senior frontend developer with 8 years of experience building scalable, high-performance web applications. My journey has taken me through various technologies and frameworks, but my passion has always been creating exceptional user experiences.
            </p>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Recently, I've been exploring the intersection of frontend development and generative AI, integrating AI capabilities into web applications to solve real-world problems and enhance user interactions.
            </p>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              Beyond coding, I'm interested in performance optimization, accessibility, and mentoring junior developers. I believe in writing clean, maintainable code and staying updated with the latest industry trends.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div>
                <h3 className="text-3xl font-bold text-accent mb-1">8+</h3>
                <p className="text-gray-600 dark:text-gray-400">Years of Experience</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-accent mb-1">15+</h3>
                <p className="text-gray-600 dark:text-gray-400">Projects Completed</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-accent mb-1">8+</h3>
                <p className="text-gray-600 dark:text-gray-400">Team Members Led</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-accent mb-1">100%</h3>
                <p className="text-gray-600 dark:text-gray-400">Client Satisfaction</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="bg-gradient-to-br from-accent/20 to-purple-500/20 rounded-2xl p-8 border border-accent/30"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold mb-6">What I Do</h3>
              <div className="space-y-4">
                {[
                  'Build responsive, pixel-perfect web applications',
                  'Integrate AI capabilities into frontend applications',
                  'Optimize performance and accessibility',
                  'Lead technical teams and mentor junior developers',
                  'Stay updated with latest tech trends',
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
