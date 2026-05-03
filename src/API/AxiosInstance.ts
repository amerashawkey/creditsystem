import axios from "axios";

const axiosInstance = axios.create({
<<<<<<< HEAD
  baseURL: "https://api-url.com/api", 
=======
  baseURL: "https://credithourssystemw.premiumasp.net/api/", 
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
  headers: {
    "Content-Type": "application/json",
  },
});

<<<<<<< HEAD
export default axiosInstance;
=======
axiosInstance.interceptors.request.use(
  (config) => {
  
    const token = localStorage.getItem("token");

    if (token) {
      
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
>>>>>>> 7fc169e6d25222755d5e61888d3fb0d7869dd4b9
