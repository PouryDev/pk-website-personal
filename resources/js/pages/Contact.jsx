import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';

const Contact = () => {
    const [contactInfo, setContactInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchContactInfo();
    }, []);

    const fetchContactInfo = async () => {
        try {
            const response = await api.get('/contact-info');
            // Laravel resources wrap data in a 'data' key
            // Axios wraps the response in response.data
            // So if API returns { data: {...} }, we get response.data = { data: {...} }
            // Therefore we need response.data.data
            const data = response.data?.data ?? response.data;
            setContactInfo(data);
        } catch (error) {
            console.error('Error fetching contact info:', error);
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

    const socialLinks = [
        { name: 'LinkedIn', url: contactInfo?.linkedin, icon: '💼' },
        { name: 'GitHub', url: contactInfo?.github, icon: '💻' },
        { name: 'Instagram', url: contactInfo?.instagram, icon: '📷' },
        { name: 'Stack Overflow', url: contactInfo?.stackoverflow, icon: '🔧' },
    ].filter((link) => link.url);

    const hasAnyContactInfo = contactInfo && (
        contactInfo.email ||
        contactInfo.phone ||
        contactInfo.linkedin ||
        contactInfo.github ||
        contactInfo.instagram ||
        contactInfo.stackoverflow ||
        contactInfo.profile_picture_url
    );

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8 sm:mb-12"
            >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-3 sm:mb-4">Get in Touch</h1>
                <p className="text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-400">
                    I'd love to hear from you. Feel free to reach out!
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white dark:bg-neutral-800 rounded-lg shadow-md dark:shadow-neutral-900/50 p-4 sm:p-6 md:p-8"
            >
                {contactInfo ? (
                    hasAnyContactInfo ? (
                        <div className="space-y-6">
                            {contactInfo.profile_picture_url && (
                                <div className="flex justify-center mb-4 sm:mb-6">
                                    <motion.img
                                        src={contactInfo.profile_picture_url}
                                        alt="Profile"
                                        className="w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover shadow-lg"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.5 }}
                                    />
                                </div>
                            )}

                            {contactInfo.email && (
                                <div>
                                    <h3 className="text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-1">Email</h3>
                                    <a
                                        href={`mailto:${contactInfo.email}`}
                                        className="text-base sm:text-lg text-neutral-900 dark:text-neutral-100 hover:underline break-all"
                                    >
                                        {contactInfo.email}
                                    </a>
                                </div>
                            )}

                            {contactInfo.phone && (
                                <div>
                                    <h3 className="text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-1">Phone</h3>
                                    <a
                                        href={`tel:${contactInfo.phone}`}
                                        className="text-base sm:text-lg text-neutral-900 dark:text-neutral-100 hover:underline"
                                    >
                                        {contactInfo.phone}
                                    </a>
                                </div>
                            )}

                            {socialLinks.length > 0 && (
                                <div>
                                    <h3 className="text-xs sm:text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-3 sm:mb-4">
                                        Social Media
                                    </h3>
                                    <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
                                        {socialLinks.map((link) => (
                                            <motion.a
                                                key={link.name}
                                                href={link.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                whileHover={{ scale: 1.05 }}
                                                className="flex items-center gap-2 px-3 py-2 sm:px-4 sm:py-2 bg-neutral-100 dark:bg-neutral-700 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-600 transition-colors text-sm sm:text-base"
                                            >
                                                <span>{link.icon}</span>
                                                <span className="text-neutral-900 dark:text-neutral-100 font-medium">
                                                    {link.name}
                                                </span>
                                            </motion.a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                                No contact information has been set yet. Please check back later.
                            </p>
                        </div>
                    )
                ) : (
                    <div className="text-center py-8">
                        <p className="text-neutral-600 dark:text-neutral-400 text-lg">
                            Contact information will be available soon.
                        </p>
                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default Contact;

