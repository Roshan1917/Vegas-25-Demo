export default function TestPage() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">Policy Radar - Test Page</h1>
        <p className="text-gray-600 mb-8">This is a minimal test page to check loading speed</p>
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <p className="text-green-600 font-semibold">✅ Server is running!</p>
          <p className="text-sm text-gray-500 mt-2">If you can see this quickly, the server is working fine.</p>
        </div>
      </div>
    </div>
  )
}
