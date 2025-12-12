import { Board, Pin, Category } from '@/types/MoodBoardZ';

// ================================================
// API CONFIGURATION
// Change this to your ExpressJS backend URL
// ================================================
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper to get auth headers
const getAuthHeaders = () => {
  const token = localStorage.getItem('auth_token');
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
  };
};

// Mock data untuk development
const mockBoards: Board[] = [
  {
    _id: '1',
    name: 'Design Inspiration',
    description: 'Beautiful UI/UX designs',
    coverImage: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400',
    isPrivate: false,
    pins: [],
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '2',
    name: 'Architecture',
    description: 'Modern architecture ideas',
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400',
    isPrivate: false,
    pins: [],
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '3',
    name: 'Nature',
    description: 'Beautiful landscapes',
    coverImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400',
    isPrivate: true,
    pins: [],
    createdAt: new Date().toISOString(),
    userId: '1',
  },
];

const mockPins: Pin[] = [
  {
    _id: '1',
    title: 'Minimalist Workspace',
    description: 'Clean and productive desk setup',
    imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=600',
    boardId: '1',
    tags: ['workspace', 'minimal', 'productivity'],
    mood: 'minimal',
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '2',
    title: 'Modern Building',
    description: 'Stunning contemporary architecture',
    imageUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600',
    boardId: '2',
    tags: ['architecture', 'modern', 'building'],
    mood: 'modern',
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '3',
    title: 'Mountain Sunset',
    description: 'Golden hour in the mountains',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600',
    boardId: '3',
    tags: ['nature', 'sunset', 'mountains'],
    mood: 'vibrant',
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '4',
    title: 'Vintage Camera',
    description: 'Classic photography equipment',
    imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600',
    boardId: '1',
    tags: ['vintage', 'camera', 'photography'],
    mood: 'vintage',
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '5',
    title: 'Abstract Art',
    description: 'Colorful abstract painting',
    imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600',
    boardId: '1',
    tags: ['art', 'abstract', 'colorful'],
    mood: 'vibrant',
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '6',
    title: 'Cozy Interior',
    description: 'Warm and inviting living space',
    imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
    boardId: '1',
    tags: ['interior', 'cozy', 'home'],
    mood: 'pastel',
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '7',
    title: 'Dark Moody Portrait',
    description: 'Dramatic lighting photography',
    imageUrl: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600',
    boardId: '1',
    tags: ['portrait', 'dark', 'moody'],
    mood: 'dark',
    createdAt: new Date().toISOString(),
    userId: '1',
  },
  {
    _id: '8',
    title: 'Tropical Beach',
    description: 'Paradise island vibes',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600',
    boardId: '3',
    tags: ['beach', 'tropical', 'vacation'],
    mood: 'vibrant',
    createdAt: new Date().toISOString(),
    userId: '1',
  },
];

const mockCategories: Category[] = [
  { _id: '1', name: 'Design', slug: 'design', color: '#FF6B6B' },
  { _id: '2', name: 'Photography', slug: 'photography', color: '#4ECDC4' },
  { _id: '3', name: 'Art', slug: 'art', color: '#FFE66D' },
  { _id: '4', name: 'Architecture', slug: 'architecture', color: '#95E1D3' },
  { _id: '5', name: 'Nature', slug: 'nature', color: '#A8E6CF' },
  { _id: '6', name: 'Fashion', slug: 'fashion', color: '#DDA0DD' },
];

// Simulasi delay network
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// API Service - ganti dengan real API calls saat backend siap
export const api = {
  // Boards
  getBoards: async (): Promise<Board[]> => {
    await delay(300);
    return mockBoards;
  },

  getBoard: async (id: string): Promise<Board | null> => {
    await delay(200);
    return mockBoards.find(b => b._id === id) || null;
  },

  createBoard: async (board: Omit<Board, '_id' | 'createdAt' | 'pins'>): Promise<Board> => {
    await delay(300);
    const newBoard: Board = {
      ...board,
      _id: Date.now().toString(),
      pins: [],
      createdAt: new Date().toISOString(),
    };
    mockBoards.push(newBoard);
    return newBoard;
  },

  updateBoard: async (id: string, updates: Partial<Board>): Promise<Board | null> => {
    await delay(300);
    const index = mockBoards.findIndex(b => b._id === id);
    if (index === -1) return null;
    mockBoards[index] = { ...mockBoards[index], ...updates };
    return mockBoards[index];
  },

  deleteBoard: async (id: string): Promise<boolean> => {
    await delay(300);
    const index = mockBoards.findIndex(b => b._id === id);
    if (index === -1) return false;
    mockBoards.splice(index, 1);
    return true;
  },

  // Pins
  getPins: async (filters?: { boardId?: string; mood?: string; tag?: string }): Promise<Pin[]> => {
    await delay(300);
    let pins = [...mockPins];
    if (filters?.boardId) {
      pins = pins.filter(p => p.boardId === filters.boardId);
    }
    if (filters?.mood) {
      pins = pins.filter(p => p.mood === filters.mood);
    }
    if (filters?.tag) {
      pins = pins.filter(p => p.tags.includes(filters.tag));
    }
    return pins;
  },

  getPin: async (id: string): Promise<Pin | null> => {
    await delay(200);
    return mockPins.find(p => p._id === id) || null;
  },

  createPin: async (pin: Omit<Pin, '_id' | 'createdAt'>): Promise<Pin> => {
    await delay(500);
    const newPin: Pin = {
      ...pin,
      _id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    mockPins.unshift(newPin);
    return newPin;
  },

  updatePin: async (id: string, updates: Partial<Pin>): Promise<Pin | null> => {
    await delay(300);
    const index = mockPins.findIndex(p => p._id === id);
    if (index === -1) return null;
    mockPins[index] = { ...mockPins[index], ...updates };
    return mockPins[index];
  },

  deletePin: async (id: string): Promise<boolean> => {
    await delay(300);
    const index = mockPins.findIndex(p => p._id === id);
    if (index === -1) return false;
    mockPins.splice(index, 1);
    return true;
  },

  // Categories
  getCategories: async (): Promise<Category[]> => {
    await delay(200);
    return mockCategories;
  },

  // Image Upload (mock - integrate dengan backend Anda)
  uploadImage: async (file: File): Promise<string> => {
    await delay(1000);
    // Mock: return object URL for preview
    return URL.createObjectURL(file);
  },
};
