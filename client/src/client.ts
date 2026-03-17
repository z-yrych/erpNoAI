import * as net from "net";
import { Host, ProductServerPort } from "../src/config"

const client = new net.Socket();

client.setEncoding("utf-8")

client.connect(ProductServerPort, Host, () => {
  console.log(`[CLIENT] Connected to ${ProductServerPort}`);

  client.write(
    JSON.stringify({ event: "hello", message: "Hello from client!" }) + "\n"
  );
});

client.on("data", (data) => {
});

client.on("end", () => {
  console.log("[CLIENT] Disconnected.");
});

client.on("error", (err: Error) => {
  console.error("[CLIENT] Error:", err.message);
});