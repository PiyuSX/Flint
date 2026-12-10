import { useState } from "react";
import { IoCheckbox, IoSquareOutline } from "react-icons/io5";

type HeaderRow = {
  key: string;
  value: string;
  show: boolean;
};

const HeadersEditor = () => {
  const [rows, setRows] = useState<HeaderRow[]>([
    { key: "", value: "", show: true },
  ]);

  const handleHeaderChange = (
    index: number,
    field: "key" | "value",
    value: string,
  ) => {
    setRows((prevRows) => {
      const updatedRows = prevRows.map((row, i) =>
        i === index ? { ...row, [field]: value } : row,
      );

      while (
        updatedRows.length > 1 &&
        updatedRows[updatedRows.length - 1].key.trim() === "" &&
        updatedRows[updatedRows.length - 1].value.trim() === ""
      ) {
        updatedRows.pop();
      }

      const lastRow = updatedRows[updatedRows.length - 1];

      if (lastRow.key.trim() !== "" || lastRow.value.trim() !== "") {
        updatedRows.push({ key: "", value: "", show: true });
      }

      return updatedRows;
    });
  };

  const toggleHeader = (index: number) => {
    setRows((prevRows) =>
      prevRows.map((row, i) =>
        i === index ? { ...row, show: !row.show } : row,
      ),
    );
  };

  return (
    <div className="w-full p-4">
      <h2 className="text-[12px] text-(--text-muted)">Headers</h2>
      <form className="mt-1 border-l-[0.5px] border-t-[0.5px] border-(--border-color)">
        {rows.map((row, index) => (
          <div className="flex items-center" key={index}>
            <div
              className="cursor-pointer text-(--text-secondary) border-r-[0.5px] border-b-[0.5px] border-(--border-color) p-0.5"
              onClick={() => toggleHeader(index)}
            >
              {row.show ? (
                <IoCheckbox size={23} />
              ) : (
                <IoSquareOutline size={23} />
              )}
            </div>
            <input
              className="w-full border-r-[0.5px] border-b-[0.5px] border-(--border-color) placeholder:text-sm placeholder:px-1 focus:outline-none px-1 py-1 text-(--text-primary) text-sm font-extralight "
              placeholder="key"
              value={row.key}
              onChange={(e) => handleHeaderChange(index, "key", e.target.value)}
            ></input>
            <input
              className="w-full border-r-[0.5px] border-b-[0.5px] border-(--border-color) placeholder:text-sm placeholder:px-1 focus:outline-none px-1 py-1 text-(--text-primary) text-sm font-extralight "
              placeholder="value"
              value={row.value}
              onChange={(e) =>
                handleHeaderChange(index, "value", e.target.value)
              }
            ></input>
          </div>
        ))}
      </form>
    </div>
  );
};

export default HeadersEditor;

