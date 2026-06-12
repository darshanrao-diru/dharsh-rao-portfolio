import { motion } from 'framer-motion';

export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend Technologies',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
      category: 'Testing',
      skills: ['Jest', 'React Testing Library', 'Playwright', 'Storybook'],
    },
    {
      category: 'Development Tools',
      skills: ['Git', 'Docker', 'Webpack', 'VS Code', 'Figma'],
    },
    {
      category: 'Performance',
      skills: ['Code Splitting', 'Lazy Loading', 'Memoization', 'Web Vitals', 'Bundle Optimization'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-primary/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 bg-white dark:bg-secondary rounded-lg border border-gray-200 dark:border-gray-800 hover:border-accent/50 transition-all duration-300 hover:shadow-lg dark:hover:shadow-accent/20"
            >
              <h3 className="text-xl font-bold mb-4 text-accent">{category.category}</h3>
              <div className="space-y-2">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-accent"></span>
                    <p className="text-gray-700 dark:text-gray-300">{skill}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Proficiency Areas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-2 gap-8"
        >
          {[
            { name: 'React & Next.js', proficiency: 95 },
            { name: 'TypeScript', proficiency: 90 },
            { name: 'AI Integration', proficiency: 85 },
            { name: 'Performance Optimization', proficiency: 92 },
          ].map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">{skill.name}</h4>
                <span className="text-accent font-bold">{skill.proficiency}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-secondary rounded-full h-2">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.proficiency}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="bg-gradient-to-r from-accent to-purple-600 h-full rounded-full"
                ></motion.div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
