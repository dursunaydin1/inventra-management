"use client";
import { v4 } from "uuid";
import { ChangeEvent, FormEvent, useState } from "react";
import Header from "../(components)/Header";

type ProductFormData = {
  name: string;
  price: number;
  stockQuantity: number;
  rating: number;
};

type CreateProductModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: ProductFormData) => void;
};

const CreateProductModal = ({
  isOpen,
  onClose,
  onSubmit,
}: CreateProductModalProps) => {
  const [formData, setFormData] = useState({
    productId: v4(),
    name: "",
    price: 0,
    stockQuantity: 0,
    rating: 0,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]:
        name === "price" || name === "stockQuantity" || name === "rating"
          ? parseFloat(value)
          : value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  if (!isOpen) return null;

  const labelCssStyle = "block text-gray-700 font-medium text-sm";
  const inputCssStyle =
    "block w-full mb-2 p-2 border-gray-500 border-2 rounded-md ";
  return (
    <div className="fixed inset-0 z-20 overflow-y-auto bg-gray-600 bg-opacity-50 h-full w-full">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
        <Header name="Create New Product" />
        <form onSubmit={handleSubmit} className="mt-5">
          {/* PRODUCT NAME */}
          <div className="mb-4">
            <label htmlFor="productName" className={labelCssStyle}>
              Product Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className={inputCssStyle}
              required
            />
          </div>
          {/* PRICE */}
          <div className="mb-4">
            <label htmlFor="productPrice" className={labelCssStyle}>
              Product Price
            </label>
            <input
              type="number"
              name="price"
              placeholder="Price"
              value={formData.price}
              onChange={handleChange}
              className={inputCssStyle}
              required
            />
          </div>
          {/* STOCK QUANTITY */}
          <div className="mb-4">
            <label htmlFor="stockQuantity" className={labelCssStyle}>
              Stock Quantity
            </label>
            <input
              type="number"
              name="stockQuantity"
              placeholder="Stock Quantity"
              value={formData.stockQuantity}
              onChange={handleChange}
              className={inputCssStyle}
              required
            />
          </div>
          {/* RATING */}
          <div className="mb-4">
            <label htmlFor="rating" className={labelCssStyle}>
              Rating
            </label>
            <input
              type="number"
              name="rating"
              placeholder="Rating"
              value={formData.rating}
              onChange={handleChange}
              className={inputCssStyle}
              required
            />
            {/* CREATE ACTIONS */}
            <button
              type="submit"
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-700"
            >
              Create
            </button>
            {/* CANCEL ACTIONS */}
            <button
              type="button"
              className="ml-2 px-4 py-2 bg-gray-500 hover:bg-gray-700 text-white rounded"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProductModal;
