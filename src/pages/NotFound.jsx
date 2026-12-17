import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="min-h-[70vh] flex items-center justify-center section-padding pt-28 sm:pt-32">
    <div className="glass p-12 text-center max-w-lg animate-fade-in-up">
      <p className="text-7xl font-extrabold gradient-text mb-4">404</p>
      <h1 className="text-2xl font-semibold mb-3">Page not found</h1>
      <p className="text-gray-400 mb-8">This query returned zero rows. Let's head back home.</p>
      <Link to="/" className="btn-primary">Back to Home</Link>
    </div>
  </div>
)

export default NotFound
