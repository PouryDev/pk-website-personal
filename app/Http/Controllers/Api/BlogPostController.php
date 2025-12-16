<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BlogPostResource;
use App\Models\BlogPost;
use Illuminate\Http\Request;

class BlogPostController extends Controller
{
    public function index()
    {
        $posts = BlogPost::published()->orderBy('published_at', 'desc')->get();
        return BlogPostResource::collection($posts);
    }

    public function adminIndex()
    {
        $posts = BlogPost::orderBy('created_at', 'desc')->get();
        return BlogPostResource::collection($posts);
    }

    public function showBySlug(string $slug)
    {
        $post = BlogPost::where('slug', $slug)->published()->firstOrFail();
        
        // Increment views
        $post->increment('views');
        
        return new BlogPostResource($post);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:blog_posts,slug',
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'featured_image' => 'nullable|url',
            'published_at' => 'nullable|date',
            'status' => 'required|in:draft,published',
        ]);

        $post = BlogPost::create($validated);
        return new BlogPostResource($post);
    }

    public function show(string $id)
    {
        $post = BlogPost::findOrFail($id);
        return new BlogPostResource($post);
    }

    public function update(Request $request, string $id)
    {
        $post = BlogPost::findOrFail($id);

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'slug' => 'nullable|string|max:255|unique:blog_posts,slug,' . $id,
            'content' => 'required|string',
            'excerpt' => 'nullable|string',
            'featured_image' => 'nullable|url',
            'published_at' => 'nullable|date',
            'status' => 'required|in:draft,published',
        ]);

        $post->update($validated);
        return new BlogPostResource($post);
    }

    public function destroy(string $id)
    {
        $post = BlogPost::findOrFail($id);
        $post->delete();

        return response()->json(['message' => 'Blog post deleted successfully']);
    }

    public function publish(string $id)
    {
        $post = BlogPost::findOrFail($id);
        $post->update([
            'status' => 'published',
            'published_at' => $post->published_at ?? now(),
        ]);

        return new BlogPostResource($post);
    }

    public function unpublish(string $id)
    {
        $post = BlogPost::findOrFail($id);
        $post->update([
            'status' => 'draft',
        ]);

        return new BlogPostResource($post);
    }
}
