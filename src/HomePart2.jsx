import React from 'react';
import "./HomePart2.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Microscope, Stethoscope, FlaskConical, Pill, Users, TrendingUp } from 'lucide-react';

const HomePart2 = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1200, // large tablets
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 992, // tablets
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768, // mobile landscape
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // small mobile
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
    ],
  };

  const settings1 = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    rtl: true,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
    ],
  };

  return (
    <div className="homepart2">
      <div className='homepart2-1'>
        <h2>Trusted by Industry Leaders</h2>
        <p>We are proud to partner with the best in the healthcare and pharmaceutical sectors.</p>
      </div>

      <div className="slider-container-1">
        <Slider {...settings}>
          <div><h3><span><Microscope color="#888" strokeWidth={2.5} /></span>MediTech Solutions</h3></div>
          <div><h3><span><Stethoscope color="#888" strokeWidth={2.5} /></span>HealthCare Inc.</h3></div>
          <div><h3><span><FlaskConical color="#888" strokeWidth={2.5} /></span>BioLabs Ltd.</h3></div>
          <div><h3><span><Pill color="#888" strokeWidth={2.5} /></span>CureAll Generics</h3></div>
          <div><h3><span><Users color="#888" strokeWidth={2.5} /></span>MediCore Systems</h3></div>
          <div><h3><span><TrendingUp color="#888" strokeWidth={2.5} /></span>bioScience Labs</h3></div>
        </Slider>
      </div>

      <div className='homepart2-3'>
        <div className="slider-container-2">
          <Slider {...settings1}>
            <div><h3><span><Microscope color="#888" strokeWidth={2.5} /></span>MediTech Solutions</h3></div>
            <div><h3><span><Stethoscope color="#888" strokeWidth={2.5} /></span>HealthCare Inc.</h3></div>
            <div><h3><span><FlaskConical color="#888" strokeWidth={2.5} /></span>BioLabs Ltd.</h3></div>
            <div><h3><span><Pill color="#888" strokeWidth={2.5} /></span>CureAll Generics</h3></div>
            <div><h3><span><Users color="#888" strokeWidth={2.5} /></span>MediCore Systems</h3></div>
            <div><h3><span><TrendingUp color="#888" strokeWidth={2.5} /></span>bioScience Labs</h3></div>
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default HomePart2;
