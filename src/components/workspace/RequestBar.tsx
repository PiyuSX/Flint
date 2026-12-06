import { LuChevronDown } from "react-icons/lu";
import { useState } from "react";


const RequestBar = () => {

    
    const [showMethods, isshowMethod] = useState(false)


  return (
    <div className="mx-4 mt-6">
      <form className="flex gap-2 w-full">
        <div className="flex flex-1 min-w-0 gap-2 border p-2.5 border-(--border-focused) rounded-sm">
          <h2 className="border-r border-(--border-color) shrink-0 flex items-center gap-10 pr-2 ">
            GET
        <LuChevronDown className="text-(--border-focused)" strokeWidth={1.4}  />
          </h2>

          <input
            className="flex-1 min-w-0 focus:outline-none text-[13px] bg-transparent"
            type="text"
            placeholder="Enter URL or paste text"
          />
          <div>
            
          </div>
          
        </div>

        <button
          className="shrink-0 px-7 rounded-sm bg-(--accent) hover:bg-(--accent)/80 transition-colors"
        >
          SEND
        </button>
      </form>
    </div>
  );
};

export default RequestBar;
