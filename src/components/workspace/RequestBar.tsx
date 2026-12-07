import { LuChevronDown } from "react-icons/lu";
import { useState } from "react";
import { HTTP_METHODS } from "../../constants/http";
import { useWorkspaceStore } from "../../store/useWorkspaceStore";


const RequestBar = () => {

    const tabs = useWorkspaceStore((state) => state.tabs)
    const activeTab = useWorkspaceStore((state) => state.activeTab)


    const currentTab = tabs.find((tab) => tab.id === activeTab )
    
    const [showMethods, isshowMethod] = useState(false)

    const methodInfo = HTTP_METHODS.find(
      (item) => item.method === currentTab?.method
  )

  return (
    <div className="mx-4 mt-6">
      <form className="flex gap-2 w-full relative">
        <div className="flex flex-1 min-w-0 gap-2 border p-2.5 border-(--border-focused) rounded-sm">
          <button
          type="button"
          onClick={() => isshowMethod(!showMethods)}
          className={`border-r border-(--border-color) shrink-0 flex items-center gap-10 pr-2 font-semibold text-sm ${methodInfo?.color}`}>
            {currentTab?.method}
        <LuChevronDown className="text-(--border-focused)" strokeWidth={1.4}  />
          </button>

          <input
            className="flex-1 min-w-0 focus:outline-none text-[13px] bg-transparent"
            type="text"
            placeholder="Enter URL or paste text"
            value={currentTab?.url || ""}
          />
          {showMethods && 
          <div className="absolute top-12.5 left-0 bg-(--bg-sidebar) p-4 rounded-sm text-sm pr-10">
            <div className="flex flex-col items-start gap-4">
            {HTTP_METHODS.map((item) => (
              <button type="button" className={`${item.color} cursor-pointer font-semibold`} key={item.method}>{item.method}</button>
            ))}
            </div>
          </div> }
          
          
        </div>

        <button
          className="shrink-0 px-7 rounded-sm bg-(--accent) hover:bg-(--accent)/80 transition-colors"
        >
          SEND
        </button>
      </form>
    </div>
  );
};

export default RequestBar;
