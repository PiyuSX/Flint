import HeadersEditor from "./request/HeadersEditor";
import ParamsEditor from "./request/ParamsEditor";
import { useState } from "react";

const RequestOptions = () => {
  const reqTabs = [
    { id: "params", name: "Params", component: <ParamsEditor /> },
    { id: "headers", name: "Headers", component: <HeadersEditor /> },
  ];

  const [currentReqTab, setCurrentReqTab] = useState("params");
  const currentTab = reqTabs.find((tab) => tab.id === currentReqTab);

  return (
    <div className="p-4 mt-4">
      <div className="flex text-[12px] gap-5">
        {reqTabs.map((tab) => (
          <ul
            key={tab.id}
            className={`cursor-pointer ${
              currentReqTab === tab.id ? "border-b-2 border-(--accent)" : ""
            }`}
            onClick={() => setCurrentReqTab(tab.id)}
          >
            {tab.name}
          </ul>
        ))}
      </div>

      <div className="mt-3">{currentTab?.component}</div>
    </div>
  );
};

export default RequestOptions;
