import { Outlet } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

export default function LayOut(props) {
    

    return (
        <>
        <ScrollToTop/>
        <Outlet/>
        </>
    );
}
