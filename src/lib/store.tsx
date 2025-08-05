
'use client';
import React from 'react';

// DEPRECATED: This file and its contents are deprecated.
// All application state and data management are now handled by Firebase/Firestore
// and fetched directly in Server Components or through the useAuth hook.
// This file is kept to prevent breaking old imports but should not be used for new development.

export const useContentStore = () => {
  console.warn("useContentStore is deprecated and should not be used.");
  return {
      content: {
        models: [],
        videos: [],
        galleries: [],
        favorites: [],
        favoritePhotos: {},
        watchHistory: [],
      },
      setContent: () => {},
      addContent: () => {},
      updateContent: () => {},
      toggleFavorite: () => {},
      isFavorited: () => false,
      addWatchHistory: () => {},
      renameTag: () => {},
      deleteTag: () => {},
      mergeTags: () => {},
  }
};
