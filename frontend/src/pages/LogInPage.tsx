import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { API_URL } from '../const';

const LoginPage = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const navigate = useNavigate();

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		try {
			const res = await fetch(API_URL + '/auth/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({
					email: email,
					password: password,
				}),
			});

			if (!res.ok) {
				throw new Error('Неверный email или пароль');
			}

			const data = await res.json();
			localStorage.setItem('token', data.access_token);
			navigate('/students');
			console.log('LOGIN SUCCESS:', data);
			// тут будет token
		} catch (err) {
			setError(err instanceof Error ? err.message : 'An error occurred');
		}
	};

	return (
		<div className='bg-[#80bdef] p-6 w-1/4 rounded-xl flex flex-col'>
			<img src='AdminLog.svg' alt='' className='mx-auto' />
			<h1 className='text-2xl text-[#202020] font-bold text-center'>
				Welcome!
			</h1>

			<form onSubmit={handleSubmit}>
				<div className='w-full mt-3'>
					<p className='text-xl text-[#202020] font-medium'>Email</p>
					<input
						type='email'
						value={email}
						onChange={e => setEmail(e.target.value)}
						placeholder='Enter your email'
						className='w-full px-4 py-2 bg-white border mt-1.5'
					/>
				</div>

				<div className='w-full mt-3'>
					<p className='text-xl text-[#202020] font-medium'>Password</p>
					<input
						type='password'
						value={password}
						onChange={e => setPassword(e.target.value)}
						placeholder='Enter your password'
						className='w-full px-4 py-2 bg-white border mt-1.5'
					/>
				</div>

				{error && <p className='text-red-600 mt-3 text-center'>{error}</p>}

				<button
					type='submit'
					className='bg-[#fed051] text-[rgb(32,32,32)] font-semibold text-2xl w-full p-1 rounded-md mt-6'
				>
					Log in
				</button>
			</form>
		</div>
	);
};

export default LoginPage;
