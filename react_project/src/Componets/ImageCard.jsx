import React, { useState, useEffect } from "react";
import ShowImage from "./ShowImage";

const ImageCard = () => {
  const [imagePreviews, setImagePreviews] = useState([]);
  console.log(imagePreviews);
  useEffect(() => {
    const storedImages =
      JSON.parse(localStorage.getItem("imagePreviews")) || [];
    setImagePreviews(storedImages);
    // localStorage.clear();
    console.log("imagePreviews", imagePreviews);
  }, []);

  return (
    <>
      <div className="cardcontainer">
        {imagePreviews.map((image, index) => (
          <div className="card" key={index}>
            <ShowImage path={image} />
          </div>
        ))}
      </div>
      {imagePreviews.length == 0 && (
        <p className="noimage">Please upload first than show images.</p>
      )}
    </>
  );
};

export default ImageCard;
