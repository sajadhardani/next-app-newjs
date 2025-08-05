import { useEffect } from "react";
import { useRouter } from "next/router";
import LoginForm from "../components/LoginForm";
import { useUser } from "../context/UserContext";

const LoginPage = () => {
  const router = useRouter();
  const { user } = useUser();

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  return (
    <div>
      <h1>Login</h1>
      <LoginForm />
    </div>
  );
};

export default LoginPage;
