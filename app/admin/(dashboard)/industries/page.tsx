import IndustriesClient from './IndustriesClient'

export default function IndustriesPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-900">Industries</h1>
      <p className="mt-1 text-sm text-gray-500">Industries shown on the public site.</p>
      <IndustriesClient />
    </>
  )
}
