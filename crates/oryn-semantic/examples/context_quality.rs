// oryn — AI that knows everything you've seen, said, or heard
// https://oryn.dev

#[path = "../evals/quality/mod.rs"]
mod quality;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    println!("{}", serde_json::to_string_pretty(&quality::evaluate()?)?);
    Ok(())
}
