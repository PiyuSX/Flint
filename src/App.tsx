import Sidebar from "./components/layout/Sidebar"
import RequestTabs from "./components/workspace/RequestTabs"


const App = () => {
  return (
    <div className="flex flex-1 min-h-0">
      <Sidebar />
      <main>
        <RequestTabs />
      </main>
    </div>
  )
}

export default App