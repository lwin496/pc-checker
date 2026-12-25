import Sidebar from './components/Sidebar'
import { useState } from 'react'
import TitleBar from './components/TitleBar'

function App(): React.JSX.Element {
  const [activePage, setActivePage] = useState('overview')
  return (
    <div className="grid h-screen w-full grid-cols-[220px_1fr] grid-rows-[40px_1fr_32px] bg-[#080611] text-white border border-purple-500">
      <TitleBar />
      <Sidebar onNavigate={setActivePage} activePage={activePage} />
      <main className="border border-purple-500">
        <h1 className="font-arcade text-4xl uppercase">{activePage}</h1>
      </main>
      <footer className="col-span-2 border border-purple-500"></footer>
    </div>
  )
}

export default App
