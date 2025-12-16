import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/Auth/ProtectedRoute';

// Public pages
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import Contact from './pages/Contact';
import Login from './pages/Login';

// Admin pages
import AdminDashboard from './pages/Admin/Dashboard';
import AdminWorkExperiences from './pages/Admin/WorkExperiences';
import AdminProjects from './pages/Admin/Projects';
import AdminSkills from './pages/Admin/Skills';
import AdminBlogPosts from './pages/Admin/BlogPosts';
import AdminContactInfo from './pages/Admin/ContactInfo';

const App = () => {
    return (
        <ThemeProvider>
            <AuthProvider>
                <Routes>
                    {/* Public routes with Layout */}
                    <Route path="/" element={<Layout />}>
                        <Route index element={<Home />} />
                        <Route path="about" element={<About />} />
                        <Route path="projects" element={<Projects />} />
                        <Route path="blog" element={<Blog />} />
                        <Route path="blog/:slug" element={<BlogPost />} />
                        <Route path="contact" element={<Contact />} />
                    </Route>

                    {/* Login page without Layout */}
                    <Route path="login" element={<Login />} />

                    {/* Protected admin routes */}
                    <Route path="admin" element={<ProtectedRoute />}>
                        <Route element={<Layout />}>
                            <Route index element={<AdminDashboard />} />
                            <Route path="work-experiences" element={<AdminWorkExperiences />} />
                            <Route path="projects" element={<AdminProjects />} />
                            <Route path="skills" element={<AdminSkills />} />
                            <Route path="blog-posts" element={<AdminBlogPosts />} />
                            <Route path="contact-info" element={<AdminContactInfo />} />
                        </Route>
                    </Route>
                </Routes>
            </AuthProvider>
        </ThemeProvider>
    );
};

export default App;
