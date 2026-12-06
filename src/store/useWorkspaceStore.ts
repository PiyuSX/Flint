import { create } from "zustand"

type RequestTab = {
    id: string;
    name: string | null;
    method: string;
    url: string ;
}

type WorkspaceStore = {
    tabs: RequestTab[];
    activeTab: string | null
    setActiveTab: (id: string) => void;
    addTab: () => void;
    closeTab: (id: string) => void;
}

export const useWorkspaceStore = create<WorkspaceStore>((set) => ({
    tabs: [
        {id: "fgfgfgfffffgf",
         name: "New Request\u00A0\u00A0",
         method: "POST",
         url: ""
        },
        {id: "fgfgggfgfffff",
         name: "New Request\u00A0\u00A0",
         method: "POST",
         url: ""
        },
        {id: "fgfgfggfffffffgf",
         name: "New Request\u00A0\u00A0",
         method: "POST",
         url: ""
        }
    ],
    activeTab: null,

    setActiveTab: (id) => set({ activeTab: id}),

    addTab: () =>
        set((state) => {
            const id = crypto.randomUUID()

            return {
                tabs: [...state.tabs, {
                    id,
                    name: null,
                    method: "GET",
                    url: ""
                }],
                activeTab: id
            }
        }),

        closeTab: (id) => set((state) => {
            const tabs = state.tabs.filter((tab) => tab.id !== id);

            return {
                tabs,
                activeTab:
                 state.activeTab === id ? tabs[tabs.length - 1]?.id ?? null
                 : state.activeTab

            }
        })
}))


