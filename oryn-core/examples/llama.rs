use anyhow::Result;
use oryn_core::llama::LlamaInitConfig;
use oryn_core::llama_stream_text;

fn main() -> Result<()> {
    llama_stream_text(LlamaInitConfig::default(), |text| {
        println!("{}", text);
        Ok(())
    })?;
    Ok(())
}
