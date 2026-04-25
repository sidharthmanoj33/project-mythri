import axios from "axios";
import SERVER_URL from "./server_url";

export const commonAPI = async (method, endpoint, data = null, headers = {}) => {
   try {
      const token = sessionStorage.getItem("token");

      const authHeaders = token
         ? { Authorization: `Bearer ${token}`, ...headers }
         : { ...headers };

      console.log(`Making API call: ${endpoint.startsWith("http") ? endpoint : SERVER_URL + endpoint}`); // ✅ Debugging

      const response = await axios({
         method,
         url: endpoint.startsWith("http") ? endpoint : `${SERVER_URL}${endpoint}`, // ✅ Prevents double SERVER_URL
         data,
         headers: authHeaders,
      });

      return response;
   } catch (error) {
      console.error("API Error:", error);
      throw error;
   }
};
