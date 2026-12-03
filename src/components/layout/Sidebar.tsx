import { LuFolder, LuHistory, LuGlobe } from "react-icons/lu";

const Sidebar = () => {
  return (
    <div className="w-61 bg-(--bg-sidebar) p-4 border-r border-(--border-color)">
      <h1 className="text-xs font-semibold uppercase text-(--text-muted) mb-4 ">Workspace</h1>
      <div>
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150"><LuFolder size={18} /> Collections</div>
          <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150"><LuHistory size={18} /> History</div>
          <div className="flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-(--accent) cursor-pointer transition-colors duration-150"><LuGlobe size={18} /> Environments</div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;


