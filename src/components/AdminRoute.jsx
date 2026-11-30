import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

const AdminRoute = ({children}) => {
    const {user,isAdmin,loading} = useAuthContext();

    
    if(loading) return <p className="text-center mt-20 text-lg font-semibold">Checking permissions....</p>
    
    if(!user || !isAdmin){
        return <Navigate to="/" replace/>
    }
    return children
}

export default AdminRoute