class Oryn < Formula
    desc "Library to build personalized AI powered by what you've seen, said, or heard."
    homepage "https://github.com/Harikeshav-R/oryn"
    url "https://github.com/Harikeshav-R/oryn/releases/download/v0.1.38/oryn-0.1.38-aarch64-apple-darwin.tar.gz"
    version "0.1.38"

    on_macos do
      if Hardware::CPU.arm?
        url "https://github.com/Harikeshav-R/oryn/releases/download/v#{version}/oryn-#{version}-aarch64-apple-darwin.tar.gz"
        sha256 "15f5dc0e296e774e55e029ad7944c93064658890c933b4db42434575a975c733" # arm64
      else
        url "https://github.com/Harikeshav-R/oryn/releases/download/v#{version}/oryn-#{version}-x86_64-apple-darwin.tar.gz"
        sha256 "todo" # x86_64
      end
    end
    
    depends_on "ffmpeg"
    depends_on "tesseract"
  
    def install
        bin.install "oryn"
    end
  
    test do
      system "#{bin}/oryn", "-h"
    end
  end

# push stuff
# VERSION=0.1.35
# git tag v$VERSION
# git push origin v$VERSION
# wait linux release
# then

# cargo build --release --features metal --target aarch64-apple-darwin
# tar -czf oryn-${VERSION}-aarch64-apple-darwin.tar.gz -C target/release oryn
# shasum -a 256 oryn-${VERSION}-aarch64-apple-darwin.tar.gz
# gh release upload v${VERSION} oryn-${VERSION}-aarch64-apple-darwin.tar.gz
# rm oryn-${VERSION}-aarch64-apple-darwin.tar.gz
# update the ruby code above (version and sha256)
# git add Formula/oryn.rb
# git commit -m "chore: update brew to version ${VERSION}"
# git push

# brew tap Harikeshav-R/oryn https://github.com/Harikeshav-R/oryn.git
# brew install oryn

# todo automate this in the future, not urgent for now ..

