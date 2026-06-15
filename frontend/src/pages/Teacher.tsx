import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchInput } from '../components/Search';
import TeacherDescription from '../components/teachers/TeacherDescription';
import { API_URL } from '../const';

const Teacher = () => {
	const [teachers, setTeachers] = useState<any[]>([]);
	const [selectedId, setSelectedId] = useState<number | null>(null);
	const teacherRefs = useRef<Record<number, HTMLTableRowElement | null>>({});

	const fetchTeachers = async () => {
		const token = localStorage.getItem('token');
		const res = await fetch(API_URL + '/teachers', {
			headers: { Authorization: `Bearer ${token}` },
		});
		const data = await res.json();
		if (Array.isArray(data)) setTeachers(data);
	};

	useEffect(() => {
		fetchTeachers();
	}, []);

	useEffect(() => {
		if (selectedId && teacherRefs.current[selectedId]) {
			teacherRefs.current[selectedId]?.scrollIntoView({
				behavior: 'smooth',
				block: 'center',
			});
		}
	}, [selectedId]);

	const searchData = teachers.map(teacher => ({
		id: teacher.id,
		title: teacher.fullName,
	}));

	return (
		<div>
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4'>
				<h1 className='text-xl sm:text-2xl font-bold text-gray-800'>Teachers</h1>
				<Link
					className='bg-[#509cdb] hover:bg-[#3d8bcf] text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors shadow-sm text-center'
					to='/add-teacher'
				>
					+ Add Teacher
				</Link>
			</div>

			<SearchInput
				role='teacher'
				data={searchData}
				onSelect={teacher => setSelectedId(teacher.id)}
			/>

			<TeacherDescription teachers={teachers} teacherRefs={teacherRefs} />
		</div>
	);
};

export default Teacher;
