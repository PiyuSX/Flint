import { useResponseStore } from "../../store/useResponseStore"
import { useWorkspaceStore } from "../../store/useWorkspaceStore"
import ResponseViewer from "./ResponseViewer"


const ResponsePanel = () => {

  const responses = useResponseStore((state) => state.responses)
  const activeTab = useWorkspaceStore((state) => state.activeTab)

  const currentResponse = responses.find(
    (item) => item.id === activeTab
  )

  return (
    <div className="mt-auto min-h-8 bg-(--bg-panel) border-t-[0.5px] border-(--border-color) font-extralight flex items-center">
      {currentResponse ? 
      <ResponseViewer currentResponse={currentResponse} /> :
      <h2 className="text-(--text-muted) ml-4 text-sm">Response</h2>
      }
    </div>
  )
}

export default ResponsePanel

