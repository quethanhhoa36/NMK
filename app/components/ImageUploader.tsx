'use client';

import { useState, useRef } from 'react';
import Image from 'next/image';

interface ImageFile {
  id: string;
  src: string;
  name: string;
}

interface ImageUploaderProps {
  onImageSelect?: (imageUrl: string) => void;
}

export default function ImageUploader({ onImageSelect }: ImageUploaderProps) {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      Array.from(files).forEach((file) => {
        // Validate file is an image
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (e) => {
            const src = e.target?.result as string;
            const newImage: ImageFile = {
              id: Date.now().toString() + Math.random(),
              src,
              name: file.name,
            };
            setImages((prev) => [...prev, newImage]);
          };
          reader.readAsDataURL(file);
        }
      });
    }
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
    if (selectedImage === id) {
      setSelectedImage(null);
    }
  };

  const clearAll = () => {
    setImages([]);
    setSelectedImage(null);
  };

  return (
    <div className="w-full max-w-4xl">
      {/* Upload Section */}
      <div className="mb-8">
        <div className="flex flex-col items-center justify-center w-full">
          <label
            htmlFor="imageUpload"
            className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-pink-300 rounded-lg cursor-pointer bg-gradient-to-b from-pink-50 to-purple-50 hover:from-pink-100 hover:to-purple-100 transition-all duration-300"
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-10 h-10 text-pink-500 mb-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <p className="text-sm text-pink-600 font-semibold">
                Nhấp để chọn hình ảnh từ thư mục
              </p>
              <p className="text-xs text-purple-500 mt-1">Hỗ trợ PNG, JPG, GIF...</p>
            </div>
            <input
              id="imageUpload"
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </label>
        </div>
      </div>

      {/* Selected Image Display */}
      {selectedImage && (
        <div className="mb-8">
          <h3 className="text-lg font-bold text-purple-600 mb-3">Ảnh được chọn</h3>
          <div className="relative w-full h-96 bg-gray-100 rounded-lg overflow-hidden shadow-lg">
            {images.find((img) => img.id === selectedImage) && (
              <img
                src={images.find((img) => img.id === selectedImage)?.src}
                alt="Selected"
                className="w-full h-full object-contain"
              />
            )}
          </div>
        </div>
      )}

      {/* Image Gallery */}
      {images.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-purple-600">
              Thư viện ảnh ({images.length})
            </h3>
            {images.length > 0 && (
              <button
                onClick={clearAll}
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold text-sm transition-colors duration-200"
              >
                Xóa tất cả
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((image) => (
              <div
                key={image.id}
                className={`relative group cursor-pointer rounded-lg overflow-hidden border-4 transition-all duration-200 ${
                  selectedImage === image.id
                    ? 'border-pink-500 shadow-xl scale-105'
                    : 'border-transparent hover:border-pink-200 shadow-md hover:shadow-lg'
                }`}
                onClick={() => {
                  setSelectedImage(image.id);
                  onImageSelect?.(image.src);
                }}
              >
                <div className="relative w-full h-24">
                  <img
                    src={image.src}
                    alt={image.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Delete Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(image.id);
                  }}
                  className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>

                {/* Overlay */}
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-200" />

                {/* Checkmark when selected */}
                {selectedImage === image.id && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {images.length === 0 && (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 text-gray-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-gray-400 text-lg font-semibold">
            Chưa có ảnh nào. Tải ảnh để bắt đầu!
          </p>
        </div>
      )}
    </div>
  );
}
