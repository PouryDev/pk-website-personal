import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import Timeline from '../components/Timeline/Timeline';

const About = () => {
    const [skills, setSkills] = useState([]);
    const [workExperiences, setWorkExperiences] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [skillsRes, experiencesRes] = await Promise.all([
                api.get('/skills'),
                api.get('/work-experiences'),
            ]);
            setSkills(skillsRes.data.data || skillsRes.data);
            setWorkExperiences(experiencesRes.data.data || experiencesRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neutral-900 dark:border-neutral-100"></div>
            </div>
        );
    }

    const skillsByCategory = skills.reduce((acc, skill) => {
        const category = skill.category || 'Other';
        if (!acc[category]) acc[category] = [];
        acc[category].push(skill);
        return acc;
    }, {});

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-10 sm:mb-12 md:mb-16"
            >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-3 sm:mb-4">About Me</h1>
                <p className="text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-400">
                    Backend Developer passionate about building scalable and efficient systems.
                </p>
            </motion.div>

            {workExperiences.length > 0 && (
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mb-10 sm:mb-12 md:mb-16"
                >
                    <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 sm:mb-8">Work Experience</h2>
                    <Timeline experiences={workExperiences} />
                </motion.section>
            )}

            {Object.keys(skillsByCategory).length > 0 && (
                <motion.section
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-100 mb-6 sm:mb-8">Skills</h2>
                    {Object.entries(skillsByCategory).map(([category, categorySkills], index) => (
                        <motion.div
                            key={category}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                            className="mb-6 sm:mb-8"
                        >
                            <h3 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-3 sm:mb-4">
                                {category}
                            </h3>
                            <div className="flex flex-wrap gap-2 sm:gap-3">
                                {categorySkills.map((skill) => (
                                    <motion.div
                                        key={skill.id}
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-white dark:bg-neutral-800 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg shadow-md border border-neutral-200 dark:border-neutral-700"
                                    >
                                        <span className="text-sm sm:text-base text-neutral-900 dark:text-neutral-100 font-medium">
                                            {skill.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.section>
            )}
        </div>
    );
};

export default About;

