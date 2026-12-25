import { Computer } from 'pixelarticons/react'

function TitleBar(): React.JSX.Element {
  return (
    <header className="col-span-2 flex items-center justify-between bg-sidebar border-b-2 border-outline px-4">
      <div>
        <Computer />
        <span>COREVIEW</span>
        <span>|</span>
        <span>SYSTEM MONITOR</span>
      </div>

      <div>
        <button>−</button>
        <button>□</button>
        <button>×</button>
      </div>
    </header>
  )
}

export default TitleBar
