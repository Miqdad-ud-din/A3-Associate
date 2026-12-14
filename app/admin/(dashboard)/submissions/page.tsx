import SubmissionsClient from './SubmissionsClient'

export default function SubmissionsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-900">Submissions</h1>
      <p className="mt-1 text-sm text-gray-500">Contact form submissions, newest first.</p>
      <SubmissionsClient />
    </>
  )
}
