import { init } from "@instantdb/react";

export const db = init({
  appId: import.meta.env.VITE_INSTANT_APP_ID,
  apiKey: import.meta.env.VITE_INSTANT_PUBLIC_KEY,
});
