class Oryn < Formula
    desc "Library to build personalized AI powered by what you've seen, said, or heard."
    homepage "https://github.com/Harikeshav-R/oryn"
    url "https://github.com/Harikeshav-R/oryn/releases/download/v0.1.51/oryn-0.1.51-aarch64-apple-darwin.tar.gz"
    version "0.1.51"

    on_macos do
      if Hardware::CPU.arm?
        url "https://github.com/Harikeshav-R/oryn/releases/download/v#{version}/oryn-#{version}-aarch64-apple-darwin.tar.gz"
        sha256 "cb61fde8e430dd476ce971a106f4e97a7a066c1b58d172de19a8f0bbffbca358" # arm64
      else
        url "https://github.com/Harikeshav-R/oryn/releases/download/v#{version}/oryn-#{version}-x86_64-apple-darwin.tar.gz"
        sha256 "76eb00c7bbbf4c397072534df8c2602df1177657688885f9f4df72054f46b56e" # x86_64
      end
    end
    
    depends_on "ffmpeg"
    depends_on "tesseract"
  
    def install
      bin.install "oryn"
      lib.install "liboryn.dylib"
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
# or create release
# gh release create v$VERSION --generate-notes
# then

# aarch64-apple-darwin
=begin
cargo build --release --features metal --target aarch64-apple-darwin
tar -czf oryn-${VERSION}-aarch64-apple-darwin.tar.gz -C target/release oryn
shasum -a 256 oryn-${VERSION}-aarch64-apple-darwin.tar.gz
gh release upload v${VERSION} oryn-${VERSION}-aarch64-apple-darwin.tar.gz
rm oryn-${VERSION}-aarch64-apple-darwin.tar.gz
=end

# x86_64-apple-darwin
=begin
export PKG_CONFIG_PATH="/usr/local/opt/ffmpeg/lib/pkgconfig:$PKG_CONFIG_PATH"
export PKG_CONFIG_ALLOW_CROSS=1
cargo build --release --features metal --target x86_64-apple-darwin
tar -czf oryn-${VERSION}-x86_64-apple-darwin.tar.gz -C target/release oryn
shasum -a 256 oryn-${VERSION}-x86_64-apple-darwin.tar.gz
gh release upload v${VERSION} oryn-${VERSION}-x86_64-apple-darwin.tar.gz
rm oryn-${VERSION}-x86_64-apple-darwin.tar.gz
=end

# update the ruby code above (version and sha256)
=begin
git add Formula/oryn.rb
git commit -m "chore: update brew to version ${VERSION}"
git push
=end

# brew tap Harikeshav-R/oryn https://github.com/Harikeshav-R/oryn.git
# brew install oryn

# todo automate this in the future, not urgent for now ..

