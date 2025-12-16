<?php

namespace Database\Seeders;

use App\Models\User;
use App\Models\WorkExperience;
use App\Models\Project;
use App\Models\Skill;
use App\Models\BlogPost;
use App\Models\ContactInfo;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        User::factory()->create([
            'name' => 'Admin User',
            'email' => 'admin@example.com',
            'password' => Hash::make('password'),
        ]);

        // Seed Work Experiences
        $this->seedWorkExperiences();

        // Seed Projects
        $this->seedProjects();

        // Seed Skills
        $this->seedSkills();

        // Seed Blog Posts
        $this->seedBlogPosts();

        // Seed Contact Info
        $this->seedContactInfo();
    }

    private function seedWorkExperiences(): void
    {
        $experiences = [
            [
                'company' => 'Tech Innovations Inc.',
                'position' => 'Senior Full Stack Developer',
                'description' => 'Led development of scalable web applications using React, Node.js, and Laravel. Mentored junior developers and implemented CI/CD pipelines. Improved application performance by 40% through optimization techniques.',
                'start_date' => Carbon::parse('2022-01-15'),
                'end_date' => null,
                'current' => true,
                'location' => 'San Francisco, CA',
                'order' => 1,
            ],
            [
                'company' => 'Digital Solutions LLC',
                'position' => 'Full Stack Developer',
                'description' => 'Developed and maintained multiple client projects using modern JavaScript frameworks. Collaborated with cross-functional teams to deliver high-quality software solutions. Implemented responsive designs and optimized database queries.',
                'start_date' => Carbon::parse('2020-06-01'),
                'end_date' => Carbon::parse('2021-12-31'),
                'current' => false,
                'location' => 'Remote',
                'order' => 2,
            ],
            [
                'company' => 'StartupHub',
                'position' => 'Junior Web Developer',
                'description' => 'Built user interfaces and backend APIs for startup products. Worked with React, Vue.js, and PHP. Participated in code reviews and agile development processes.',
                'start_date' => Carbon::parse('2019-03-01'),
                'end_date' => Carbon::parse('2020-05-31'),
                'current' => false,
                'location' => 'New York, NY',
                'order' => 3,
            ],
        ];

        foreach ($experiences as $experience) {
            WorkExperience::create($experience);
        }
    }

    private function seedProjects(): void
    {
        $projects = [
            [
                'title' => 'E-Commerce Platform',
                'description' => 'A full-featured e-commerce platform with payment integration, inventory management, and admin dashboard. Built with React, Node.js, and PostgreSQL.',
                'image_url' => 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
                'project_url' => 'https://example.com/ecommerce',
                'github_url' => 'https://github.com/example/ecommerce',
                'technologies' => ['React', 'Node.js', 'PostgreSQL', 'Stripe API', 'Docker'],
                'order' => 1,
            ],
            [
                'title' => 'Task Management App',
                'description' => 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features. Features include kanban boards, time tracking, and notifications.',
                'image_url' => 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800',
                'project_url' => 'https://example.com/tasks',
                'github_url' => 'https://github.com/example/task-manager',
                'technologies' => ['Vue.js', 'Laravel', 'MySQL', 'WebSockets', 'Redis'],
                'order' => 2,
            ],
            [
                'title' => 'Weather Dashboard',
                'description' => 'A beautiful weather dashboard that displays current conditions and forecasts. Includes interactive maps, weather alerts, and location-based recommendations.',
                'image_url' => 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800',
                'project_url' => 'https://example.com/weather',
                'github_url' => 'https://github.com/example/weather-dashboard',
                'technologies' => ['React', 'TypeScript', 'Chart.js', 'OpenWeather API'],
                'order' => 3,
            ],
            [
                'title' => 'Social Media Analytics Tool',
                'description' => 'Analytics dashboard for tracking social media performance across multiple platforms. Features include sentiment analysis, engagement metrics, and automated reporting.',
                'image_url' => 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                'project_url' => 'https://example.com/social-analytics',
                'github_url' => 'https://github.com/example/social-analytics',
                'technologies' => ['Next.js', 'Python', 'MongoDB', 'TensorFlow', 'AWS'],
                'order' => 4,
            ],
            [
                'title' => 'Portfolio Website',
                'description' => 'A responsive portfolio website showcasing projects, skills, and experience. Built with modern design principles and optimized for performance.',
                'image_url' => 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
                'project_url' => 'https://example.com/portfolio',
                'github_url' => 'https://github.com/example/portfolio',
                'technologies' => ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
                'order' => 5,
            ],
        ];

        foreach ($projects as $project) {
            Project::create($project);
        }
    }

    private function seedSkills(): void
    {
        $skills = [
            // Frontend
            ['name' => 'React', 'category' => 'Frontend', 'level' => 5, 'icon' => 'react', 'order' => 1],
            ['name' => 'Vue.js', 'category' => 'Frontend', 'level' => 4, 'icon' => 'vue', 'order' => 2],
            ['name' => 'TypeScript', 'category' => 'Frontend', 'level' => 5, 'icon' => 'typescript', 'order' => 3],
            ['name' => 'JavaScript', 'category' => 'Frontend', 'level' => 5, 'icon' => 'javascript', 'order' => 4],
            ['name' => 'HTML5', 'category' => 'Frontend', 'level' => 5, 'icon' => 'html5', 'order' => 5],
            ['name' => 'CSS3', 'category' => 'Frontend', 'level' => 5, 'icon' => 'css3', 'order' => 6],
            ['name' => 'Tailwind CSS', 'category' => 'Frontend', 'level' => 4, 'icon' => 'tailwind', 'order' => 7],
            ['name' => 'SASS', 'category' => 'Frontend', 'level' => 4, 'icon' => 'sass', 'order' => 8],
            
            // Backend
            ['name' => 'Laravel', 'category' => 'Backend', 'level' => 5, 'icon' => 'laravel', 'order' => 1],
            ['name' => 'PHP', 'category' => 'Backend', 'level' => 5, 'icon' => 'php', 'order' => 2],
            ['name' => 'Node.js', 'category' => 'Backend', 'level' => 4, 'icon' => 'nodejs', 'order' => 3],
            ['name' => 'Python', 'category' => 'Backend', 'level' => 4, 'icon' => 'python', 'order' => 4],
            ['name' => 'Express.js', 'category' => 'Backend', 'level' => 4, 'icon' => 'express', 'order' => 5],
            ['name' => 'RESTful APIs', 'category' => 'Backend', 'level' => 5, 'icon' => 'api', 'order' => 6],
            
            // Database
            ['name' => 'MySQL', 'category' => 'Database', 'level' => 5, 'icon' => 'mysql', 'order' => 1],
            ['name' => 'PostgreSQL', 'category' => 'Database', 'level' => 4, 'icon' => 'postgresql', 'order' => 2],
            ['name' => 'MongoDB', 'category' => 'Database', 'level' => 3, 'icon' => 'mongodb', 'order' => 3],
            ['name' => 'Redis', 'category' => 'Database', 'level' => 4, 'icon' => 'redis', 'order' => 4],
            
            // Tools & Others
            ['name' => 'Git', 'category' => 'Tools', 'level' => 5, 'icon' => 'git', 'order' => 1],
            ['name' => 'Docker', 'category' => 'Tools', 'level' => 4, 'icon' => 'docker', 'order' => 2],
            ['name' => 'AWS', 'category' => 'Tools', 'level' => 3, 'icon' => 'aws', 'order' => 3],
            ['name' => 'CI/CD', 'category' => 'Tools', 'level' => 4, 'icon' => 'cicd', 'order' => 4],
            ['name' => 'Linux', 'category' => 'Tools', 'level' => 4, 'icon' => 'linux', 'order' => 5],
        ];

        foreach ($skills as $skill) {
            Skill::create($skill);
        }
    }

    private function seedBlogPosts(): void
    {
        $posts = [
            [
                'title' => 'Getting Started with React Hooks',
                'slug' => 'getting-started-with-react-hooks',
                'content' => 'React Hooks revolutionized the way we write React components. In this comprehensive guide, we\'ll explore useState, useEffect, useContext, and custom hooks. Learn how to refactor class components to functional components and leverage the power of hooks for cleaner, more maintainable code.',
                'excerpt' => 'A comprehensive guide to React Hooks and how they can improve your React development workflow.',
                'featured_image' => 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
                'published_at' => Carbon::now()->subDays(5),
                'status' => 'published',
                'views' => 1250,
            ],
            [
                'title' => 'Building RESTful APIs with Laravel',
                'slug' => 'building-restful-apis-with-laravel',
                'content' => 'Laravel provides excellent tools for building RESTful APIs. In this tutorial, we\'ll cover API resources, authentication with Sanctum, rate limiting, and best practices for API design. We\'ll also explore how to handle CORS, versioning, and documentation.',
                'excerpt' => 'Learn how to build robust RESTful APIs using Laravel\'s powerful features and best practices.',
                'featured_image' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
                'published_at' => Carbon::now()->subDays(12),
                'status' => 'published',
                'views' => 890,
            ],
            [
                'title' => 'Modern JavaScript: ES6+ Features You Should Know',
                'slug' => 'modern-javascript-es6-features',
                'content' => 'JavaScript has evolved significantly with ES6 and beyond. This article covers arrow functions, destructuring, spread operator, async/await, modules, and more. Understanding these features is essential for modern web development.',
                'excerpt' => 'Explore the essential ES6+ features that every JavaScript developer should master.',
                'featured_image' => 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800',
                'published_at' => Carbon::now()->subDays(20),
                'status' => 'published',
                'views' => 2100,
            ],
            [
                'title' => 'Database Optimization Techniques',
                'slug' => 'database-optimization-techniques',
                'content' => 'Database performance is crucial for application scalability. Learn about indexing strategies, query optimization, connection pooling, caching, and database design principles that can significantly improve your application\'s performance.',
                'excerpt' => 'Discover proven techniques to optimize your database queries and improve application performance.',
                'featured_image' => 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
                'published_at' => Carbon::now()->subDays(30),
                'status' => 'published',
                'views' => 1560,
            ],
            [
                'title' => 'Introduction to TypeScript',
                'slug' => 'introduction-to-typescript',
                'content' => 'TypeScript brings static typing to JavaScript, making code more maintainable and less error-prone. This guide covers types, interfaces, generics, and how to gradually migrate a JavaScript project to TypeScript.',
                'excerpt' => 'A beginner-friendly introduction to TypeScript and its benefits for JavaScript development.',
                'featured_image' => 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800',
                'published_at' => null,
                'status' => 'draft',
                'views' => 0,
            ],
            [
                'title' => 'Docker for Development: A Practical Guide',
                'slug' => 'docker-for-development-guide',
                'content' => 'Docker simplifies development environments and deployment. Learn how to containerize your applications, use Docker Compose for multi-container setups, and optimize your Dockerfiles for production.',
                'excerpt' => 'Learn how to use Docker to streamline your development workflow and deployment process.',
                'featured_image' => 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800',
                'published_at' => null,
                'status' => 'draft',
                'views' => 0,
            ],
        ];

        foreach ($posts as $post) {
            BlogPost::create($post);
        }
    }

    private function seedContactInfo(): void
    {
        ContactInfo::create([
            'email' => 'contact@example.com',
            'phone' => '+1 (555) 123-4567',
            'linkedin' => 'https://linkedin.com/in/yourprofile',
            'github' => 'https://github.com/yourusername',
            'instagram' => 'https://instagram.com/yourusername',
            'stackoverflow' => 'https://stackoverflow.com/users/youruserid',
            'profile_picture_url' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
        ]);
    }
}
