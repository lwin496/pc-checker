import { ElectronAPI } from '@electron-toolkit/preload'

interface PCCheckerAPI {
  getAppName: () => string
  addAppVersion: () => Promise<string>
}

declare global {
  interface Window {
    electron: ElectronAPI
    api: PCCheckerAPI
  }
}
