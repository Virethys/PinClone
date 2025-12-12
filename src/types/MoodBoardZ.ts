export interface Pin {
  _id: string;
  title: string;
  description?: string;
  imageUrl: string;
  boardId: string;
  tags: string[];
  mood?: string;
  createdAt: string;
  userId: string;
}

export interface Board {
  _id: string;
  name: string;
  description?: string;
  coverImage?: string;
  isPrivate: boolean;
  pins: Pin[];
  createdAt: string;
  userId: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  color: string;
}

export type Mood = 'minimal' | 'vibrant' | 'dark' | 'pastel' | 'vintage' | 'modern';

export const MOODS: { value: Mood; label: string; color: string }[] = [
  { value: 'minimal', label: 'Minimal', color: '#E5E5E5' },
  { value: 'vibrant', label: 'Vibrant', color: '#FF6B6B' },
  { value: 'dark', label: 'Dark', color: '#2D3436' },
  { value: 'pastel', label: 'Pastel', color: '#DFE6E9' },
  { value: 'vintage', label: 'Vintage', color: '#FFEAA7' },
  { value: 'modern', label: 'Modern', color: '#74B9FF' },
];
