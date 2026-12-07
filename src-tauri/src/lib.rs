use serde::Serialize;


#[derive(Serialize)]
struct ApiResponse {
    status: u16,
    body: String,
}

#[tauri::command]
async fn send_http_request(
    method: String,
    url: String
) -> Result<ApiResponse, String> {
    let method = reqwest::Method::from_bytes(method.as_bytes())
    .map_err(|error| error.to_string())?;

    let response = reqwest::Client::new()
        .request(method, url)
        .send()
        .await
        .map_err(|error| error.to_string())?;

    let status = response.status().as_u16();

    let body = response
        .text()
        .await
        .map_err(|error| error.to_string())?;

    Ok(ApiResponse {
        status,
        body,
    })
}



#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
   tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            send_http_request
        ])
        .run(tauri::generate_context!())
        .expect("Error starting Tauri 😭")
}
