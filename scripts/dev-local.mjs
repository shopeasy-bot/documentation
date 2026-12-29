// `npm run dev:local`: site em http://localhost:4300 ligado à API (3000) e à dashboard (4400) locais.
// process.env vence o .env, que continua com os endereços de produção.
import { spawn } from "node:child_process";

spawn("npx", ["next", "dev", "-p", "4300"], {
  env: {
    ...process.env,
    NEXT_PUBLIC_SITE_URL: "http://localhost:4300",
    NEXT_PUBLIC_DASHBOARD_URL: "http://localhost:4400",
    API_URL: "http://localhost:3000",
    // Sem o chat de suporte: as visitas de teste cairiam na caixa de entrada real.
    NEXT_PUBLIC_CRISP_WEBSITE_ID: "",
  },
  stdio: "inherit",
  shell: true,
}).on("exit", (code) => process.exit(code ?? 0));
