import type { ReactElement } from 'react'
import { SENI_A } from './seniA'
import { SENI_B } from './seniB'
import { SENI_C } from './seniC'

export { HIASAN } from './hiasan'
export { default as Stiker } from './Stiker'

export const SENI_BAB: Record<number, () => ReactElement> = { ...SENI_A, ...SENI_B, ...SENI_C }
