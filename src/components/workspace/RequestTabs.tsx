import { LuPlus, LuX } from "react-icons/lu";
import { useWorkspaceStore } from "../../store/useWorkspaceStore";

const RequestTabs = () => {


  const tabs = useWorkspaceStore((state) => state.tabs)
  const activeTab = useWorkspaceStore((state) => state.activeTab)
  const setActiveTab = useWorkspaceStore((state) => state.setActiveTab)
  const addTab = useWorkspaceStore((state) => state.addTab)
  const closeTab = useWorkspaceStore((state) => state.closeTab)


 const methodColour: Record<string, string> = {
  GET: "text-emerald-500",
  POST: "text-amber-500",
  PUT: "text-blue-500",
  PATCH: "text-purple-500",
  DELETE: "text-rose-500"
 }
 
 

  return (
    <div className="flex  relative w-full ">
     <div className="absolute top-11 -left-65  border-b-[0.5px] w-screen border-(--border-color) mx-3" />
      {tabs.map((tab) => (
        <div 
        onClick={() => setActiveTab(tab.id)}
        key={tab.id} 
        className={`flex gap-2 items-center relative group cursor-pointer shrink-0 px-3  border-r border-(--border-color) py-3 ${activeTab === tab.id ? "bg-(--bg-panel)" : ""}`} >
          {activeTab === tab.id && 
          <>
            <div className="absolute border-t-2 border-(--accent) w-full top-0 left-0" />
            <div className="absolute border-b border-(--bg-panel) w-full  bottom-0 left-0" />
          </>
          }


          <p className={`px-1.5 py-0.5 rounded bg-current/10 shadow-[0_0_12px_currentColor]/10 text-[0.7rem] font-bold ${methodColour[tab.method]}`}>{tab.method}</p>

          <div className="max-w-32 overflow-hidden"
               style={{
                maskImage: "linear-gradient(to right,black 85%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to right, black 85%, transparent 100%)"
               }}
          >
            <p className="text-[0.7rem] font-extralight whitespace-nowrap">
              {tab.name || tab.url || "New Request\u00A0\u00A0"}
            </p>
          </div>
          <div className={`absolute right-0 bg- py-0.5 px-1 rounded-sm hover:bg-(--bg-hover) opacity-0 group-hover:opacity-100  mr-1 ${activeTab == tab.id ? "bg-(--bg-panel)" : "bg-(--bg-main)"}`}>
            <LuX size={14} strokeWidth={1.6} />
          </div>
        </div>
      ))}
      <div className="hover:bg-(--bg-hover) p-1 ml-2 rounded-sm cursor-pointer my-auto">
        <LuPlus size={18} strokeWidth={1.8}  />
      </div>
     
    </div>
  )
}

export default RequestTabs
