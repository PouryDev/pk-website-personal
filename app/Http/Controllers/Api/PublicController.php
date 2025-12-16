<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BlogPost;
use App\Models\ContactInfo;
use App\Models\Project;
use App\Models\Skill;
use App\Models\WorkExperience;

class PublicController extends Controller
{
    public function index()
    {
        return response()->json([
            'work_experiences' => WorkExperience::orderBy('order')->orderBy('start_date', 'desc')->get(),
            'projects' => Project::orderBy('order')->get(),
            'skills' => Skill::orderBy('order')->get(),
            'contact_info' => ContactInfo::getInstance(),
            'blog_posts' => BlogPost::published()->orderBy('published_at', 'desc')->limit(6)->get(),
        ]);
    }
}
