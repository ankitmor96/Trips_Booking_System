import { Outlet } from "react-router-dom"
import NavbarComponent from "../components/ui/Navbar"


const MainLayout = () => {

    return (
        <>
        <NavbarComponent/>
        <Outlet/>
        </>
    )
};

export default MainLayout;