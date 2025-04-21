export function getBaseURl() {
  const mode = import.meta.env.MODE;
  const prodUrl = import.meta.env.VITE_APP_PRODUCTION_BASE_URL;
  const devUrl = import.meta.env.VITE_APP_DEVELOPMENT_BASE_URL;

  const baseUrl = mode === "production" ? prodUrl : devUrl;

  return baseUrl;
}
