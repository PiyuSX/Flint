import flintlogo from "../../assets/flintlogo.png"
import { LuMinus, LuSquare, LuX } from "react-icons/lu";
import { getCurrentWindow } from "@tauri-apps/api/window"



const Titlebar = () => {
    const appWindow = getCurrentWindow()

  return (
    <div 
        data-tauri-drag-region="deep"
        className="flex justify-between items-center h-10 w-full border-b-[0.5px] border-(--border-color) bg-(--bg-sidebar) px-2"
        >
        <div className="flex items-center text-sm font-semibold ml-1">
            <img src={flintlogo} alt="Flint Logo" className="h-6" />
            <span>Flint</span>
        </div>
        <div className="flex h-full ml-auto">
            <button className="hover:bg-white/10 flex items-center justify-center transition-colors p-2 w-11" onClick={() => appWindow.minimize()}>
                <LuMinus size={18} strokeWidth={1.8} />
            </button>
            <button className="hover:bg-white/10 flex items-center justify-center transition-colors p-2 w-11" onClick={() => appWindow.toggleMaximize()}>
                <LuSquare size={12} strokeWidth={1.8} />
            </button>
            <button className="hover:bg-red-500 flex items-center justify-center transition-colors p-2 w-11" onClick={() => appWindow.close()}>
                <LuX size={17} strokeWidth={1.8} />
            </button>
        </div>
    </div>

  )
}

export default Titlebar


