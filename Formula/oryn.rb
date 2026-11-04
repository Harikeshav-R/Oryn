class Oryn < Formula
    desc "Chat with an AI that knows everything about you."
    homepage "https://github.com/Harikeshav-R/oryn"
    url "https://github.com/Harikeshav-R/oryn/releases/download/v0.1.37/oryn-0.1.37-x86_64-apple-darwin.tar.gz"
    sha256 "7d0545a9217792bccd3ce585ea96c34e464112a1af85f308b272b70b870da406"
    version "0.1.37"
    
    depends_on "ffmpeg"
  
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

# cargo build --release --features metal
# tar -czf oryn-${VERSION}-x86_64-apple-darwin.tar.gz -C target/release oryn
# shasum -a 256 oryn-${VERSION}-x86_64-apple-darwin.tar.gz
# gh release upload v${VERSION} oryn-${VERSION}-x86_64-apple-darwin.tar.gz
# rm oryn-${VERSION}-x86_64-apple-darwin.tar.gz
# update the ruby code above (version and sha256)
# git add Formula/oryn.rb
# git commit -m "chore: update brew to version ${VERSION}"
# git push

# brew tap Harikeshav-R/oryn https://github.com/Harikeshav-R/oryn.git
# brew install oryn

# todo automate this in the future, not urgent for now ..

