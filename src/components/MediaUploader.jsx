import { useState, useRef } from "react";
import { supabase } from "../client";
import { v4 as uuidv4 } from "uuid";
import { IoMdClose } from "react-icons/io";
import { FaUpload } from "react-icons/fa";

import "./MediaUploader.css";

const MediaUploader = ({ onUpload }) => {
  const [uploading, setUploading] = useState(false);
  const [uploadedUrls, setUploadedUrls] = useState([]);
  const fileInputRef = useRef(null);
  const isVideo = (url) => {
    const videoExtensions = [".mp4", ".webm", ".ogg"];
    return videoExtensions.some((ext) => url.toLowerCase().endsWith(ext));
  };
  const handleButtonClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (event) => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      return;
    }

    setUploading(true);
    const newUrls = [...uploadedUrls];

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) throw new Error("User not authenticated for upload.");

      for (const file of files) {
        const fileExt = file.name.split(".").pop();
        const fileName = `${uuidv4()}.${fileExt}`;
        const filePath = `${user.id}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("post-media") // Your bucket name
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const {
          data: { publicUrl },
        } = supabase.storage.from("post-media").getPublicUrl(filePath);

        newUrls.push(publicUrl);
      }

      setUploadedUrls(newUrls);
      onUpload(newUrls); // Send the final array of URLs to the parent component
    } catch (error) {
      console.error("Error uploading files:", error);
      alert(error.message);
    } finally {
      setUploading(false);
    }
  };
  const handleRemoveFile = async (urlToRemove, indexToRemove) => {
    try {
      // 1. Extract the file path from the full URL
      const bucketName = "post-media";
      const filePath = urlToRemove.substring(
        urlToRemove.indexOf(bucketName) + bucketName.length + 1
      );

      // 2. Tell Supabase Storage to remove the file
      const { error: removeError } = await supabase.storage
        .from(bucketName)
        .remove([filePath]);

      if (removeError) throw removeError;

      // 3. Update the React state to remove the preview
      const newUrls = uploadedUrls.filter(
        (_, index) => index !== indexToRemove
      );
      setUploadedUrls(newUrls);

      onUpload(newUrls);
    } catch (error) {
      console.error("Error removing file:", error);
      alert("Failed to remove file.");
    }
  };

  return (
    <div className="media-uploader-container">
      {/* This is the hidden file input */}
      <input
        type="file"
        multiple
        ref={fileInputRef}
        onChange={handleFileChange}
        style={{ display: "none" }}
        accept="image/*,video/*"
        disabled={uploading}
        required
      />

      {/* This is the button the user sees and clicks */}
      <button
        className="add-media-btn"
        type="button"
        onClick={handleButtonClick}
        disabled={uploading}
      >
        {uploading ? "Uploading..." : <FaUpload size={20} />}
      </button>

      <div className="media-previews">
        {uploadedUrls.map((url, index) => (
          <div key={index} className="preview-container">
            {isVideo(url) ? (
              <video className="preview-video" src={url} muted autoPlay loop />
            ) : (
              <img
                className="preview-img"
                src={url}
                alt={`upload-preview-${index}`}
              />
            )}
            <button
              className="remove-media-btn"
              type="button"
              onClick={() => handleRemoveFile(url, index)}
            >
              <IoMdClose size={17} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaUploader;
