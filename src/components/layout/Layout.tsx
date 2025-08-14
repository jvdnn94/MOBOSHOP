import { ReactNode } from "react";
import { Navbar } from "../navbar/Navbar";
import Footer from "../footer/Footer";

interface ILayout{
    children:ReactNode
}

function Layout({children}: ILayout){
    return(
        <div className="">
        <Navbar/>
        {children}
        <Footer/>
        </div>
    )
}
export default Layout