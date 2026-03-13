import { describe, it, expect } from 'vitest'
import { useFinance } from '~/composables/useFinance'

describe('useFinance formatCurrency', () => {
  it('formats valid number', () => {
    const { formatCurrency } = useFinance()
    expect(formatCurrency(1000)).toMatch(/R\$\s*1\.000,00/)
  })

  it('handles NaN without ugly output', () => {
    const { formatCurrency } = useFinance()
    expect(formatCurrency(Number.NaN)).toMatch(/R\$\s*0,00/)
  })

  it('handles undefined without NaN output', () => {
    const { formatCurrency } = useFinance()
    expect(formatCurrency(undefined as unknown as number)).toMatch(/R\$\s*0,00/)
  })

  it('handles null as zero', () => {
    const { formatCurrency } = useFinance()
    expect(formatCurrency(null as unknown as number)).toMatch(/R\$\s*0,00/)
  })
})
