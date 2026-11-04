class Oryn < Formula
    desc "Chat with an AI that knows everything about you."
    homepage "https://github.com/Harikeshav-R/oryn"
    url "https://github.com/Harikeshav-R/oryn/releases/download/v0.1.35/oryn-0.1.35-x86_64-apple-darwin.tar.gz"
    sha256 "f74b35531c648db63d9fe1f52720d5b406168f6aa5ef695c2b5eff99105d260d"
    version "0.1.35"
    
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
# update the sha in the ruby code above
# git add Formula/oryn.rb
# git commit -m "chore: update brew to version ${VERSION}"
# git push

# brew tap Harikeshav-R/oryn https://github.com/Harikeshav-R/oryn.git
# brew install oryn

# todo automate this in the future, not urgent for now ..

