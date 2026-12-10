/* eslint-disable */

import '@testing-library/jest-dom/vitest'
import {vi} from 'vitest'
import React from 'react'

vi.mock('next/link', () => ({
  default: ({children, href, ...props}) =>
    React.createElement('a', {href, ...props}, children),
}))
