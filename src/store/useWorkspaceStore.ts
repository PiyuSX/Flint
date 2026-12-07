import { create } from "zustand";
import { persist } from "zustand/middleware";

type RequestTab = {
  id: string;
  name: string | null;
  method: string;
  url: string;
};

type WorkspaceStore = {
  tabs: RequestTab[];
  activeTab: string | null;
  setActiveTab: (id: string | null) => void;
  addTab: () => void;
  closeTab: (id: string) => void;
  updateTab: (id: string, updates: Partial<Omit<RequestTab, "id">>) => void;
};

export const useWorkspaceStore = create<WorkspaceStore>()(
  persist(
    (set) => ({
      tabs: [],
      activeTab: null,

      setActiveTab: (id: string | null) => set({ activeTab: id }),

      addTab: () =>
        set((state) => {
          const id = crypto.randomUUID();

          return {
            tabs: [
              ...state.tabs,
              {
                id,
                name: "New Request\u00A0\u00A0",
                method: "GET",
                url: "",
              },
            ],
            activeTab: id,
          };
        }),

      closeTab: (id) =>
        set((state) => {
          const tabs = state.tabs.filter((tab) => tab.id !== id);

          return {
            tabs,
            activeTab:
              state.activeTab === id
                ? (tabs[tabs.length - 1]?.id ?? null)
                : state.activeTab,
          };
        }),
      updateTab: (id, updates) =>
        set((state) => ({
          tabs: state.tabs.map((tab) =>
            tab.id === id ? { ...tab, ...updates } : tab,
          ),
        })),
    }),
    {
      name: "flint-workspace",
    },
  ),
);
