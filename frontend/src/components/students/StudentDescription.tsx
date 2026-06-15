import { useEffect, useRef } from 'react'

interface Props {
	students: any[]
	highlightedId: number | null
}

const StudentDescription = ({ students, highlightedId }: Props) => {
	const studentRefs = useRef<Record<number, HTMLTableRowElement | null>>({})

	useEffect(() => {
		if (highlightedId && studentRefs.current[highlightedId]) {
			studentRefs.current[highlightedId]?.scrollIntoView({
				behavior: 'smooth',
				block: 'center',
			})
		}
	}, [highlightedId])

	return (
		<div className='mt-6 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden'>
			<div className='overflow-x-auto'>
				<table className='w-full text-left min-w-[640px]'>
					<thead>
						<tr className='bg-gray-50 border-b border-gray-100'>
							<th className='px-4 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Name</th>
							<th className='px-4 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider'>Student ID</th>
							<th className='px-4 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell'>Email</th>
							<th className='px-4 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell'>Department</th>
							<th className='px-4 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell'>Gender</th>
							<th className='px-4 sm:px-6 py-3 sm:py-4 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell'>Phone</th>
						</tr>
					</thead>

					<tbody className='divide-y divide-gray-50'>
						{students.map(student => (
							<tr
								key={student.id}
								ref={el => {
									studentRefs.current[student.id] = el
								}}
								className={`transition-colors hover:bg-gray-50 ${
									highlightedId === student.id ? 'bg-blue-50' : ''
								}`}
							>
								<td className='px-4 sm:px-6 py-3 sm:py-4'>
									<div className='flex items-center gap-2 sm:gap-3'>
										<img src='peopleicon.svg' alt='' className='w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 p-1' />
										<span className='text-sm font-medium text-gray-800 truncate max-w-[120px] sm:max-w-none'>{student.fullName}</span>
									</div>
								</td>
								<td className='px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-600'>{student.studentId}</td>
								<td className='px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-600 hidden sm:table-cell'>{student.user?.email}</td>
								<td className='px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-600 hidden md:table-cell'>{student.department}</td>
								<td className='px-4 sm:px-6 py-3 sm:py-4 hidden lg:table-cell'>
									<span className='text-xs font-medium px-2.5 py-1 rounded-full bg-gray-100 text-gray-600'>
										{student.gender}
									</span>
								</td>
								<td className='px-4 sm:px-6 py-3 sm:py-4 text-sm text-gray-600 hidden lg:table-cell'>{student.phone}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			{students.length === 0 && (
				<div className='text-center py-12 text-gray-400'>No students found</div>
			)}
		</div>
	)
}

export default StudentDescription
