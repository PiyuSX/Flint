import Sidebar from "./components/layout/Sidebar"
import RequestBuilder from "./components/workspace/RequestBuilder"


const App = () => {
  return (
    <div className="flex flex-1 min-h-0">
      <Sidebar />
      <main>
        <RequestBuilder />
      </main>
    </div>
  )
}

export default App