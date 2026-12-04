import {
  LuFolder,
  LuHistory,
  LuGlobe,
  LuPanelLeftClose,
  LuPanelLeftOpen,
} from "react-icons/lu";
import { useState } from "react";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div
      className={`bg-(--bg-sidebar) p-3 border-r-[0.5px] border-(--border-color) flex flex-col transition-all duration-200 ${
        isOpen ? "w-61" : "w-12"
      }`}
    >
    
        <h1 className={`${isOpen ? "visible" : "invisible"} text-xs font-semibold uppercase tracking-wide text-(--text-muted)`}>
          Workspace
        </h1>
    
      <div>
        <div className={`flex flex-col gap-1 mt-3 ${isOpen ? "" : "items-center"}`}>
          <div className={`flex items-center gap-3 rounded-md  py-1.5 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150 text-(--text-secondary)  hover:text-white ${isOpen ? "px-2.5" : "px-1.5"}`}>
            <LuFolder size={16} /> {isOpen && "Collections"}
          </div>
          <div className={`flex items-center gap-3 rounded-md  py-1.5 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150 text-(--text-secondary)  hover:text-white ${isOpen ? "px-2.5" : "px-1.5"}`}>
            <LuHistory size={16} /> {isOpen && "History"}
          </div>
          <div className={`flex items-center gap-3 rounded-md  py-1.5 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150 text-(--text-secondary)  hover:text-white ${isOpen ? "px-2.5" : "px-1.5"}`}>
            <LuGlobe size={16} /> {isOpen && "Environments"}
          </div>
        </div>
      </div>
      <div className="mt-auto">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <LuPanelLeftClose /> : <LuPanelLeftOpen />}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

