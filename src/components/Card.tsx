import type { CardTypes } from '../App'

export interface CardProps {
	cardContent: CardTypes
}

export default function Card({ cardContent }: CardProps) {
	return (
		<div className='bg-white border border-dark-gray rounded-xl p-5 space-y-5 max-w-84 shadow-block sm:max-w-96'>
			<div className='rounded-lg overflow-hidden'>
				<img
					src={cardContent.img}
					alt={`${cardContent.title.toLowerCase()}-image`}
					className='w-full object-cover aspect-video'
				/>
			</div>
			<div className='bg-yellow rounded-lg px-4 py-2 inline-flex'>
				<p className='font-bold text-dark-gray text-sm'>{cardContent.tag}</p>
			</div>
			<p className='text-dark-gray text-sm'>{cardContent.pubDate}</p>
			<h1 className='text-dark-gray font-bold text-xl md:text-2xl hover:text-yellow transition-colors cursor-pointer'>
				{cardContent.title}
			</h1>
			<p className='text-light-gray text-sm leading-relaxed font-medium'>
				{cardContent.text}
			</p>
			<div className='flex items-center gap-4'>
				<div className='w-8 h-8 rounded-full overflow-hidden'>
					<img
						src={cardContent.author.avatar}
						alt={`${cardContent.author.name}-profile-image`}
						className='w-full object-cover aspect-square'
					/>
				</div>
				<p className='text-dark-gray font-bold text-sm'>
					{cardContent.author.name}
				</p>
			</div>
		</div>
	)
}
