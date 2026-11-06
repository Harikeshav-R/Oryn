use anyhow::Result;
use oryn_core::google::GoogleConfig;
use oryn_core::google_stream_text;

fn main() -> Result<()> {
    google_stream_text(GoogleConfig::default(), |text| {
        println!("{}", text);
        Ok(())
    })?;
    Ok(())
}
