import type {Metadata} from 'next'
import {LegalPage} from '@/components/LegalPage'

export const metadata: Metadata = {title: 'Impressum'}

export default function ImpressumPage() {
  return <LegalPage id="impressum" fallbackTitle="Impressum" />
}
