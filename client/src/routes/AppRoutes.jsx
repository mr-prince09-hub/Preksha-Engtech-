import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import Services from '../pages/Services.jsx';
import CNC_Turning from '../pages/CNC_Turning.jsx';
import VMC_3_Axis from '../pages/VMC_3_Axis.jsx';
import VMC_4_Axis from '../pages/VMC_4_Axis.jsx';
import Custom_Components from '../pages/Custom_Components.jsx';
import Prototype_Production from '../pages/Prototype_Production.jsx';
import Products from '../pages/Products.jsx';
import Industries from '../pages/Industries.jsx';
import Infrastructure from '../pages/Infrastructure.jsx';
import Quality from '../pages/Quality.jsx';
import Gallery from '../pages/Gallery.jsx';
import Blog from '../pages/Blog.jsx';
import BlogDetails from '../pages/BlogDetails.jsx';
import Contact from '../pages/Contact.jsx';
import PrivacyPolicy from '../pages/PrivacyPolicy.jsx';
import Terms from '../pages/Terms.jsx';
import NotFound from '../pages/NotFound.jsx';

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/cnc-turning" element={<CNC_Turning />} />
        <Route path="/services/3-axis-vmc" element={<VMC_3_Axis />} />
        <Route path="/services/4-axis-vmc" element={<VMC_4_Axis />} />
        <Route path="/services/custom-components" element={<Custom_Components />} />
        <Route path="/services/prototype-production" element={<Prototype_Production />} />
        <Route path="/products" element={<Products />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/infrastructure" element={<Infrastructure />} />
        <Route path="/quality" element={<Quality />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
