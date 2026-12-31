import type { NextConfig } from "next";

// La web es estática: "npm run build" genera la carpeta out/.
const config: NextConfig = { output: "export" };

export default config;
