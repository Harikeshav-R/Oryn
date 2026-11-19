import { useState } from 'react'
import { FontGate } from '@/fonts/FontGate'
import { Foundation } from './Foundation'
import { parseParams } from './params'
import { ProductRoot } from './ProductRoot'

export function App() {
  const [initial] = useState(() => parseParams(window.location.search))
  const [theme, setTheme] = useState(initial.theme)

  return (
    <FontGate>
      <ProductRoot theme={theme} mode={initial.mode}>
        <Foundation
          theme={theme}
          onThemeChange={setTheme}
          initialFrame={initial.frame}
          initialRunning={initial.running}
        />
      </ProductRoot>
    </FontGate>
  )
}
