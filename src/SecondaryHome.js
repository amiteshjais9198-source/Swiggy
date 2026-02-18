import { Outlet } from "react-router";
import Restheader from "./component/Restheader";

export default function SecondaryHome(){
     return(
        <>
        <Restheader/>
        {/* this outlet is used to render the nested route or the childd route */}
        <Outlet/>
        </>
     )
}