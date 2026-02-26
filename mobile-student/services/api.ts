import axios from "axios";
import { Platform } from "react-native";

const getBaseURL = () => {
  if (Platform.OS === "android") {
    return "http://172.17.22.65:5000/api"; 
    // replace with YOUR IPv4
  }

  if (Platform.OS === "ios") {
    return "http://172.17.22.65:5000/api";
  }

  // Web
  return "http://localhost:5000/api";
};

export const api = axios.create({
  baseURL: getBaseURL(),
});