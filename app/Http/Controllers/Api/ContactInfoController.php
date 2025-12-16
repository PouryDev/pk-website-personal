<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ContactInfoResource;
use App\Models\ContactInfo;
use Illuminate\Http\Request;

class ContactInfoController extends Controller
{
    public function show()
    {
        $contactInfo = ContactInfo::getInstance();
        return new ContactInfoResource($contactInfo);
    }

    public function update(Request $request)
    {
        $contactInfo = ContactInfo::getInstance();

        $validated = $request->validate([
            'email' => 'nullable|email',
            'phone' => 'nullable|string|max:255',
            'linkedin' => 'nullable|url',
            'github' => 'nullable|url',
            'instagram' => 'nullable|url',
            'stackoverflow' => 'nullable|url',
            'profile_picture_url' => 'nullable|url',
        ]);

        $contactInfo->update($validated);
        return new ContactInfoResource($contactInfo);
    }
}
