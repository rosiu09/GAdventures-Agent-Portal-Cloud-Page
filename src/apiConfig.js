// Change ENV depening where you push changes in SFMC

const ENV = "DEV"; // or "DEV", "PROD"

const API_URLS = {
  DEV: "",
  PROD: "",
};

export const API_URL = API_URLS[ENV];
