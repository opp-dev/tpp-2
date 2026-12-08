import type {Metadata} from 'next'
import {LegalPage} from '@/components/LegalPage'

export const metadata: Metadata = {title: 'Datenschutz'}

export default function DatenschutzPage() {
  return <LegalPage id="datenschutz" fallbackTitle="Datenschutz" />
}
