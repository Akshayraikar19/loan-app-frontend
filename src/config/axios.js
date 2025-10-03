// import axios from "axios";

// console.log('API Base URL:', process.env.REACT_APP_API_BASE_URL);

// export default axios.create({
//     baseURL: process.env.REACT_APP_API_BASE_URL
// });


// import axios from "axios";

// // Use localhost if running locally, otherwise use the deployed URL
// const API_BASE_URL =
//   process.env.NODE_ENV === "development"
//     ? "http://localhost:4444"
//     : process.env.REACT_APP_API_BASE_URL;

// console.log("API Base URL:", API_BASE_URL);

// const api = axios.create({
//   baseURL: API_BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// export default api;

import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
