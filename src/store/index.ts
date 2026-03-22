import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { BusinessType, BUSINESS_CONFIGS, BusinessConfig } from '@/types';

interface AppState {
  // Auth
  user: {
    id: string;
    email: string;
    name: string | null;
    businessName: string | null;
    businessType: BusinessType;
    logoUrl: string | null;
    primaryColor: string;
  } | null;
  isAuthenticated: boolean;
  
  // UI State
  activeTab: 'inicio' | 'clientes' | 'agenda' | 'workspace' | 'ajustes';
  isMenuOpen: boolean;
  
  // Actions
  setUser: (user: AppState['user']) => void;
  logout: () => void;
  setActiveTab: (tab: AppState['activeTab']) => void;
  toggleMenu: () => void;
  updateBusinessType: (type: BusinessType) => void;
  updateLogo: (logoUrl: string) => void;
  updateBusinessName: (name: string) => void;
  updatePrimaryColor: (color: string) => void;
  
  // Helpers
  getBusinessConfig: () => BusinessConfig;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      activeTab: 'inicio',
      isMenuOpen: false,
      
      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      
      logout: () => set({ 
        user: null, 
        isAuthenticated: false,
        activeTab: 'inicio'
      }),
      
      setActiveTab: (tab) => set({ activeTab: tab }),
      
      toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
      
      updateBusinessType: (type) => set((state) => ({
        user: state.user ? { ...state.user, businessType: type } : null
      })),
      
      updateLogo: (logoUrl) => set((state) => ({
        user: state.user ? { ...state.user, logoUrl } : null
      })),
      
      updateBusinessName: (name) => set((state) => ({
        user: state.user ? { ...state.user, businessName: name } : null
      })),
      
      updatePrimaryColor: (color) => set((state) => ({
        user: state.user ? { ...state.user, primaryColor: color } : null
      })),
      
      // Helpers
      getBusinessConfig: () => {
        const state = get();
        const businessType = state.user?.businessType || 'fotografo';
        return BUSINESS_CONFIGS[businessType];
      },
    }),
    {
      name: 'okume-vz-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

// Auth Store
interface AuthState {
  isLoading: boolean;
  error: string | null;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isLoading: false,
  error: null,
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));

// Modal Store
interface ModalState {
  isClientModalOpen: boolean;
  isSessionModalOpen: boolean;
  isProjectModalOpen: boolean;
  isNoteModalOpen: boolean;
  isSettingsModalOpen: boolean;
  editingId: string | null;
  
  openClientModal: (id?: string) => void;
  closeClientModal: () => void;
  openSessionModal: (id?: string) => void;
  closeSessionModal: () => void;
  openProjectModal: (id?: string) => void;
  closeProjectModal: () => void;
  openNoteModal: (id?: string) => void;
  closeNoteModal: () => void;
  openSettingsModal: () => void;
  closeSettingsModal: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  isClientModalOpen: false,
  isSessionModalOpen: false,
  isProjectModalOpen: false,
  isNoteModalOpen: false,
  isSettingsModalOpen: false,
  editingId: null,
  
  openClientModal: (id) => set({ isClientModalOpen: true, editingId: id || null }),
  closeClientModal: () => set({ isClientModalOpen: false, editingId: null }),
  openSessionModal: (id) => set({ isSessionModalOpen: true, editingId: id || null }),
  closeSessionModal: () => set({ isSessionModalOpen: false, editingId: null }),
  openProjectModal: (id) => set({ isProjectModalOpen: true, editingId: id || null }),
  closeProjectModal: () => set({ isProjectModalOpen: false, editingId: null }),
  openNoteModal: (id) => set({ isNoteModalOpen: true, editingId: id || null }),
  closeNoteModal: () => set({ isNoteModalOpen: false, editingId: null }),
  openSettingsModal: () => set({ isSettingsModalOpen: true }),
  closeSettingsModal: () => set({ isSettingsModalOpen: false }),
}));
