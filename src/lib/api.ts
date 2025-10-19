// Install axios: npm install axios
// If TypeScript still complains, enable "esModuleInterop": true (or "allowSyntheticDefaultImports": true) in tsconfig.json
import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});