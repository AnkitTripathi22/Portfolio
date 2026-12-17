'use client';

import React, { useState, useEffect } from 'react';

interface Profile {
  name: string;
  role: string;
  experience: string;
  location: string;
  bio: string;
}

export default function MyProfile() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const response = await fetch('/api/profile');
        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }
        const data: Profile = await response.json();
        setProfile(data);
      } catch (err: any) {
        setError(err.message || 'Error while fetching data');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <h2>Loading profile...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5 text-danger">
        <h3>Error: {error}</h3>
        <p>Could not load profile data.</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container py-5">
        <h2>No profile found.</h2>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="card shadow-sm p-4 col-md-8 mx-auto">
        <h1 className="text-primary">{profile.name}</h1>
        <h4 className="text-muted mb-3">{profile.role}</h4>
        <p className="lead">{profile.bio}</p>
        <hr />
        <p className="mb-2">
          <strong>Experience:</strong> {profile.experience}
        </p>
        <p className="mb-0">
          <strong>Location:</strong> {profile.location}
        </p>
      </div>
    </div>
  );
}
