import ProductsClient from './ProductsClient'

export default function ProductsPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold text-gray-900">Products</h1>
      <p className="mt-1 text-sm text-gray-500">Products shown on the public site.</p>
      <ProductsClient />
    </>
  )
}
