import { startServer } from "./app";
import { env } from "./config/env";

const PORT = Number(env.PORT) || 4000;

startServer(PORT)
  .then(() => {
    console.log(`🚀 Server running on port ${PORT}`);
  })
  .catch((error:Error) => {
    console.error("Failed to start server", error);
    process.exit(1);
  });