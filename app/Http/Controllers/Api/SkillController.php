<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\SkillResource;
use App\Models\Skill;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    public function index()
    {
        $skills = Skill::orderBy('order')->get();
        return SkillResource::collection($skills);
    }

    public function adminIndex()
    {
        $skills = Skill::orderBy('order')->get();
        return SkillResource::collection($skills);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'level' => 'required|integer|min:1|max:5',
            'icon' => 'nullable|string|max:255',
            'order' => 'integer',
        ]);

        $skill = Skill::create($validated);
        return new SkillResource($skill);
    }

    public function show(string $id)
    {
        $skill = Skill::findOrFail($id);
        return new SkillResource($skill);
    }

    public function update(Request $request, string $id)
    {
        $skill = Skill::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'level' => 'required|integer|min:1|max:5',
            'icon' => 'nullable|string|max:255',
            'order' => 'integer',
        ]);

        $skill->update($validated);
        return new SkillResource($skill);
    }

    public function destroy(string $id)
    {
        $skill = Skill::findOrFail($id);
        $skill->delete();

        return response()->json(['message' => 'Skill deleted successfully']);
    }
}
