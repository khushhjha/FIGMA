import React, { useState } from 'react';
import './GalleryWidget.css';

const GalleryWidget = () => {
  const [images, setImages] = useState([
    'https://picsum.photos/150/150?random=10',
    'https://picsum.photos/150/150?random=20',
    'https://picsum.photos/150/150?random=30'
  ]);
  const [currentPage, setCurrentPage] = useState(0);
  const imagesPerPage = 3;

  const addImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/jpeg,image/jpg,image/png,image/gif,image/webp';
    input.style.display = 'none';
    
    const handleFileSelect = (event) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
          const newImage = e.target.result;
          setImages(currentImages => {
            const updatedImages = [...currentImages, newImage];
            return updatedImages;
          });
        };
        reader.readAsDataURL(file);
      }
      document.body.removeChild(input);
    };
    
    input.addEventListener('change', handleFileSelect);
    document.body.appendChild(input);
    input.click();
  };

  const nextPage = () => {
    const maxPage = Math.ceil(images.length / imagesPerPage) - 1;
    setCurrentPage(prev => prev < maxPage ? prev + 1 : 0);
  };

  const prevPage = () => {
    const maxPage = Math.ceil(images.length / imagesPerPage) - 1;
    setCurrentPage(prev => prev > 0 ? prev - 1 : maxPage);
  };

  const displayedImages = images.slice(
    currentPage * imagesPerPage,
    (currentPage + 1) * imagesPerPage
  );

  return (
    <div className="gallery-widget">
      <div className="gallery-controls">
        <button 
          className="add-image-btn" 
          onClick={addImage}
        >
          + ADD IMAGE
        </button>
        <div className="nav-arrows">
          <button className="nav-btn" onClick={prevPage}>←</button>
          <button className="nav-btn" onClick={nextPage}>→</button>
        </div>
      </div>

      <div className="image-grid">
        {displayedImages.map((image, index) => (
          <div key={currentPage * imagesPerPage + index} className="image-item">
            <img src={image} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryWidget;