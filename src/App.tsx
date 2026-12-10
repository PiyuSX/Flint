import Sidebar from "./components/layout/Sidebar"
import RequestTabs from "./components/workspace/RequestTabs"
import RequestBar from "./components/workspace/RequestBar"
import ResponsePanel from "./components/workspace/ResponsePanel"
import RequestOptions from "./components/workspace/RequestOptions"

const App = () => {
  return (
    <div className="flex flex-1 min-h-0 min-w-0">
      <Sidebar />
      <main className="flex flex-1 min-w-0 flex-col">
        <RequestTabs />
        <RequestBar />
        <RequestOptions />
        <ResponsePanel />
      </main>
    </div>
  )
}

export default App