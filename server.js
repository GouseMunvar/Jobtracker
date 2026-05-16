import http from "http";
import cron from "node-cron";
import next from "next";

const app = next({ dev: false });
const handle = app.getRequestHandler();

app.prepare().then(() => {

  // Cron job
  cron.schedule("* * * * *", () => {
    console.log("Cron job executed at", new Date().toISOString());
  });

  // Server
  http.createServer((req, res) => {
    handle(req, res);
  }).listen(3001, () => {
    console.log("Server running on http://localhost:3001");
  });

});