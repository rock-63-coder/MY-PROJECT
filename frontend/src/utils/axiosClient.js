import axios from "axios"

const axiosClient =  axios.create({
    baseURL: 'http://localhost:3000',
    withCredentials: true,
    headers: {
        'Content-Type': 'application/json'
    }
});


export default axiosClient;

// import axios from "axios";

// const axiosClient = axios.create({
//   baseURL: "http://localhost:3000", // ✅ backend port
//   withCredentials: true,
// });

// // 🔥 interceptor (optional but useful)
// axiosClient.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// export default axiosClient;