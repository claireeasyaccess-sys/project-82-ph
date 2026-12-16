import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

import { deletePhotoFile, savePhotoForProvince } from './photoStorage';

const STORAGE_KEY = 'project-82-ph:province-data:v2';

export type ProvinceEntry = {
  visited: boolean;
  photos: string[];
};

type DataMap = Record<string, ProvinceEntry>;

type ProvinceDataContextValue = {
  loaded: boolean;
  data: DataMap;
  isVisited: (id: string) => boolean;
  getPhotos: (id: string) => string[];
  toggleVisited: (id: string) => void;
  addPhoto: (id: string, sourceUri: string) => Promise<void>;
  removePhoto: (id: string, uri: string) => Promise<void>;
  visitedCount: number;
};

const ProvinceDataContext = createContext<ProvinceDataContextValue | null>(null);

function emptyEntry(): ProvinceEntry {
  return { visited: false, photos: [] };
}

export function ProvinceDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<DataMap>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          setData(JSON.parse(raw));
        }
      } finally {
        setLoaded(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(() => {});
  }, [data, loaded]);

  const value = useMemo<ProvinceDataContextValue>(() => {
    const isVisited = (id: string) => !!data[id]?.visited;
    const getPhotos = (id: string) => data[id]?.photos ?? [];

    const toggleVisited = (id: string) => {
      setData((prev) => {
        const entry = prev[id] ?? emptyEntry();
        return { ...prev, [id]: { ...entry, visited: !entry.visited } };
      });
    };

    const addPhoto = async (id: string, sourceUri: string) => {
      const savedUri = await savePhotoForProvince(id, sourceUri);

      setData((prev) => {
        const entry = prev[id] ?? emptyEntry();
        return {
          ...prev,
          [id]: { visited: true, photos: [...entry.photos, savedUri] },
        };
      });
    };

    const removePhoto = async (id: string, uri: string) => {
      await deletePhotoFile(uri);
      setData((prev) => {
        const entry = prev[id];
        if (!entry) return prev;
        return { ...prev, [id]: { ...entry, photos: entry.photos.filter((p) => p !== uri) } };
      });
    };

    const visitedCount = Object.values(data).filter((e) => e.visited).length;

    return { loaded, data, isVisited, getPhotos, toggleVisited, addPhoto, removePhoto, visitedCount };
  }, [data, loaded]);

  return <ProvinceDataContext.Provider value={value}>{children}</ProvinceDataContext.Provider>;
}

export function useProvinceData() {
  const ctx = useContext(ProvinceDataContext);
  if (!ctx) throw new Error('useProvinceData must be used within ProvinceDataProvider');
  return ctx;
}
