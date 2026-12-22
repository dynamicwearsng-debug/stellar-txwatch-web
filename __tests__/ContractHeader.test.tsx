// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import ContractHeader from '@/components/ContractHeader'
import { STORAGE_KEYS } from '@/lib/storageKeys'
import type { WatchedContract } from '@/types'

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
}))

vi.mock('next/dynamic', () => ({
  default: () => function MockDynamic() {
    return null
  },
}))

const contract: WatchedContract = {
  id: 'contract-1',
  label: 'Test Contract',
  contract_id: 'C' + 'A'.repeat(55),
  network: 'testnet',
  rules: [],
  webhook_url: 'https://example.com/webhook',
  created_at: 0,
  updated_at: 0,
}

function renderHeader() {
  return render(
    <ContractHeader
      contract={contract}
      onEditDetails={vi.fn()}
      onEditRules={vi.fn()}
      onDelete={vi.fn()}
    />,
  )
}

describe('ContractHeader explorer link', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('links to Stellar Expert by default', async () => {
    renderHeader()

    const link = await screen.findByRole('link', { name: /Stellar Expert/i })
    expect(link).toHaveAttribute(
      'href',
      `https://stellar.expert/explorer/testnet/contract/${contract.contract_id}`,
    )
    expect(link).toHaveAttribute('target', '_blank')
  })

  it('respects the explorer preference from settings', async () => {
    localStorage.setItem(
      STORAGE_KEYS.SETTINGS,
      JSON.stringify({ explorer: 'stellarchain' }),
    )

    renderHeader()

    await waitFor(() => {
      const link = screen.getByRole('link', { name: /StellarChain/i })
      expect(link).toHaveAttribute(
        'href',
        `https://stellarchain.io/testnet/contract/${contract.contract_id}`,
      )
    })
  })
})
