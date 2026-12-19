import { BrowserRouter, Route,Routes } from "react-router-dom"
import Home from "../pages/Home/Home";
import MainLayout from "../layouts/MainLayout/Mainlayout";

 export default function AppRoutes() {
    return(
    <BrowserRouter>
    <Routes>
        <Route element = {<MainLayout/>}>
             <Route index element={<Home/>}></Route>
        </Route>
    </Routes>
    </BrowserRouter>
    )
}