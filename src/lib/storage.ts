import { UserNote, UserProgress } from '@/types';

const STORAGE_KEYS = {
  PROGRESS: 'zizhi-wisdom-progress',
  NOTES: 'zizhi-wisdom-notes',
  FAVORITES: 'zizhi-wisdom-favorites'
};

export function getProgress(): UserProgress {
  if (typeof window === 'undefined') {
    return {
      dailyWisdomDate: '',
      viewedWisdoms: [],
      notes: [],
      favorites: []
    };
  }
  
  const stored = localStorage.getItem(STORAGE_KEYS.PROGRESS);
  if (stored) {
    return JSON.parse(stored);
  }
  
  return {
    dailyWisdomDate: '',
    viewedWisdoms: [],
    notes: [],
    favorites: []
  };
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(progress));
}

export function getNotes(): UserNote[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(STORAGE_KEYS.NOTES);
  return stored ? JSON.parse(stored) : [];
}

export function saveNotes(notes: UserNote[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
}

export function addNote(wisdomId: string, content: string): UserNote {
  const notes = getNotes();
  const newNote: UserNote = {
    id: `note-${Date.now()}`,
    wisdomId,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  notes.push(newNote);
  saveNotes(notes);
  
  return newNote;
}

export function updateNote(noteId: string, content: string): UserNote | null {
  const notes = getNotes();
  const index = notes.findIndex(n => n.id === noteId);
  
  if (index === -1) return null;
  
  notes[index].content = content;
  notes[index].updatedAt = new Date().toISOString();
  
  saveNotes(notes);
  return notes[index];
}

export function deleteNote(noteId: string): void {
  const notes = getNotes();
  const filtered = notes.filter(n => n.id !== noteId);
  saveNotes(filtered);
}

export function getFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  
  const stored = localStorage.getItem(STORAGE_KEYS.FAVORITES);
  return stored ? JSON.parse(stored) : [];
}

export function toggleFavorite(wisdomId: string): boolean {
  const favorites = getFavorites();
  const index = favorites.indexOf(wisdomId);
  
  if (index === -1) {
    favorites.push(wisdomId);
  } else {
    favorites.splice(index, 1);
  }
  
  localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(favorites));
  return index === -1;
}

export function isFavorite(wisdomId: string): boolean {
  return getFavorites().includes(wisdomId);
}

export function exportData(): string {
  const data = {
    progress: getProgress(),
    notes: getNotes(),
    favorites: getFavorites(),
    exportedAt: new Date().toISOString()
  };
  
  return JSON.stringify(data, null, 2);
}

export function importData(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);
    
    if (data.progress) {
      saveProgress(data.progress);
    }
    
    if (data.notes) {
      saveNotes(data.notes);
    }
    
    if (data.favorites) {
      localStorage.setItem(STORAGE_KEYS.FAVORITES, JSON.stringify(data.favorites));
    }
    
    return true;
  } catch (error) {
    console.error('Import failed:', error);
    return false;
  }
}
