import './App.css'
import Pages from './components/Pages'
import BooksProvider from './provider/BooksProvider'

function App() {

  return (
    <>
      <BooksProvider>
        <Pages />
      </BooksProvider>
    </>
  )
}

export default App
