use std::path::Path;
use anyhow::Result;
use dirs::home_dir;
use oryn_core::{download_pipe, run_pipe};
use tracing::info;
use tracing_subscriber::{fmt, prelude::*, EnvFilter};

// ollama run nemotron-mini:4b-instruct-q4_k_m
// cargo run --package oryn-core --example simple-node-api-pipe --features metal --features pipes 

#[tokio::main]
async fn main() -> Result<()> {
    let console_layer = fmt::layer()
        .with_writer(std::io::stdout)
        .with_filter(EnvFilter::new("info"));
    tracing_subscriber::registry().with(console_layer).init();

    // Set up the path to the oryn directory
    let oryn_dir = home_dir().unwrap().join(".oryn");

    // The name of the pipe (folder name in examples)
    let pipe_url = "oryn-core/examples/simple-node-api-pipe";
    let pipe_name = Path::new(pipe_url).file_name().unwrap().to_str().unwrap();
    info!("Starting the simple Node.js API pipe...");

    // download the pipe
    download_pipe(pipe_url, oryn_dir.clone()).await?;

    // Run the pipe
    match run_pipe(pipe_name, oryn_dir).await {
        Ok(_) => println!("Pipe execution completed successfully."),
        Err(e) => eprintln!("Error executing pipe: {}", e),
    }

    Ok(())
}
