import { NavLink } from 'react-router-dom'

export default function Sidebar() {
	return (
		<div className='bg-[#152259] w-60 flex flex-col shadow-lg'>
			<div className='px-6 py-5'>
				<h1 className='text-2xl font-bold text-white tracking-wide'>LOGO</h1>
			</div>
			<aside className='flex-1 px-4 pt-4 border-t border-white/10'>
				<nav className='flex flex-col gap-1'>
					<NavLink
						className={({ isActive }) =>
							`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
								isActive
									? 'bg-[#509cdb] text-white shadow-md'
									: 'text-white/80 hover:bg-white/10 hover:text-white'
							}`
						}
						to='/students'
					>
						<img src='teacher.svg' alt='' className='w-5 h-5' />
						Students
					</NavLink>
					<NavLink
						className={({ isActive }) =>
							`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
								isActive
									? 'bg-[#509cdb] text-white shadow-md'
									: 'text-white/80 hover:bg-white/10 hover:text-white'
							}`
						}
						to='/teachers'
					>
						<img src='teacher.svg' alt='' className='w-5 h-5' />
						Teachers
					</NavLink>
				</nav>
			</aside>
		</div>
	)
}
