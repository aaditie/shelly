export interface AppWindowProps {
  onClose: () => void
  onMinimize: () => void
  zoomed: boolean
  onToggleZoom: () => void
}
