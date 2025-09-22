import AppRoutes from './routes/routes';
import { ToastContainer } from 'react-toastify';
import './App.css'
import 'react-toastify/dist/ReactToastify.css';


function App() {

  return (
    <>
      <AppRoutes />
      <ToastContainer />
    </>
  )
}

export default App
