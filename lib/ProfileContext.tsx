import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { deletePhotoFile, saveCoverPhoto, saveProfilePhoto } from './photoStorage';

const STORAGE_KEY = 'project-82-ph:profile:v1';

export type SocialLink = {
  id: string;
  platform: string;
  url: string;
};

export type ProfileData = {
  photoUri: string | null;
  coverPhotoUri: string | null;
  name: string;
  bio: string;
  links: SocialLink[];
};

type ProfileContextValue = {
  loaded: boolean;
  profile: ProfileData;
  setName: (name: string) => void;
  setBio: (bio: string) => void;
  setPhoto: (sourceUri: string) => Promise<void>;
  removePhoto: () => Promise<void>;
  setCoverPhoto: (sourceUri: string) => Promise<void>;
  removeCoverPhoto: () => Promise<void>;
  addLink: (platform: string, url: string) => void;
  updateLink: (id: string, platform: string, url: string) => void;
  removeLink: (id: string) => void;
};

const ProfileContext = createContext<ProfileContextValue | null>(null);

function emptyProfile(): ProfileData {
  return { photoUri: null, coverPhotoUri: null, name: '', bio: '', links: [] };
}

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<ProfileData>(emptyProfile());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setProfile({ ...emptyProfile(), ...JSON.parse(raw) });
        }
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profile)).catch(() => {});
  }, [profile, loaded]);

  const value = useMemo<ProfileContextValue>(() => {
    const setName = (name: string) => setProfile((prev) => ({ ...prev, name }));
    const setBio = (bio: string) => setProfile((prev) => ({ ...prev, bio }));

    const setPhoto = async (sourceUri: string) => {
      const savedUri = await saveProfilePhoto(sourceUri);
      setProfile((prev) => {
        if (prev.photoUri) deletePhotoFile(prev.photoUri).catch(() => {});
        return { ...prev, photoUri: savedUri };
      });
    };

    const removePhoto = async () => {
      setProfile((prev) => {
        if (prev.photoUri) deletePhotoFile(prev.photoUri).catch(() => {});
        return { ...prev, photoUri: null };
      });
    };

    const setCoverPhoto = async (sourceUri: string) => {
      const savedUri = await saveCoverPhoto(sourceUri);
      setProfile((prev) => {
        if (prev.coverPhotoUri) deletePhotoFile(prev.coverPhotoUri).catch(() => {});
        return { ...prev, coverPhotoUri: savedUri };
      });
    };

    const removeCoverPhoto = async () => {
      setProfile((prev) => {
        if (prev.coverPhotoUri) deletePhotoFile(prev.coverPhotoUri).catch(() => {});
        return { ...prev, coverPhotoUri: null };
      });
    };

    const addLink = (platform: string, url: string) => {
      const link: SocialLink = { id: `${Date.now()}`, platform, url };
      setProfile((prev) => ({ ...prev, links: [...prev.links, link] }));
    };

    const updateLink = (id: string, platform: string, url: string) => {
      setProfile((prev) => ({
        ...prev,
        links: prev.links.map((l) => (l.id === id ? { ...l, platform, url } : l)),
      }));
    };

    const removeLink = (id: string) => {
      setProfile((prev) => ({ ...prev, links: prev.links.filter((l) => l.id !== id) }));
    };

    return {
      loaded,
      profile,
      setName,
      setBio,
      setPhoto,
      removePhoto,
      setCoverPhoto,
      removeCoverPhoto,
      addLink,
      updateLink,
      removeLink,
    };
  }, [profile, loaded]);

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
  return ctx;
}
