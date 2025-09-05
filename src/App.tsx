import Card from './components/Card'
import cardContent from './data.json'

export interface CardTypes {
	title: string
	img: string
	pubDate: string
	tag: string
	text: string
	author: {
		name: string
		avatar: string
	}
}

function App() {
	return (
		<div className='grid place-content-center bg-yellow h-screen w-full px-1.5 sm:px-0'>
			<Card cardContent={cardContent} />
		</div>
	)
}

export default App
