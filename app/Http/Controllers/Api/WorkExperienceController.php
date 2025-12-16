<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\WorkExperienceResource;
use App\Models\WorkExperience;
use Illuminate\Http\Request;

class WorkExperienceController extends Controller
{
    public function index()
    {
        $experiences = WorkExperience::orderBy('order')->orderBy('start_date', 'desc')->get();
        return WorkExperienceResource::collection($experiences);
    }

    public function adminIndex()
    {
        $experiences = WorkExperience::orderBy('order')->orderBy('start_date', 'desc')->get();
        return WorkExperienceResource::collection($experiences);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date|after:start_date',
            'current' => 'boolean',
            'location' => 'nullable|string|max:255',
            'order' => 'integer',
        ]);

        $experience = WorkExperience::create($validated);
        return new WorkExperienceResource($experience);
    }

    public function show(string $id)
    {
        $experience = WorkExperience::findOrFail($id);
        return new WorkExperienceResource($experience);
    }

    public function update(Request $request, string $id)
    {
        $experience = WorkExperience::findOrFail($id);

        $validated = $request->validate([
            'company' => 'required|string|max:255',
            'position' => 'required|string|max:255',
            'description' => 'nullable|string',
            'start_date' => 'required|date',
            'end_date' => 'nullable|date|after:start_date',
            'current' => 'boolean',
            'location' => 'nullable|string|max:255',
            'order' => 'integer',
        ]);

        $experience->update($validated);
        return new WorkExperienceResource($experience);
    }

    public function destroy(string $id)
    {
        $experience = WorkExperience::findOrFail($id);
        $experience->delete();

        return response()->json(['message' => 'Work experience deleted successfully']);
    }
}
