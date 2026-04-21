import { useEffect, useRef, useState } from 'react'

type UserRole = 'student' | 'teacher'

type Item = {
	id: number
	title: string
}

interface SearchProps {
	role: UserRole
	data: Item[]
	placeholder?: string
	onSelect?: (item: Item) => void
}

export function SearchInput({
	role,
	data,
	placeholder,
	onSelect,
}: SearchProps) {
	const [query, setQuery] = useState('')
	const [debounced, setDebounced] = useState('')
	const inputRef = useRef<HTMLInputElement>(null)

	useEffect(() => {
		const timer = setTimeout(() => setDebounced(query), 300)
		return () => clearTimeout(timer)
	}, [query])

	const filtered = data.filter(item =>
		item.title.toLowerCase().includes(debounced.toLowerCase()),
	)
	const handleFocus = () => {
		const input = inputRef.current
		if (!input) return
		const length = input.value.length
		input.setSelectionRange(length, length)
	}

	return (
		<div className='relative w-full mt-4 md:w-96'>
			<input
				ref={inputRef}
				value={query}
				onChange={e => setQuery(e.target.value)}
				onFocus={handleFocus}
				placeholder={
					placeholder ||
					(role === 'student' ? '🔎Поиск студента...' : '🔎Поиск учителя...')
				}
				className='w-full rounded-lg px-4 py-2 bg-white'
			/>
			{debounced.trim() !== '' && (
				<ul className='absolute z-10 w-full mt-1 max-h-60 overflow-auto rounded-lg border bg-white shadow-lg'>
					{filtered.length > 0 ? (
						filtered.map(item => (
							<li
								key={item.id}
								onClick={() => onSelect?.(item)}
								className='cursor-pointer px-4 py-2 hover:bg-gray-100'
							>
								{item.title}
							</li>
						))
					) : (
						<li className='px-4 py-2 text-gray-400'>Ничего не найдено</li>
					)}
				</ul>
			)}
		</div>
	)
}
