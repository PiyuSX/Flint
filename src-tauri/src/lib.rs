use serde::Serialize;
use std::time::Instant;


#[derive(Serialize)]
struct ApiResponse {
    status: u16,
    body: String,
    time_ms: u64,
    size_bytes: usize
}

#[tauri::command]
async fn send_http_request(
    method: String,
    url: String
) -> Result<ApiResponse, String> {
    let method = reqwest::Method::from_bytes(method.as_bytes())
    .map_err(|error| error.to_string())?;


    //Start before sending req 
    let start_time = Instant::now();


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

    let time_ms = start_time.elapsed().as_millis() as u64;

    let size_bytes = body.len();

    Ok(ApiResponse {
        status,
        body,
        time_ms,
        size_bytes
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
