import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../services/api';

const Blog = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        try {
            const response = await api.get('/blog-posts');
            setPosts(response.data.data || response.data);
        } catch (error) {
            console.error('Error fetching posts:', error);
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

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-8 sm:mb-12"
            >
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 dark:text-neutral-100 mb-3 sm:mb-4">Blog</h1>
                <p className="text-base sm:text-lg md:text-xl text-neutral-600 dark:text-neutral-400">Thoughts, tutorials, and insights</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {posts.map((post, index) => (
                    <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="bg-white dark:bg-neutral-800 rounded-lg shadow-md dark:shadow-neutral-900/50 overflow-hidden hover:shadow-lg dark:hover:shadow-neutral-900/70 transition-shadow"
                    >
                        {post.featured_image && (
                            <img
                                src={post.featured_image}
                                alt={post.title}
                                className="w-full h-48 object-cover"
                            />
                        )}
                        <div className="p-4 sm:p-6">
                            <h2 className="text-lg sm:text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2">
                                {post.title}
                            </h2>
                            {post.excerpt && (
                                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 mb-4">{post.excerpt}</p>
                            )}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                                <span className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-500">
                                    {post.published_at
                                        ? new Date(post.published_at).toLocaleDateString()
                                        : ''}
                                </span>
                                <Link
                                    to={`/blog/${post.slug}`}
                                    className="text-sm sm:text-base text-neutral-900 dark:text-neutral-100 font-medium hover:underline"
                                >
                                    Read More →
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {posts.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-neutral-600 dark:text-neutral-400">No blog posts yet. Check back soon!</p>
                </div>
            )}
        </div>
    );
};

export default Blog;

