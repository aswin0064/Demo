import { BrowserRouter, Route, Routes } from "react-router-dom"
import Hero from "../Home/Hero";
import Abouthero from "../About/Abouthero";
import Blog from "../Blog/Blog";
import Careers from "../Careers/Careers";
import Contactus from "../Contactus/Contactus";
import Notfound from "../../Components/Notfound";
import ScrollToTop from "../../Components/ScrollToTop";
import Servicedetail from "../Services/Servicedetail";
import Adminlogin from "../Adminpanel/Adminlogin";
import Admindashboard from "../Adminpanel/Admindashboard";
import Adminhome from "../Adminpanel/Adminhome";
import Adminservice from "../Adminservice/Adminservice";
import Addservice from "../Adminservice/Addservice";
import Adminblog from "../Adminblog/Adminblog";
import Admincontact from "../Admincontact/Admincontact";
import RouteLoader from "../../Components/Routeloader";

const Router = () => {
    return (
        <>
        <BrowserRouter>
            <ScrollToTop />
            <RouteLoader>
            <Routes>
                <Route path="/" element= {<Hero />} />
                <Route path="/aboutus" element= {<Abouthero />} />
                <Route path="/services/:id" element= {<Servicedetail />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/contactus" element={<Contactus />} />

                <Route path="/adminlogin" element={<Adminlogin />} />

                <Route path="/adminpanel" element={<Admindashboard />} >
                    <Route index element={<Adminhome />} />
                    <Route path="dashboard" element={<Adminhome />} />
                    <Route path="adminservice" element={<Adminservice />} />
                    <Route path="/adminpanel/addservice/:id" element={<Addservice />} />
                    <Route path="addservice" element={<Addservice />} />
                    <Route path="adminblog" element={<Adminblog />} />
                    <Route path="admincontact" element={<Admincontact />} />
                </Route>

                <Route path="*" element={<Notfound />} />
            </Routes>
            </RouteLoader>
        </BrowserRouter>
        </>
    )
}

export default Router;