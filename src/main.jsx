import { createRoot } from 'react-dom/client'
import 'swiper/css';
import "react-toastify/dist/ReactToastify.css";
import './index.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './store/store.js'
import { BrowserRouter } from 'react-router'
import HighlightContextProvider from './context/highlightContext.jsx';

createRoot(document.getElementById('root')).render(

    <BrowserRouter basename='/'>
      <Provider store={store}>
        <HighlightContextProvider> 
          <App />
        </HighlightContextProvider>
      </Provider>
    </BrowserRouter>
)
