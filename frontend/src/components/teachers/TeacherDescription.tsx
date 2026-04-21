import React from 'react'

interface Props {
	teachers: any[]
	teacherRefs: React.MutableRefObject<Record<number, HTMLTableRowElement | null>>
}

const TeacherDescription = ({ teachers, teacherRefs }: Props) => {
	return (
		<table className='min-w-full text-left border-separate max-lg:border-spacing-1 border-spacing-8'>
			<thead>
				<tr className='text-xs font-bold text-[#424242]'>
					<th>Name</th>
					<th>Email address</th>
					<th>Class</th>
					<th>Gender</th>
					<th>Phone number</th>
					<th>Subject</th>
				</tr>
			</thead>
			<tbody>
				{teachers.map((teacher: any) => (
					<tr
						key={teacher.id}
						ref={el => { teacherRefs.current[teacher.id] = el }}
					>
						<td className='flex gap-1'>
							<img src='peopleicon.svg' alt='' />
							{teacher.fullName}
						</td>
						<td>{teacher.email || teacher.user?.email}</td>
						<td>{teacher.class}</td>
						<td>{teacher.gender}</td>
						<td>{teacher.phone}</td>
						<td>{teacher.subject}</td>
					</tr>
				))}
			</tbody>
		</table>
	)
}

export default TeacherDescription