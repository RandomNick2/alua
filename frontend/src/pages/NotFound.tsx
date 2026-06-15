import { Link } from 'react-router-dom'

const NotFound = () => {
	return (
		<div className='min-h-screen flex flex-col items-center justify-center bg-gray-50'>
			<h1 className='text-6xl font-bold text-gray-800'>404</h1>
			<p className='text-gray-500 mt-4 text-lg'>Page not found</p>
			<Link
				to='/students'
				className='mt-6 bg-[#509cdb] hover:bg-[#3d8bcf] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors'
			>
				Go to Dashboard
			</Link>
		</div>
	)
}

export default NotFound
