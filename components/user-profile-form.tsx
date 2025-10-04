// user-profile-form.tsx
"use client";

import { useState, useEffect } from "react";

import { createClient } from "@/lib/supabase/client"; // Make sure this is your Supabase client


interface IProps {
    userId: string | undefined;
    action: (formData: FormData) => Promise<void>;
    existingProfile?: any;
}

export const UserProfileForm = ({ userId, action, existingProfile }: IProps) => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [role, setRole] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");
    const [avatarUrl, setAvatarUrl] = useState("");
    const [phone, setPhone] = useState("");
    const [timeZone, setTimeZone] = useState("");
    const [preferredLanguage, setPreferredLanguage] = useState("");
    const [status, setStatus] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [uploadingAvatar, setUploadingAvatar] = useState(false);

    // Pre-populate form with existing profile data
    useEffect(() => {
        if (existingProfile) {
            setFirstName(existingProfile.first_name || "");
            setLastName(existingProfile.last_name || "");
            setRole(existingProfile.role || "");
            setEmail(existingProfile.email || "");
            setBio(existingProfile.bio || "");
            setAvatarUrl(existingProfile.avatar_url || ""); // Fixed: was avatarUrl
            setPhone(existingProfile.phone || "");
            setTimeZone(existingProfile.timezone || ""); // Fixed: was timeZone
            setPreferredLanguage(existingProfile.preferred_language || "");
            setStatus(existingProfile.status || "");
        }
    }, [existingProfile]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!firstName.trim() || !lastName.trim()) {
            alert("Please fill in both first name and last name");
            return;
        }

        setIsSubmitting(true);

        try {
            const formData = new FormData();
            formData.append("firstName", firstName.trim());
            formData.append("lastName", lastName.trim());
            formData.append("role", role.trim());
            formData.append("email", email.trim());
            formData.append("bio", bio.trim());
            formData.append("avatar_url", avatarUrl.trim());
            formData.append("phone", phone.trim());
            formData.append("timezone", timeZone.trim()); // Fixed: was preferred_language
            formData.append("preferred_language", preferredLanguage.trim());
            formData.append("status", status.trim());

            await action(formData);
            // Success message will be handled by redirect
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Error updating profile. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="w-full">
            <h2 className="text-xl font-bold mb-4">
                {existingProfile ? "Update Personal Information" : "Create Personal Information"}
            </h2>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                    type="text"
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    disabled={isSubmitting}
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                    required
                />

                <input
                    type="text"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    disabled={isSubmitting}
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                    required
                />

                <input
                    type="text"
                    placeholder="Role (optional)"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    disabled
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                />

                <input
                    type="email"
                    placeholder="Email (optional)"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                />

                <input
                    type="text"
                    placeholder="Bio (optional)"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    disabled={isSubmitting}
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                />

                <input
                    type="text"
                    placeholder="Phone (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    disabled={isSubmitting}
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                />

                <input
                    type="text"
                    placeholder="Time Zone (optional)"
                    value={timeZone}
                    onChange={(e) => setTimeZone(e.target.value)}
                    disabled={isSubmitting}
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                />

                <select
                    name="preferredLanguage"
                    id=""
                    value={preferredLanguage}
                    onChange={(e) => setPreferredLanguage(e.target.value)}
                    disabled={isSubmitting}
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                >
                    <option value="">Select Language</option>
                    <option value="english">English</option>
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                    <option value="german">German</option>
                </select>

                <input
                    type="text"
                    placeholder="Status (optional)"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    disabled
                    className="p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-zinc-300"
                />

                <button
                    type="submit"
                    disabled={isSubmitting || uploadingAvatar || !firstName.trim() || !lastName.trim()}
                    className="p-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isSubmitting ? "Updating..." : existingProfile ? "Update Profile" : "Create Profile"}
                </button>
            </form>
        </div>
    );
};