import axios from "axios";

export default axios.create({
  baseURL: "https://buspassbackend-production.up.railway.app"
});