import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { NICHES, previewName } from '../data/niches.js'
import DemoPage from './DemoPage.jsx'

export default function DemoRoute() {
  const { id } = useParams()
  const [params] = useSearchParams()
  if (!Object.hasOwn(NICHES, id)) return <Navigate to="/" replace />
  return <DemoPage nicheId={id} name={previewName(params.get('name') ?? '', id)} />
}
