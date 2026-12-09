import { flintEditorTheme } from "../../themes/flintEditorTheme";
import CodeMirror from "@uiw/react-codemirror"
import { json } from "@codemirror/lang-json"

type ResponseViewerProps = {
    currentResponse: {
        id: string,
        status: number,
        body: string
    }
}


const ResponseViewer = ({currentResponse}: ResponseViewerProps) => {
    let formattedBody = currentResponse.body;

    try {
        formattedBody = JSON.stringify(
            JSON.parse(currentResponse.body),
            null,
            2
        )
    } catch {
        
    }

  return (
    <div className="flex flex-col w-full flex-1 min-h-100">
        <div className="flex justify-end ">
        <p>{currentResponse.status}</p>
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
                highlightActiveLine: false
            }}

        />
    </div>
  )
}

export default ResponseViewer
