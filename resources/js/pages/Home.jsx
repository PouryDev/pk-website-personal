import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import api from '../services/api';

const Home = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const heroRef = useRef(null);
    const projectsRef = useRef(null);
    const blogRef = useRef(null);
    const skillsRef = useRef(null);

    const heroInView = useInView(heroRef, { once: true, amount: 0.3 });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const response = await api.get('/public');
            setData(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-neutral-900 dark:border-neutral-100"></div>
            </div>
        );
    }

    const contactInfo = data?.contact_info || {};
    const profilePicture = contactInfo.profile_picture_url;
    
    const socialLinks = [
        { name: 'LinkedIn', url: contactInfo?.linkedin, icon: '💼', color: 'hover:text-blue-600 dark:hover:text-blue-400' },
        { name: 'GitHub', url: contactInfo?.github, icon: '💻', color: 'hover:text-neutral-900 dark:hover:text-neutral-100' },
        { name: 'Instagram', url: contactInfo?.instagram, icon: '📷', color: 'hover:text-pink-600 dark:hover:text-pink-400' },
        { name: 'Stack Overflow', url: contactInfo?.stackoverflow, icon: '🔧', color: 'hover:text-orange-600 dark:hover:text-orange-400' },
    ].filter((link) => link.url);

    const stats = [
        { label: 'Projects', value: data?.projects?.length || 0 },
        { label: 'Blog Posts', value: data?.blog_posts?.length || 0 },
        { label: 'Skills', value: data?.skills?.length || 0 },
        { label: 'Experience', value: data?.work_experiences?.length || 0 },
    ];

    // Get top skills for showcase
    const topSkills = data?.skills?.slice(0, 12) || [];

    return (
        <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-900 dark:via-neutral-800 dark:to-neutral-900">
            {/* Hero Section */}
            <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Animated Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-blue-950/20 dark:via-purple-950/20 dark:to-pink-950/20"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.05),transparent_50%)]"></div>
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20 w-full">
                    <div className="flex flex-col items-center text-center">
                        {/* Profile Picture */}
                        {profilePicture && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
                                className="relative mb-8"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
            <motion.div
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    className="relative"
                                >
                                    <img
                                        src={profilePicture}
                                        alt="Profile"
                                        className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-64 lg:h-64 rounded-full object-cover border-4 border-white dark:border-neutral-800 shadow-2xl"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                        }}
                                    />
                                    <div className="absolute inset-0 rounded-full border-4 border-blue-500/50 animate-ping"></div>
                                </motion.div>
                            </motion.div>
                        )}

                        {/* Name */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 text-neutral-900 dark:text-neutral-100 px-4"
                        >
                            Welcome to My Portfolio
                        </motion.h1>

                        {/* Title */}
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-700 dark:text-neutral-300 mb-6 max-w-2xl font-semibold px-4"
                        >
                            Backend Developer & Software Engineer
                        </motion.p>

                        {/* Bio */}
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="text-sm sm:text-base md:text-lg text-neutral-600 dark:text-neutral-400 mb-8 max-w-2xl px-4"
                        >
                            Building scalable solutions and crafting elegant code. Passionate about creating meaningful digital experiences.
                        </motion.p>

                        {/* Social Links */}
                        {socialLinks.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.8, delay: 0.8 }}
                                className="flex flex-wrap gap-3 sm:gap-4 justify-center mb-12 px-4"
                            >
                                {socialLinks.map((link, index) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, scale: 0 }}
                                        animate={heroInView ? { opacity: 1, scale: 1 } : {}}
                                        transition={{ duration: 0.5, delay: 0.9 + index * 0.1 }}
                                        whileHover={{ scale: 1.1, y: -5 }}
                                        whileTap={{ scale: 0.95 }}
                                        className={`flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 bg-white dark:bg-neutral-800 rounded-full shadow-lg hover:shadow-xl transition-all ${link.color} text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 text-sm sm:text-base`}
                                    >
                                        <span className="text-xl sm:text-2xl">{link.icon}</span>
                                        <span className="font-medium">{link.name}</span>
                                    </motion.a>
                                ))}
                            </motion.div>
                        )}

                        {/* Scroll Indicator */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={heroInView ? { opacity: 1 } : {}}
                            transition={{ duration: 1, delay: 1.2 }}
                            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                        >
                            <motion.div
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="flex flex-col items-center gap-2 text-neutral-400 dark:text-neutral-600"
                            >
                                <span className="text-sm font-medium">Scroll to explore</span>
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                                </svg>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-10 sm:py-12 md:py-16 bg-white dark:bg-neutral-800 border-y border-neutral-200 dark:border-neutral-700">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    whileInView={{ scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 + 0.3, type: 'spring' }}
                                    className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent mb-2"
                                >
                                    {stat.value}
                                </motion.div>
                                <div className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Creative Grid Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Featured Projects - Large Card */}
                    {data?.projects && data.projects.length > 0 && (
                        <motion.div
                            ref={projectsRef}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.8 }}
                            className="lg:col-span-8"
                        >
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-neutral-900 dark:text-neutral-100"
                            >
                                Featured Projects
                            </motion.h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {data.projects.slice(0, 4).map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true, amount: 0.2 }}
                                        transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                                        whileHover={{ y: -10, scale: 1.02 }}
                                        className="group relative bg-white dark:bg-neutral-800 rounded-2xl shadow-lg dark:shadow-neutral-900/50 overflow-hidden border border-neutral-200 dark:border-neutral-700"
                                    >
                                        {project.image_url && (
                                            <div className="relative h-48 overflow-hidden">
                                                <img
                                                    src={project.image_url}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                            </div>
                                        )}
                                        <div className="p-4 sm:p-6">
                                            <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                {project.title}
                                            </h3>
                                            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
                                                {project.description}
                                            </p>
                                            {project.project_url && (
                                                <motion.a
                                                    href={project.project_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    whileHover={{ x: 5 }}
                                                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium hover:underline"
                                                >
                                                    View Project
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                                    </svg>
                                                </motion.a>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Skills Showcase - Sidebar */}
                    {topSkills.length > 0 && (
                        <motion.div
                            ref={skillsRef}
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.8 }}
                            className="lg:col-span-4"
                        >
                            <motion.h2
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8 text-neutral-900 dark:text-neutral-100"
                            >
                                Skills
                            </motion.h2>
                            <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-lg dark:shadow-neutral-900/50 p-6 border border-neutral-200 dark:border-neutral-700">
                                <div className="flex flex-wrap gap-3">
                                    {topSkills.map((skill, index) => (
                                        <motion.div
                                            key={skill.id}
                                            initial={{ opacity: 0, scale: 0 }}
                                            whileInView={{ opacity: 1, scale: 1 }}
                                            viewport={{ once: true, amount: 0.2 }}
                                            transition={{ duration: 0.3, delay: 0.3 + index * 0.05 }}
                                            whileHover={{ scale: 1.1, rotate: 2 }}
                                            className="px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 rounded-full border border-blue-200 dark:border-blue-800"
                                        >
                                            <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                                                {skill.name}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.6, delay: 0.8 }}
                                    className="mt-6"
                                >
                                    <Link
                                        to="/about"
                                        className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 font-medium hover:underline"
                                    >
                                        View all skills
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </Link>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Blog Posts Section */}
            {data?.blog_posts && data.blog_posts.length > 0 && (
                <section ref={blogRef} className="bg-gradient-to-br from-neutral-100 to-neutral-50 dark:from-neutral-800 dark:to-neutral-900 py-12 sm:py-16 md:py-20">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6 }}
                            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 sm:mb-12 text-neutral-900 dark:text-neutral-100 text-center"
                        >
                            Latest Blog Posts
                        </motion.h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {data.blog_posts.slice(0, 3).map((post, index) => (
                                <motion.div
                                    key={post.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.6, delay: index * 0.15 }}
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    className="group bg-white dark:bg-neutral-800 rounded-2xl shadow-lg dark:shadow-neutral-900/50 overflow-hidden border border-neutral-200 dark:border-neutral-700"
                                >
                                    {post.featured_image && (
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={post.featured_image}
                                                alt={post.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                                        </div>
                                    )}
                                    <div className="p-4 sm:p-6">
                                        <h3 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                    {post.title}
                                </h3>
                                {post.excerpt && (
                                            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-3">
                                                {post.excerpt}
                                            </p>
                                )}
                                <Link
                                    to={`/blog/${post.slug}`}
                                            className="inline-flex items-center gap-2 text-sm sm:text-base text-blue-600 dark:text-blue-400 font-medium hover:underline group/link"
                                        >
                                            Read More
                                            <motion.svg
                                                className="w-4 h-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                                whileHover={{ x: 5 }}
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </motion.svg>
                                </Link>
                                    </div>
                            </motion.div>
                        ))}
                        </div>
                        <motion.div
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6, delay: 0.6 }}
                            className="text-center mt-12"
                        >
                            <Link
                                to="/blog"
                                className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full text-sm sm:text-base font-medium hover:shadow-lg transition-all hover:scale-105"
                            >
                                View All Posts
                                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Link>
                        </motion.div>
                    </div>
                </section>
            )}
        </div>
    );
};

export default Home;
