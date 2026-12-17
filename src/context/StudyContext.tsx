import React, { createContext, useContext, useState } from 'react';

interface StudyContextValue {
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  isBookmarked: (id: string) => boolean;
  readItems: string[];
  markAsRead: (id: string) => void;
  isRead: (id: string) => boolean;
}

const StudyContext = createContext<StudyContextValue | undefined>(undefined);

const BOOKMARKS_KEY = 'ibn_khaldun_bookmarks';
const READ_KEY = 'ibn_khaldun_read';

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [readItems, setReadItems] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(READ_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const isBookmarked = (id: string) => bookmarks.includes(id);

  const markAsRead = (id: string) => {
    setReadItems((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(READ_KEY, JSON.stringify(next));
      return next;
    });
  };

  const isRead = (id: string) => readItems.includes(id);

  return (
    <StudyContext.Provider value={{ bookmarks, toggleBookmark, isBookmarked, readItems, markAsRead, isRead }}>
      {children}
    </StudyContext.Provider>
  );
};

export const useStudy = (): StudyContextValue => {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
};
