import React, { useEffect, useState } from "react";

interface ButtonProps {
  onClick?: () => void;
  children: React.ReactNode;
  style?: React.CSSProperties;
  type?: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = ({
  onClick,
  children,
  style,
  type = "button",
}) => {
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUserData(JSON.parse(storedUser));
    }
  }, []);

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  
    localStorage.removeItem("user");
    setUserData(null);
  };

  return (
    <button onClick={handleClick} style={style} type={type}>
      {children}
    </button>
  );
};

export default Button;
