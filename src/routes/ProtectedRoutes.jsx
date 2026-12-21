import { useContext } from "react"
import { authContext } from "../context/authContext"
import { Navigate, Outlet } from "react-router-dom";



const ProtectedRoute = () => {
    const {user,loading} = useContext(authContext);

    if(loading){
        return <h1 className="text-center fst-italic text-primary m-auto min-vh-100">
            Checking Authentication....
        </h1>;
    }


    if(user === null){
        return <Navigate to="/auth" replace />
    }

    return <Outlet />
};

export default ProtectedRoute;