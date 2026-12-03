import type { Metadata } from 'next'
import { NotFoundScreen } from '../components/NotFoundScreen'

export const metadata: Metadata = {
  title: '0x194 not found',
}

export default function NotFound() {
  return <NotFoundScreen />
}
