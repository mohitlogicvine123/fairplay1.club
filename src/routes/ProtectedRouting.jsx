import { useSelector } from "react-redux"
import { Navigate } from "react-router"


const ProtectedRouting = ({Component}) => {
  const isAuthenticated = useSelector(state => !!state.user.token);

  if (!isAuthenticated) {
    return <Navigate to={'/dashboard'}/>
  }
  else {
    return <Component/>
  } 
}

export default ProtectedRouting