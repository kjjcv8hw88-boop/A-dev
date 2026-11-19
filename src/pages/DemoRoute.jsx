import { useEffect } from 'react'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { NICHES, previewName } from '../data/niches.js'
import DemoPage from './DemoPage.jsx'

export default function DemoRoute() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const known = Object.hasOwn(NICHES, id)
  const name = known ? previewName(params.get('name') ?? '', id) : ''
  useEffect(() => {
    if (known) document.title = `${name} — демо · Nikita.dev`
  }, [known, name])
  if (!known) return <Navigate to="/" replace />
  return <DemoPage nicheId={id} name={name} />
}
