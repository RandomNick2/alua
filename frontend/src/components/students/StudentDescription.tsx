import { useEffect, useRef } from 'react'

interface Props {
	students: any[]
	highlightedId: number | null
}

const StudentDescription = ({ students, highlightedId }: Props) => {
	// 1️⃣ refs должны быть ОБЪЯВЛЕНЫ ДО useEffect
	const studentRefs = useRef<Record<number, HTMLTableRowElement | null>>({})

	// 2️⃣ Один useEffect, не два
	useEffect(() => {
		if (highlightedId && studentRefs.current[highlightedId]) {
			studentRefs.current[highlightedId]?.scrollIntoView({
				behavior: 'smooth',
				block: 'center',
			})
		}
	}, [highlightedId])

	return (
		<table className='min-w-full text-left border-separate border-spacing-6'>
			<thead>
				<tr className='text-xs font-bold text-[#424242]'>
					<th>Name</th>
					<th>Student ID</th>
					<th>Email address</th>
					<th>Department</th>
					<th>Gender</th>
					<th>Phone number</th>
				</tr>
			</thead>

			<tbody className='text-sm text-[#4f4f4f]'>
				{students.map(student => (
					<tr
						key={student.id}
						ref={el => {
							studentRefs.current[student.id] = el
						}}
					>
						<td className='flex gap-1'>
							<img src='peopleicon.svg' alt='' />
							{student.fullName}
						</td>

						<td>{student.studentId}</td>

						<td>{student.user?.email}</td>

						<td>{student.department}</td>

						<td>{student.gender}</td>

						<td>{student.phone}</td>
					</tr>
				))}
			</tbody>
		</table>
	)
}

export default StudentDescription
