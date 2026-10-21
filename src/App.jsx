import './App.css'
import Pages from './components/Pages'
import BooksProvider from './provider/BooksProvider'
import { ShelfProvider } from './provider/ShelfProvider'

function App() {

  return (
    <>
      <BooksProvider>
        <ShelfProvider>
          <Pages />
        </ShelfProvider>
      </BooksProvider>
    </>
  )
}

export default App
