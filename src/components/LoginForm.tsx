import React, { useState } from "react";
import { useRouter } from "next/router";
import Input from "./Input";
import Button from "./Button";
import { fetchUser } from "../utils/fetchUser";
import { useUser } from "../context/UserContext";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const { setUser } = useUser();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    
    const iranPhoneRegex = /^09\d{9}$/;
    if (!iranPhoneRegex.test(phone)) {
      setError("شماره تماس باید ۱۱ رقم و با 09 شروع شود.");
      return;
    }
    if (!username) {
      setError("وارد کردن نام کاربری الزامی است.");
      return;
    }
    try {
      const userData = await fetchUser();
   
      const fullUser = { ...userData, phone, username };
      setUser(fullUser);
      localStorage.setItem("user", JSON.stringify(fullUser));
      router.push("/dashboard");
    } catch (err) {
      setError("Failed to fetch user data. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <Input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="نام کاربری"
      />
      <Input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="شماره تماس (مثال: 09123456789)"
      />
      {error && <p>{error}</p>}
      <Button type="submit">Login</Button>
    </form>
  );
};

export default LoginForm;
