import {Navigate, Outlet} from "react-router"
import {useCurrentUser} from '@/features/auth/useCurrentUser'


const ProtectedRoute = () => {
    const {data:user,isPending,isError } = useCurrentUser()
    
  if (isPending) return <p>Loading...</p>
  if (isError) return <p>Something went wrong</p>
  if (!user)  return <Navigate to={"/login"} replace/> 
  return <Outlet/>
}

export default ProtectedRoute
