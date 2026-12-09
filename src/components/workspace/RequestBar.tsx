import { LuChevronDown } from "react-icons/lu";
import { useState } from "react";
import { HTTP_METHODS } from "../../constants/http";
import { useWorkspaceStore } from "../../store/useWorkspaceStore";
import { invoke } from "@tauri-apps/api/core";
import { useResponseStore } from "../../store/useResponseStore";


type ApiResponse = {
  status: number,
  body: string,
  time_ms: number,
  size_bytes: number
}

const RequestBar = () => {
  const saveResponse = useResponseStore((state) => state.saveResponse)

  const tabs = useWorkspaceStore((state) => state.tabs);
  const activeTab = useWorkspaceStore((state) => state.activeTab);
  const updateTab = useWorkspaceStore((state) => state.updateTab);


  const currentTab = tabs.find((tab) => tab.id === activeTab);

  const [showMethods, setShowMethod] = useState(false);

  const methodInfo = HTTP_METHODS.find(
    (item) => item.method === currentTab?.method,
  );


  //Handling Request send
  const handleSend = async () => {
    if (!currentTab || !currentTab.url.trim()) return

    try {
      const result = await invoke<ApiResponse>("send_http_request", {
        method: currentTab.method,
        url: currentTab.url
      })

      saveResponse(currentTab.id, result)
      
    } catch (error) {
      console.error("Req Failed:", error)
    }
  } 

  return (
    <div className="mx-4 mt-6">
      <form 
        className="flex gap-2 w-full relative"
        onSubmit={(e) => {
          e.preventDefault()
          handleSend()
        }}
        >
        <div className="flex flex-1 min-w-0 gap-2 border p-2.5 border-(--border-focused) rounded-sm">
          <button
            type="button"
            onClick={() => setShowMethod(!showMethods)}
            className={`border-r border-(--border-color) shrink-0 flex items-center gap-10 pr-2 font-semibold text-sm ${methodInfo?.color}`}
          >
            {currentTab?.method}
            <LuChevronDown
              className="text-(--border-focused)"
              strokeWidth={1.4}
            />
          </button>

          <input
            type="text"
            value={currentTab?.url || ""}
            onChange={(e) => {
                if (!currentTab) return;

                updateTab(currentTab.id, { url: e.target.value });
              
            }}
            className="flex-1 min-w-0 focus:outline-none text-[13px] bg-transparent"
            placeholder="Enter URL or paste text"
          />
          {showMethods && (
            <div className="absolute top-12.5 left-0 bg-(--bg-sidebar) p-4 rounded-sm text-sm pr-10">
              <div className="flex flex-col items-start gap-4">
                {HTTP_METHODS.map((item) => (
                  <button
                    type="button"
                    onClick={() => {
                        if (!currentTab) return;

                        updateTab(currentTab.id, { method: item.method });
                      

                      setShowMethod(false);
                    }}
                    className={`${item.color} cursor-pointer font-semibold`}
                    key={item.method}
                  >
                    {item.method}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <button
         type="submit"
         className="shrink-0 px-7 rounded-sm bg-(--accent) hover:bg-(--accent)/80 transition-colors">
          SEND
        </button>
      </form>
    </div>
  );
};

export default RequestBar;
