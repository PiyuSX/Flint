import { LuPlus, LuX } from "react-icons/lu";

const RequestTabs = () => {


const tempTabs = [
  { method: "GET", url: "http://localhost:3000/" },
  { method: "POST", url: "http://localhost:3000/" },
  { method: "PUT", url: "http://localhost:3000/" },
  { method: "PATCH", url: "http://localhost:3000/" },
  { method: "DELETE", url: "http://localhost:3000/" },
]


 const methodColour: Record<string, string> = {
  GET: "text-emerald-500",
  POST: "text-amber-500",
  PUT: "text-blue-500",
  PATCH: "text-purple-500",
  DELETE: "text-rose-500"
 }


  return (
    <div className="flex gap-4 m-4">
      {tempTabs.map((tab) => (
        <div key={tab.method} className="flex gap-1 items-center relative group cursor-pointer">
          
          <p className={`text-[0.7rem] font-bold ${methodColour[tab.method]}`}>{tab.method}</p>

          <div className="max-w-32 overflow-hidden "
               style={{
                maskImage: "linear-gradient(to right,black 85%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to right, black 85%, transparent 100%)"
               }}
          >
            <p className="text-[0.7rem] font-extralight whitespace-nowrap">
              {tab.url}
            </p>
          </div>
          <div className="absolute right-0 bg- py-0.5 px-1 rounded-sm hover:bg-(--bg-hover) opacity-0 group-hover:opacity-100">
            <LuX size={14} strokeWidth={1.6} />
          </div>
        </div>
      ))}
    </div>
  )
}

export default RequestTabs


