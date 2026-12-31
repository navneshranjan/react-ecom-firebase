import React, { useState } from "react";
import {
  getStorage,
  ref,
  uploadBytesResumable,
  getDownloadURL,
} from "firebase/storage";

import "./AddFile.css";

const AddFile = () => {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState(0);
  const [productImage, setProductImage] = useState(null);
  const [error, setError] = useState("");

  const types = ["image/png", "image/jpeg"];

  const handleChange = (e) => {
    let selectedFile = e.target.files[0];
    if (selectedFile && types.includes(selectedFile.type)) {
      setProductImage(selectedFile);
      setError("");
    } else {
      setProductImage(null);
      setError("select a file type png or jpeg");
    }
  };
  const addProduct = (e) => {
    e.preventDefault();
    console.log(productName, productPrice, productImage);
  };

  return (
    <div className="add_file">
      <form onSubmit={addProduct}>
        <h1>Add Product ( use image file )</h1>
        <input
          type="text"
          placeholder="file name"
          onChange={(e) => {
            setProductName(e.target.value);
          }}
          value={productName}
        />
        <input
          type="number"
          name="price"
          id="price"
          placeholder="price"
          onChange={(e) => {
            setProductPrice(e.target.value);
          }}
          value={productPrice}
        />
        <input type="file" onChange={handleChange} />
        <button>upload</button>
      </form>
      {error && <span>{error}</span>}
    </div>
  );
};

export default AddFile;
