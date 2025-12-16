import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
    const adminLinks = [
        { path: '/admin/work-experiences', label: 'Work Experiences', icon: '💼' },
        { path: '/admin/projects', label: 'Projects', icon: '🚀' },
        { path: '/admin/skills', label: 'Skills', icon: '⚡' },
        { path: '/admin/blog-posts', label: 'Blog Posts', icon: '📝' },
        { path: '/admin/contact-info', label: 'Contact Info', icon: '📧' },
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-8">Admin Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {adminLinks.map((link, index) => (
                        <motion.div
                            key={link.path}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <Link
                                to={link.path}
                                className="block bg-white dark:bg-neutral-800 rounded-lg shadow-md dark:shadow-neutral-900/50 p-6 hover:shadow-lg dark:hover:shadow-neutral-900/70 transition-shadow"
                            >
                                <div className="text-4xl mb-4">{link.icon}</div>
                                <h2 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                                    {link.label}
                                </h2>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
};

export default AdminDashboard;

