import { create } from 'zustand'

interface SearchStore {
  searchQuery: string
  isSearchOpen: boolean
  setSearchQuery: (query: string) => void
  setSearchOpen: (open: boolean) => void
}

export const useSearchStore = create<SearchStore>((set) => ({
  searchQuery: '',
  isSearchOpen: false,
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSearchOpen: (open) => set({ isSearchOpen: open }),
}))
