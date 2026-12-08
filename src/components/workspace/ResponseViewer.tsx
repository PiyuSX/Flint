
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
    <div>
        <p>{currentResponse.status}</p>
        <pre>{currentResponse.body}</pre>
    </div>
  )
}

export default ResponseViewer