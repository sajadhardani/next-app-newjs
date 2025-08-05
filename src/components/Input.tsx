import React from "react";

interface InputProps {
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
  placeholder?: string;
}

const Input: React.FC<InputProps> = ({
  type = "text",
  value,
  onChange,
  style,
  placeholder,
}) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      style={style}
      placeholder={placeholder}
      className="input"
    />
  );
};

export default Input;
