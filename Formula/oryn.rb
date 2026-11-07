class Oryn < Formula
  desc "Library to build personalized AI powered by what you've seen, said, or heard."
  homepage "https://github.com/Harikeshav-R/Oryn"
  url "https://github.com/Harikeshav-R/Oryn/releases/download/v0.1.97/oryn-0.1.97-aarch64-apple-darwin.tar.gz"
  version "0.1.97"

  on_macos do
    if Hardware::CPU.arm?
      url "https://github.com/Harikeshav-R/Oryn/releases/download/v#{version}/oryn-#{version}-aarch64-apple-darwin.tar.gz"
      sha256 "564f0927b392e6375b3964246948c20b641cdf34af5844b703287b865d5ad2f1" # arm64
    else
      url "https://github.com/Harikeshav-R/Oryn/releases/download/v#{version}/oryn-#{version}-x86_64-apple-darwin.tar.gz"
      sha256 "a6fa5c46025f35eeb0290f050f95d37614d2cd5c54f1b8ed2c381705744938be" # x86_64
    end
  end
  
  depends_on "ffmpeg"
  depends_on "bun"

  def install
    bin.install Dir["bin/*"]
    lib.install Dir["lib/*"]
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
cargo build --release --features metal,pipes --target aarch64-apple-darwin
tar -czf oryn-${VERSION}-aarch64-apple-darwin.tar.gz -C target/release oryn
shasum -a 256 oryn-${VERSION}-aarch64-apple-darwin.tar.gz
gh release upload v${VERSION} oryn-${VERSION}-aarch64-apple-darwin.tar.gz
rm oryn-${VERSION}-aarch64-apple-darwin.tar.gz
=end

# x86_64-apple-darwin
=begin
export PKG_CONFIG_PATH="/usr/local/opt/ffmpeg/lib/pkgconfig:$PKG_CONFIG_PATH"
export PKG_CONFIG_ALLOW_CROSS=1
cargo build --release --features metal,pipes --target x86_64-apple-darwin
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

# brew tap oryn-ai/oryn https://github.com/Harikeshav-R/Oryn
# brew install oryn

# todo automate this in the future, not urgent for now ..