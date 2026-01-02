import { useEffect } from "react";
import { Toaster } from "react-hot-toast"
import RouteComponent from "./routes/RouteComponent"
import axios from "axios";


function App() {
  
  useEffect(() => {
    const fetchAndStoreIPInfo = () => {
      axios.get('https://pro.ip-api.com/json/?key=CihzNa1Xn4Mz2oJ').then(res => {
        if(res.status == 200 && !!res.data) {
          window.ipInfo = res.data;
        }
      }).catch(err => {
        console.log('err: ', err);
      })
    }
    
    fetchAndStoreIPInfo();
  }, []);



  return (
    <>
      <RouteComponent />
      <Toaster position="top-center" />
    </>
  )
}

export default App
