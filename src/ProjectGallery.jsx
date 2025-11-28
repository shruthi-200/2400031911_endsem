import React, { useState } from "react";
import "./ProjectGallery.css";

export default function ProjectGallery() {
  const images = [
    {
      src: "/project1.jfif",
      title: "AI Robot",
      caption: "A robotics project built using Arduino and sensors."
    },
    {
      src: "/project2.jfif",
      title: "Weather App",
      caption: "A real-time weather application built with React & API."
    },
    {
      src: "/project3.jfif",
      title: "Smart Irrigation",
      caption: "IoT-based soil moisture monitoring system."
    },
    {
      src: "/project4.jfif",
      title: "Portfolio Website",
      caption: "A personal portfolio website made using HTML & CSS."
    },
    {
      src: "/project5.jfif",
      title: "Chatbot",
      caption: "Python-based chatbot using NLP techniques."
    },
    
  ];

  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <div className="gallery-container">
      <h2 className="title">Student Project Gallery</h2>

      <div className="gallery-grid">
        {images.map((item, index) => (
          <div key={index} className="image-card" onClick={() => setSelectedImage(item)}>
            <img src={item.src} className="gallery-img" alt={item.title} />
            <h3 className="img-title">{item.title}</h3>
            <p className="img-caption">{item.caption}</p>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal-content">
            <img src={selectedImage.src} className="modal-img" />
            <h3 className="modal-title">{selectedImage.title}</h3>
            <p className="modal-caption">{selectedImage.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
