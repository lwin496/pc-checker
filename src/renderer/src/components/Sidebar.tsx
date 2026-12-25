import {
  MemoryStick,
  Home,
  Cpu,
  Gpu,
  Save,
  Wifi,
  BatteryMedium,
  Thermometer,
  Folder,
  Computer
} from 'pixelarticons/react'
import NavigationButton from './NavigationButton'

interface SidebarProps {
  onNavigate: (page: string) => void
  activePage: string
}

const navigationItems = [
  { label: 'overview', color: 'bg-overview', icon: Home },
  { label: 'CPU', color: 'bg-cpu', icon: Cpu },
  { label: 'Memory', color: 'bg-ram', icon: MemoryStick },
  { label: 'STORAGE', color: 'bg-storage', icon: Save },
  { label: 'GPU', color: 'bg-gpu', icon: Gpu },
  { label: 'NETWORK', color: 'bg-network', icon: Wifi },
  { label: 'BATTERY', color: 'bg-battery', icon: BatteryMedium },
  { label: 'TEMPERATURE', color: 'bg-temp', icon: Thermometer },
  { label: 'PROCESSES', color: 'bg-process', icon: Folder },
  { label: 'SYSTEM', color: 'bg-system', icon: Computer }
]

function Sidebar({ onNavigate, activePage }: SidebarProps): React.JSX.Element {
  return (
    <aside className="flex flex-col bg-sidebar border-r border-outline p-4 gap-4">
      <h2 className="text-overview font-arcade text-center uppercase text-3xl tracking-wide">
        Monitoring
      </h2>
      <nav className="flex flex-col gap-2">
        {navigationItems.map((item) => (
          <NavigationButton
            key={item.label}
            label={item.label}
            color={item.color}
            icon={item.icon}
            onClick={() => onNavigate(item.label)}
            isActive={activePage === item.label}
          />
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
