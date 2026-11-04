class Oryn < Formula
    desc "Chat with an AI that knows everything about you."
    homepage "https://github.com/Harikeshav-R/oryn"
    url "https://github.com/Harikeshav-R/oryn/releases/download/v0.1.34/oryn-0.1.34-x86_64-apple-darwin.tar.gz"
    sha256 "269e9c8149b9b6a12050e936ca7d811dbe58179d75cb5e754ada8052af7999cb"
    version "0.1.34"
    
    depends_on "ffmpeg"
  
    def install
        bin.install "oryn"
    end
  
    test do
      system "#{bin}/oryn", "-h"
    end
  end

# cargo build --release --features metal
# tar -czf oryn-0.1.34-x86_64-apple-darwin.tar.gz -C target/release oryn
# shasum -a 256 oryn-0.1.34-x86_64-apple-darwin.tar.gz
# gh release upload v0.1.34 oryn-0.1.34-x86_64-apple-darwin.tar.gz
# rm oryn-0.1.34-x86_64-apple-darwin.tar.gz

# brew tap Harikeshav-R/oryn https://github.com/Harikeshav-R/oryn.git
# brew install oryn
