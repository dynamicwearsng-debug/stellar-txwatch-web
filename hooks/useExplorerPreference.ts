'use client'

import { useEffect, useState } from 'react'
import { getSettings, onSettingsChange } from '@/lib/storage'

export type ExplorerPreference = 'stellar-expert' | 'stellarchain' | 'horizon'

const DEFAULT_EXPLORER: ExplorerPreference = 'stellar-expert'

function isExplorerPreference(value: unknown): value is ExplorerPreference {
  return value === 'stellar-expert' || value === 'stellarchain' || value === 'horizon'
}

/** The user's preferred block explorer, defaulting to Stellar Expert. */
export function useExplorerPreference(): ExplorerPreference {
  const [explorer, setExplorer] = useState<ExplorerPreference>(DEFAULT_EXPLORER)

  useEffect(() => {
    const sync = () => {
      try {
        const stored = getSettings().explorer
        if (isExplorerPreference(stored)) setExplorer(stored)
      } catch {
        // Storage may be unavailable; the default is still valid.
      }
    }
    sync()
    return onSettingsChange(sync)
  }, [])

  return explorer
}
