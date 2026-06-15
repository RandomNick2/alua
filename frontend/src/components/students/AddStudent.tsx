import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../../const';

const AddStudent = ({}: any) => {
	const navigate = useNavigate();
	type StudentForm = {
		fullName: string;
		email: string;
		department: string;
		phone: string;
		studentId: string;
		gender: 'MALE' | 'FEMALE' | '';
	};
	const [form, setForm] = useState<StudentForm>({
		fullName: '',
		email: '',
		phone: '',
		department: '',
		studentId: '',
		gender: 'MALE',
	});

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
	) => {
		setForm({ ...form, [e.target.name]: e.target.value });
	};

	const handleSubmit = async () => {
		const token = localStorage.getItem('token');
		const res = await fetch(API_URL + '/students', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
				Authorization: `Bearer ${token}`,
			},
			body: JSON.stringify(form),
		});
		if (!res.ok) {
			const error = await res.json();
			console.log(error);
			return;
		}
		navigate('/students');
	};

	return (
		<div className='max-w-2xl'>
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 sm:mb-8'>
				<h2 className='text-xl sm:text-2xl font-bold text-gray-800'>Add Student</h2>
				<Link
					className='text-sm text-gray-500 hover:text-gray-700 transition-colors'
					to='/students'
				>
					&larr; Back to Students
				</Link>
			</div>

			<div className='bg-white rounded-xl shadow-sm border border-gray-100 p-4 sm:p-6'>
				<div className='space-y-4'>
					<div>
						<label className='text-sm font-medium text-gray-600'>Full Name</label>
						<input
							type='text'
							name='fullName'
							onChange={handleChange}
							placeholder='Enter full name'
							className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all'
						/>
					</div>

					<div>
						<label className='text-sm font-medium text-gray-600'>Email</label>
						<input
							type='email'
							name='email'
							placeholder='Enter email'
							onChange={handleChange}
							className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all'
						/>
					</div>

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<div>
							<label className='text-sm font-medium text-gray-600'>Department</label>
							<input
								type='text'
								name='department'
								onChange={handleChange}
								className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all'
								placeholder='Enter department'
							/>
						</div>
						<div>
							<label className='text-sm font-medium text-gray-600'>Gender</label>
							<select
								name='gender'
								className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all'
								onChange={handleChange}
								value={form.gender}
							>
								<option value='' disabled>Select gender</option>
								<option value='MALE'>Male</option>
								<option value='FEMALE'>Female</option>
							</select>
						</div>
					</div>

					<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
						<div>
							<label className='text-sm font-medium text-gray-600'>Student ID</label>
							<input
								type='text'
								name='studentId'
								placeholder='Enter student ID'
								onChange={handleChange}
								className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all'
							/>
						</div>
						<div>
							<label className='text-sm font-medium text-gray-600'>Phone</label>
							<input
								type='text'
								name='phone'
								placeholder='Enter phone number'
								onChange={handleChange}
								className='w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg mt-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#509cdb]/50 focus:border-[#509cdb] transition-all'
							/>
						</div>
					</div>
				</div>

				<button
					className='w-full sm:w-auto bg-[#509cdb] hover:bg-[#3d8bcf] text-white font-medium text-sm px-6 py-2.5 rounded-lg mt-6 sm:mt-8 transition-colors shadow-sm'
					onClick={handleSubmit}
				>
					Add Student
				</button>
			</div>
		</div>
	);
};

export default AddStudent;
