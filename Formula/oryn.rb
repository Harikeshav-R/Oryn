class Oryn < Formula
    desc "Library to build personalized AI powered by what you've seen, said, or heard."
    homepage "https://github.com/Harikeshav-R/oryn"
    url "https://github.com/Harikeshav-R/oryn/releases/download/v0.1.41/oryn-0.1.41-aarch64-apple-darwin.tar.gz"
    version "0.1.41"

    on_macos do
      if Hardware::CPU.arm?
        url "https://github.com/Harikeshav-R/oryn/releases/download/v#{version}/oryn-#{version}-aarch64-apple-darwin.tar.gz"
        sha256 "36f4a02555fec90ca09930cf9eec53befe7368e635f7eefdb8e54ee07fb50c06" # arm64
      else
        url "https://github.com/Harikeshav-R/oryn/releases/download/v#{version}/oryn-#{version}-x86_64-apple-darwin.tar.gz"
        sha256 "29d6c53f19f4e69e03e8dcc125aebc179f324c7cebeea898e4d51bac973b9eea" # x86_64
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

