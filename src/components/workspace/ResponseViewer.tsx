import { flintEditorTheme } from "../../themes/flintEditorTheme";
import CodeMirror from "@uiw/react-codemirror";
import { json } from "@codemirror/lang-json";
import { IoCopySharp } from "react-icons/io5";

type ResponseViewerProps = {
  currentResponse: {
    id: string;
    status: number;
    body: string;
    time_ms: number;
    size_bytes: number;
  };
};


const handleCopy = async (body: string) => {
    try {
        await navigator.clipboard.writeText(body)
    } catch (error) {
        
    }
}

const formatTime = (time: number) => {
    return time < 1000 ? `${time.toFixed(0)} ms` : `${(time / 1000).toFixed(2)} s`
}

const formatSize = (bytes: number) => {
    return bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(2)} KB`
    : `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

const ResponseViewer = ({ currentResponse }: ResponseViewerProps) => {
  let formattedBody = currentResponse.body;

  try {
    formattedBody = JSON.stringify(JSON.parse(currentResponse.body), null, 2);
  } catch {}

  return (
    <div className="flex flex-col w-full flex-1 min-h-100">
      <div className="flex justify-between">
        <div>Body</div>
        <div className="text-(--border-focused) flex flex-col mr-6 gap-0.5 items-end">
          <div className="text-[12px] text-(--border-focused) flex flex-row gap-4">
            <p>
              Status:{" "}
              <span
                className={`${currentResponse.status === 200 ? "text-emerald-400" : "text-rose-400"}`}
              >
                {currentResponse.status}
              </span>
            </p>
            <p>
                Time:{" "}
                <span className="text-emerald-400">
                 {formatTime(currentResponse.time_ms)}
                </span>
            </p>
            <p>
                Size:{" "}
                <span className="text-emerald-400">
                 {formatSize(currentResponse.size_bytes)}
                </span>
            </p>
          </div>
          <div>
            <button className="hover:scale-115" onClick={() => handleCopy(currentResponse.body)}>
            <IoCopySharp />
            </button>
          </div>
        </div>
      </div>
      <CodeMirror
        value={formattedBody}
        maxHeight="400px"
        width="100%"
        extensions={[json(), ...flintEditorTheme]}
        editable={false}
        basicSetup={{
          lineNumbers: true,
          foldGutter: true,
          bracketMatching: true,
          highlightActiveLine: false,
        }}
      />
    </div>
  );
};

export default ResponseViewer;
