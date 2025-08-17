// src/components/InputForm.jsx
import React, { useState } from "react";
import { Star, ChevronDown } from "lucide-react";
import { GiantButton } from "./Buttons";

const InputField = ({ label, name, type, value, onChange, placeholder }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-800 mb-1">
        {label}
      </label>

      <div
        className={`
          flex items-center justify-between px-3 py-2 rounded-lg border
          transition-all duration-200
          ${isFocused ? "border-blue-500 ring-2 ring-blue-200" : "border-gray-300"}
          hover:border-gray-500
          bg-white
        `}
      >
        {/* Left Icon */}
        <Star className={`w-5 h-5 mr-2 ${isFocused ? "text-blue-500" : "text-gray-400"}`} />

        {/* Input */}
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="flex-1 outline-none bg-transparent text-gray-700 placeholder-gray-400"
        />

        {/* Right Icon */}
        <ChevronDown className={`w-5 h-5 ml-2 ${isFocused ? "text-blue-500" : "text-gray-400"}`} />
      </div>

      {/* Helper Text */}
      <p className={`mt-1 text-sm ${isFocused ? "text-blue-500" : "text-gray-400"}`}>
        Helper Text
      </p>
    </div>
  );
};

export default function InputForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6"
    >
      <h2 className="text-2xl font-bold text-center mb-6">Signup Form</h2>

      <InputField
        label="Name"
        name="name"
        type="text"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter your name"
      />

      <InputField
        label="Email"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Enter your email"
      />

      <InputField
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Enter your password"
      />

     <div className="mt-6 flex justify-center">
        <GiantButton type="submit" className="w-full">
          Submit
        </GiantButton>
      </div>
    </form>
  );
}
