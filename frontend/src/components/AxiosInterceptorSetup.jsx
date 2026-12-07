import { useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";
import { setupAxiosInterceptors } from "../lib/axios";

function AxiosInterceptorSetup({ children }) {
  const { getToken } = useAuth();

  useEffect(() => {
    return setupAxiosInterceptors(getToken);
  }, [getToken]);

  return children;
}

export default AxiosInterceptorSetup;
