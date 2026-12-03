import { LuFolder, LuHistory, LuGlobe, LuPanelLeftClose, LuPanelLeftOpen } from "react-icons/lu";
import { useState } from "react"


const Sidebar = () => {

    const [isOpen, setIsOpen] = useState(true)


  return (
    <div className="w-61 bg-(--bg-sidebar) p-3 border-r-[0.5px] border-(--border-color) ">
      <h1 className="text-xs font-semibold uppercase tracking-wide text-(--text-muted) mb-3 ">
        Workspace
      </h1>
      <div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150 text-(--text-secondary) hover:text-white">
            <LuFolder size={16} /> Collections
          </div>
          <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150 text-(--text-secondary) hover:text-white">
            <LuHistory size={16} /> History
          </div>
          <div className="flex items-center gap-3 rounded-md px-2.5 py-1.5 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150 text-(--text-secondary) hover:text-white">
            <LuGlobe size={16} /> Environments
          </div>
        </div>
      </div>
      <div className="mt-auto">
        <button
            onClick={() => setIsOpen(!isOpen)}
        >{isOpen ? <LuPanelLeftClose /> : <LuPanelLeftOpen />}</button>
      </div>
    </div>
  );
};

export default Sidebar;
