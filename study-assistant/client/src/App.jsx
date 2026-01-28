
import Nav from './pages/Nav'
import useNavigate from './hooks/navigate'
import CurrentPage from './pages/CurrentPage'
import './App.css'

function App() {
  const {page,changePage}= useNavigate()
  return <>
  <Nav changePage={changePage}/>
  <CurrentPage page={page}/>

  </>
 
}

export default App
