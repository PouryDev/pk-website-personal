import React from 'react';
import { motion } from 'framer-motion';

const Timeline = ({ experiences }) => {
    return (
        <div className="relative">
            <div className="absolute left-4 sm:left-6 md:left-8 top-0 bottom-0 w-0.5 bg-neutral-200 dark:bg-neutral-700"></div>
            <div className="space-y-6 sm:space-y-8">
                {experiences.map((exp, index) => (
                    <motion.div
                        key={exp.id}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="relative pl-12 sm:pl-16 md:pl-20"
                    >
                        <div className="absolute left-3 sm:left-5 md:left-6 top-2 w-3 h-3 sm:w-4 sm:h-4 bg-neutral-900 dark:bg-neutral-100 rounded-full border-2 sm:border-4 border-white dark:border-neutral-800"></div>
                        <div className="bg-white dark:bg-neutral-800 rounded-lg shadow-md dark:shadow-neutral-900/50 p-4 sm:p-6">
                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 sm:gap-0 mb-2">
                                <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                                    {exp.position}
                                </h3>
                                <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 whitespace-nowrap">
                                    {new Date(exp.start_date).getFullYear()} -{' '}
                                    {exp.current
                                        ? 'Present'
                                        : exp.end_date
                                        ? new Date(exp.end_date).getFullYear()
                                        : ''}
                                </span>
                            </div>
                            <p className="text-base sm:text-lg font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                                {exp.company}
                            </p>
                            {exp.location && (
                                <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mb-2 sm:mb-3">{exp.location}</p>
                            )}
                            {exp.description && (
                                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400">{exp.description}</p>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;

