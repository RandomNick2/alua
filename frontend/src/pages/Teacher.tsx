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

	// Скролл к выбранному преподавателю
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
			<SearchInput
				role='teacher'
				data={searchData}
				onSelect={teacher => setSelectedId(teacher.id)}
			/>

			<TeacherDescription teachers={teachers} teacherRefs={teacherRefs} />

			<Link
				className='mt-4 px-4 py-2 border fixed bottom-4 right-4 rounded bg-[#f1f1f1] cursor-pointer'
				to='/add-teacher'
			>
				Add Teacher
			</Link>
		</div>
	);
};

export default Teacher;
