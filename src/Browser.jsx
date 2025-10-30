import React from 'react'
import Header from './Header';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
import Home from './Navbar/Home';
import AboutUs from './Navbar/AboutUs';
import Services from './Navbar/Services';
import GmpAudits from './Navbar/GmpAudits';
import OtherGxpAudits from './Navbar/OtherGxpAudits';
import ReadyGmpAudits from './Navbar/ReadyGmpAudits';
import GcpAudits from './Navbar/GcpAudits';
import GpvpAudits from './Navbar/GpvpAudits';
import Articles from './Navbar/Articles';
import Careers from './Navbar/Careers';
import QualitySystems from './Navbar/QualitySystems';
import Blog from './Navbar/Blog';
import Contact  from './Navbar/Contact';
import FooterPage from './FooterPage';

const Browser = () => {
  return (
    <div>
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/AboutUs' element = {<AboutUs />} />
                <Route path='/Services' element={<Services />} />
                <Route path='/GmpAudits' element={<GmpAudits />} />
                <Route path='/OtherGxpAudits' element={<OtherGxpAudits />} />
                <Route path='/ReadyGmpAudits' element={<ReadyGmpAudits />} />
                <Route path='GcpAudits' element={<GcpAudits />} />
                <Route path='/GpvpAudits' element={<GpvpAudits />} />
                <Route path='/Articles' element={<Articles />} />
                <Route path='/Careers' element={<Careers />} />
                <Route path='/QualitySystems' element={<QualitySystems />} />
                <Route path='/Blog' element={<Blog />} />
                <Route path='/Contact' element={<Contact />} />
            </Routes>
          <FooterPage />
        </BrowserRouter>
    </div>
  )
}

export default Browser