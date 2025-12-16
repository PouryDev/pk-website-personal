import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import api from '../services/api';

const BlogPost = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [toc, setToc] = useState([]);
    const [processedContent, setProcessedContent] = useState(null);
    const [readingProgress, setReadingProgress] = useState(0);
    const [copied, setCopied] = useState(false);
    const [expandedImage, setExpandedImage] = useState(null);
    
    const containerRef = useRef(null);
    const contentRef = useRef(null);
    const tocRef = useRef(null);
    
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });
    
    const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);
    const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    
    const tocInView = useInView(tocRef, { once: true, margin: '-100px' });

    useEffect(() => {
        fetchPost();
        fetchRelatedPosts();
    }, [slug]);

    useEffect(() => {
        if (post?.content) {
            const { tocItems, contentWithIds } = generateTOC(post.content);
            setToc(tocItems);
            setProcessedContent(contentWithIds);
        }
    }, [post]);

    useEffect(() => {
        const handleScroll = () => {
            if (!contentRef.current) return;
            
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            const scrollPercent = (scrollTop / (documentHeight - windowHeight)) * 100;
            
            setReadingProgress(Math.min(100, Math.max(0, scrollPercent)));
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const fetchPost = async () => {
        try {
            const response = await api.get(`/blog-posts/${slug}`);
            setPost(response.data.data || response.data);
        } catch (error) {
            console.error('Error fetching post:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchRelatedPosts = async () => {
        try {
            const response = await api.get('/blog-posts');
            const allPosts = response.data.data || response.data;
            // Filter out current post and get first 3 related posts
            const related = allPosts
                .filter((p) => p.slug !== slug)
                .slice(0, 3);
            setRelatedPosts(related);
        } catch (error) {
            console.error('Error fetching related posts:', error);
        }
    };

    const generateTOC = (content) => {
        if (!content) return { tocItems: [], contentWithIds: content };
        
        const parser = new DOMParser();
        const doc = parser.parseFromString(`<div>${content}</div>`, 'text/html');
        const container = doc.querySelector('div');
        const headings = container?.querySelectorAll('h1, h2, h3, h4, h5, h6') || [];
        
        const tocItems = Array.from(headings).map((heading, index) => {
            const id = `heading-${index}`;
            heading.id = id;
            return {
                id,
                text: heading.textContent?.trim() || '',
                level: parseInt(heading.tagName.charAt(1))
            };
        }).filter(item => item.text);
        
        // Get the updated content with IDs
        const contentWithIds = container ? container.innerHTML : content;
        
        return { tocItems, contentWithIds };
    };

    const calculateReadingTime = (content) => {
        if (!content) return 0;
        const text = content.replace(/<[^>]*>/g, '');
        const words = text.trim().split(/\s+/).length;
        const readingTime = Math.ceil(words / 200); // Average reading speed: 200 words per minute
        return readingTime;
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    const shareOnTwitter = () => {
        const url = window.location.href;
        const text = post.title;
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
    };

    const shareOnLinkedIn = () => {
        const url = window.location.href;
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
    };

    const shareOnFacebook = () => {
        const url = window.location.href;
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    };

    const copyToClipboard = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (error) {
            console.error('Failed to copy:', error);
        }
    };

    const scrollToHeading = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    const handleImageClick = (e) => {
        if (e.target.tagName === 'IMG') {
            setExpandedImage(e.target.src);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-neutral-900 dark:border-neutral-100"></div>
                </motion.div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900 dark:to-neutral-800">
                <div className="text-center max-w-md mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">Post not found</h1>
                        <p className="text-neutral-600 dark:text-neutral-400 mb-8">The blog post you're looking for doesn't exist or has been removed.</p>
                        <Link
                            to="/blog"
                            className="inline-flex items-center px-6 py-3 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded-lg font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
                        >
                    ← Back to Blog
                </Link>
                    </motion.div>
                </div>
            </div>
        );
    }

    const readingTime = calculateReadingTime(post.content);

    return (
        <div ref={containerRef} className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
            {/* Reading Progress Indicator */}
            <motion.div
                className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 z-50 origin-left"
                style={{ scaleX: readingProgress / 100 }}
            />

            {/* Hero Section with Parallax */}
            <div className="relative h-[70vh] min-h-[500px] max-h-[800px] overflow-hidden">
                {/* Background Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/80 via-neutral-900/60 to-transparent z-10" />
                
                {/* Parallax Image */}
                {post.featured_image && (
                    <motion.div
                        style={{ y: parallaxY }}
                        className="absolute inset-0"
                    >
                    <img
                        src={post.featured_image}
                        alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                )}

                {/* Hero Content */}
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="relative z-20 h-full flex items-end"
                >
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-16">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="max-w-4xl"
                        >
                            {/* Back Button */}
                            <motion.button
                                whileHover={{ x: -5 }}
                                onClick={() => navigate('/blog')}
                                className="mb-8 inline-flex items-center text-white/80 hover:text-white font-medium transition-colors"
                            >
                                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Back to Blog
                            </motion.button>

                            {/* Title */}
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                                {post.title}
                            </h1>

                            {/* Meta Information */}
                            <div className="flex flex-wrap items-center gap-6 text-white/90">
                {post.published_at && (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span>{formatDate(post.published_at)}</span>
                                    </div>
                                )}
                                {readingTime > 0 && (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>{readingTime} min read</span>
                                    </div>
                                )}
                                {post.views && (
                                    <div className="flex items-center gap-2">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                        <span>{post.views} views</span>
                                    </div>
                                )}
                            </div>

                            {/* Excerpt */}
                            {post.excerpt && (
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ duration: 0.8, delay: 0.4 }}
                                    className="mt-6 text-xl text-white/90 leading-relaxed"
                                >
                                    {post.excerpt}
                                </motion.p>
                            )}
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Main Content Area */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Table of Contents - Sidebar */}
                    {toc.length > 0 && (
                        <motion.aside
                            ref={tocRef}
                            initial={{ opacity: 0, x: -20 }}
                            animate={tocInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-3 hidden lg:block"
                        >
                            <div className="sticky top-24">
                                <div className="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-lg border border-neutral-200 dark:border-neutral-700">
                                    <h3 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
                                        Table of Contents
                                    </h3>
                                    <nav className="space-y-2">
                                        {toc.map((item, index) => (
                                            <motion.button
                                                key={item.id}
                                                initial={{ opacity: 0, x: -10 }}
                                                animate={tocInView ? { opacity: 1, x: 0 } : {}}
                                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                                onClick={() => scrollToHeading(item.id)}
                                                className={`block w-full text-left text-sm text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors ${
                                                    item.level === 1 ? 'font-semibold' : item.level === 2 ? 'ml-4' : 'ml-8'
                                                }`}
                                                style={{ paddingLeft: `${(item.level - 1) * 16}px` }}
                                            >
                                                {item.text}
                                            </motion.button>
                                        ))}
                                    </nav>
                                </div>
                            </div>
                        </motion.aside>
                    )}

                    {/* Article Content */}
                    <article className={toc.length > 0 ? 'lg:col-span-7' : 'lg:col-span-9 mx-auto max-w-4xl'}>
                        {/* Share Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex flex-wrap items-center gap-3 mb-8 pb-8 border-b border-neutral-200 dark:border-neutral-700"
                        >
                            <span className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Share:</span>
                            <div className="flex gap-2">
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={shareOnTwitter}
                                    className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-blue-500 hover:text-white transition-colors"
                                    aria-label="Share on Twitter"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                    </svg>
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={shareOnLinkedIn}
                                    className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-blue-600 hover:text-white transition-colors"
                                    aria-label="Share on LinkedIn"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                    </svg>
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={shareOnFacebook}
                                    className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-blue-700 hover:text-white transition-colors"
                                    aria-label="Share on Facebook"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                    </svg>
                                </motion.button>
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={copyToClipboard}
                                    className={`p-2 rounded-lg transition-colors ${
                                        copied
                                            ? 'bg-green-500 text-white'
                                            : 'bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                                    }`}
                                    aria-label="Copy link"
                                >
                                    {copied ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                        </svg>
                                    )}
                                </motion.button>
                            </div>
                        </motion.div>

                        {/* Article Body */}
                        <motion.div
                            ref={contentRef}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            onClick={handleImageClick}
                            className="article-content max-w-none
                                [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:text-neutral-900 [&_h1]:dark:text-neutral-100 [&_h1]:mt-8 [&_h1]:mb-4 [&_h1]:scroll-mt-24
                                [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:text-neutral-900 [&_h2]:dark:text-neutral-100 [&_h2]:mt-8 [&_h2]:mb-4 [&_h2]:scroll-mt-24
                                [&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:text-neutral-900 [&_h3]:dark:text-neutral-100 [&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:scroll-mt-24
                                [&_h4]:text-xl [&_h4]:font-semibold [&_h4]:text-neutral-900 [&_h4]:dark:text-neutral-100 [&_h4]:mt-6 [&_h4]:mb-3 [&_h4]:scroll-mt-24
                                [&_p]:text-lg [&_p]:text-neutral-700 [&_p]:dark:text-neutral-300 [&_p]:leading-relaxed [&_p]:mb-6
                                [&_a]:text-blue-600 [&_a]:dark:text-blue-400 [&_a]:no-underline [&_a]:hover:underline [&_a]:font-medium
                                [&_strong]:font-bold [&_strong]:text-neutral-900 [&_strong]:dark:text-neutral-100
                                [&_code]:text-pink-600 [&_code]:dark:text-pink-400 [&_code]:bg-neutral-100 [&_code]:dark:bg-neutral-800 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-sm [&_code]:font-mono
                                [&_pre]:bg-neutral-900 [&_pre]:dark:bg-neutral-950 [&_pre]:border [&_pre]:border-neutral-800 [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre]:my-6
                                [&_pre_code]:bg-transparent [&_pre_code]:text-neutral-100 [&_pre_code]:px-0 [&_pre_code]:py-0
                                [&_img]:rounded-xl [&_img]:shadow-lg [&_img]:my-8 [&_img]:cursor-zoom-in [&_img]:w-full [&_img]:h-auto
                                [&_blockquote]:border-l-4 [&_blockquote]:border-blue-500 [&_blockquote]:pl-6 [&_blockquote]:italic [&_blockquote]:text-neutral-600 [&_blockquote]:dark:text-neutral-400 [&_blockquote]:my-6
                                [&_ul]:list-disc [&_ul]:ml-6 [&_ul]:my-6 [&_ul]:space-y-2
                                [&_ol]:list-decimal [&_ol]:ml-6 [&_ol]:my-6 [&_ol]:space-y-2
                                [&_li]:text-neutral-700 [&_li]:dark:text-neutral-300 [&_li]:leading-relaxed
                                [&_hr]:my-8 [&_hr]:border-neutral-200 [&_hr]:dark:border-neutral-700"
                            dangerouslySetInnerHTML={{ __html: processedContent || post.content }}
                        />

                        {/* Image Modal */}
                        {expandedImage && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
                                onClick={() => setExpandedImage(null)}
                            >
                                <motion.img
                                    initial={{ scale: 0.8 }}
                                    animate={{ scale: 1 }}
                                    src={expandedImage}
                                    alt="Expanded"
                                    className="max-w-full max-h-full object-contain rounded-lg"
                                    onClick={(e) => e.stopPropagation()}
                                />
                                <button
                                    onClick={() => setExpandedImage(null)}
                                    className="absolute top-4 right-4 text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                                    aria-label="Close"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </motion.div>
                        )}
                    </article>
                </div>
            </div>

            {/* Related Posts Section */}
            {relatedPosts.length > 0 && (
                <section className="bg-white dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700 py-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="mb-12"
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
                                Related Articles
                            </h2>
                            <p className="text-neutral-600 dark:text-neutral-400">
                                Continue reading with these related posts
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {relatedPosts.map((relatedPost, index) => (
                                <motion.div
                                    key={relatedPost.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    whileHover={{ y: -5 }}
                                    className="bg-neutral-50 dark:bg-neutral-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                                >
                                    {relatedPost.featured_image && (
                                        <Link to={`/blog/${relatedPost.slug}`}>
                                            <div className="relative h-48 overflow-hidden">
                                                <img
                                                    src={relatedPost.featured_image}
                                                    alt={relatedPost.title}
                                                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                                                />
                                            </div>
                                        </Link>
                                    )}
                                    <div className="p-6">
                                        <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mb-2 line-clamp-2">
                                            <Link
                                                to={`/blog/${relatedPost.slug}`}
                                                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                                            >
                                                {relatedPost.title}
                                            </Link>
                                        </h3>
                                        {relatedPost.excerpt && (
                                            <p className="text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-3">
                                                {relatedPost.excerpt}
                                            </p>
                                        )}
                                        <div className="flex items-center justify-between">
                                            {relatedPost.published_at && (
                                                <span className="text-sm text-neutral-500 dark:text-neutral-500">
                                                    {formatDate(relatedPost.published_at)}
                                                </span>
                                            )}
                                            <Link
                                                to={`/blog/${relatedPost.slug}`}
                                                className="text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center gap-1"
                                            >
                                                Read More
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Back to Blog CTA */}
            <section className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Explore More Articles
                        </h2>
                        <p className="text-white/90 mb-8 text-lg">
                            Discover more insights, tutorials, and thoughts on our blog
                        </p>
                        <Link
                            to="/blog"
                            className="inline-flex items-center px-8 py-4 bg-white text-neutral-900 rounded-lg font-semibold hover:bg-neutral-100 transition-colors shadow-lg hover:shadow-xl"
                        >
                            View All Posts
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
            </motion.div>
                </div>
            </section>
        </div>
    );
};

export default BlogPost;
