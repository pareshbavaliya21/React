import React, { useState, useEffect } from "react";
import ImageCard from "./ImageCard";
import styles from "./ImageUpload.module.css";

const ImageUpload = () => {
  const [selectedImages, setSelectedImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [newImagePreviews, setNewImagePreviews] = useState([]);
  const [showGallery, setShowGallery] = useState(false);

  useEffect(() => {
    const storedImages =
      JSON.parse(localStorage.getItem("imagePreviews")) || [];
    setImagePreviews(storedImages);
  }, []);

  const handleImageChange = (event) => {
    const files = Array.from(event.target.files);
    const newPreviews = files.map((file) => ({
      url: URL.createObjectURL(file),
      timestamp: Date.now(),
    }));

    setSelectedImages(files);
    setNewImagePreviews(newPreviews);
    setShowGallery(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const updatedPreviews = [...imagePreviews, ...newImagePreviews];

    setImagePreviews(updatedPreviews);
    localStorage.setItem("imagePreviews", JSON.stringify(updatedPreviews));
    setNewImagePreviews([]);
    setSelectedImages([]);
    setShowGallery(true);
  };

  return (
    <>
      <div className={styles["upload-container"]}>
        <h1>Upload Images</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
          />
          <button type="submit" disabled={selectedImages.length === 0}>
            Upload Images
          </button>
        </form>
      </div>

      {showGallery && imagePreviews.length > 0 && (
        <div className={styles["image-gallery"]}>
          <ImageCard imagePreviews={imagePreviews} />
        </div>
      )}
    </>
  );
};

export default ImageUpload;
