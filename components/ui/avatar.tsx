"use client";

import { useState, useEffect } from "react";

import { updateProfile } from "@/app/actions/update-profile";

interface AvatarProps {
    userId: string;
    existingAvatarUrl?: string;
    existingProfile: any;
    onAvatarChange?: (newUrl: string) => void;
}

import { createClient } from "@/lib/supabase/client";
import { PencilIcon } from "lucide-react";

export const Avatar = ({ userId, existingAvatarUrl, onAvatarChange, existingProfile }: AvatarProps) => {
    const [avatarUrl, setAvatarUrl] = useState(existingAvatarUrl || "");
    const [isUploading, setIsUploading] = useState(false);
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [role, setRole] = useState("");
    const [email, setEmail] = useState("");
    const [bio, setBio] = useState("");
    const [phone, setPhone] = useState("");
    const [timeZone, setTimeZone] = useState("");
    const [preferredLanguage, setPreferredLanguage] = useState("");
    const [status, setStatus] = useState("");

    useEffect(() => {
        if (existingAvatarUrl) setAvatarUrl(existingAvatarUrl);
        if (existingProfile) {
            setFirstName(existingProfile.first_name || "");
            setLastName(existingProfile.last_name || "");
            setRole(existingProfile.role || "");
            setEmail(existingProfile.email || "");
            setBio(existingProfile.bio || "");
            setPhone(existingProfile.phone || "");
            setTimeZone(existingProfile.timezone || ""); // Fixed: was timeZone
            setPreferredLanguage(existingProfile.preferred_language || "");
            setStatus(existingProfile.status || "");
        }
    }, [existingAvatarUrl, existingProfile]);

    const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || !userId) return;
        const file = e.target.files[0];

        setIsUploading(true);

        try {
            const supabase = createClient();
            const fileExt = file.name.split(".").pop();
            const fileName = `${userId}-${Date.now()}.${fileExt}`;
            const filePath = `avatars/${fileName}`; // Make sure upload path and signed URL path match

            // Remove old avatar
            if (avatarUrl) {
                const oldFile = avatarUrl.split("/").pop()?.split("?")[0]; // Remove query string
                if (oldFile) {
                    await supabase.storage.from("avatars").remove([`avatars/${oldFile}`]);
                }
            }


            // Upload new file
            const { error: uploadError } = await supabase.storage.from("avatars").upload(filePath, file, { upsert: true });
            if (uploadError) throw uploadError;

            // Generate signed URL (1 hour)
            const { data: signedData, error: signedError } = await supabase.storage.from("avatars").createSignedUrl(filePath, 60 * 60);
            if (signedError || !signedData?.signedUrl) throw signedError || new Error("Failed to create signed URL");

            // Update local state and notify parent
            setAvatarUrl(signedData.signedUrl);
            onAvatarChange?.(signedData.signedUrl);

            // Update profile table immediately
            const formData = new FormData();
            formData.append("avatar_url", signedData.signedUrl);
            formData.append("first_name", firstName);
            formData.append("last_name", lastName);
            formData.append("role", role);
            formData.append("email", email);
            formData.append("bio", bio);
            formData.append("phone", phone);
            formData.append("timezone", timeZone);
            formData.append("preferred_language", preferredLanguage);
            formData.append("status", status);

            await updateProfile(formData);

        } catch (err: any) {
            console.error(err);
            alert(`Upload failed: ${err.message}`);
        } finally {
            setIsUploading(false);
            e.target.value = "";
        }
    };


    return (
        <div className="relative w-20 h-20 rounded-full border-[1px] border-white/[.2] flex justify-center items-center">
            {avatarUrl ? (
                <img src={avatarUrl} alt="avatar" className="w-full h-full rounded-full object-cover" />
            ) : (
                <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-600 rounded-full">
                    No Avatar
                </div>
            )}
            <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                style={{ display: "none" }}
                id="avatar-upload"
                disabled={isUploading}
            />
            <div
                className="absolute right-0 bottom-0 w-6 h-6 bg-white rounded-full flex justify-center items-center cursor-pointer"
                onClick={() => document.getElementById("avatar-upload")?.click()}
            >
                {isUploading ? (
                    <div className="w-4 h-4 border-2 border-gray-300 border-t-black rounded-full animate-spin"></div>
                ) : (
                    <PencilIcon className="w-4 h-4 text-black" />
                )}
            </div>
        </div>
    );
};
