interface NavigationButton {
  label: string
  color: string
  icon: React.ElementType
  onClick: () => void
  isActive: boolean
}

function NavigationButton({
  label,
  color,
  icon: Icon,
  onClick: handleClick,
  isActive
}: NavigationButton): React.JSX.Element {
  return (
    <button
      className={`${color} text-black font-arcade text-[21px] uppercase cursor-pointer hover:brightness-110 tracking-wider grid grid-cols-[24px_1fr_24px] gap-2 items-center px-2 h-10 w-full ${isActive ? 'ring-2 ring-white' : ''}`}
      onClick={handleClick}
    >
      <Icon />
      <span className="text-left">{label}</span>
      {isActive && <span>◀</span>}
    </button>
  )
}

export default NavigationButton
