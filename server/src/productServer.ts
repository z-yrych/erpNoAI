import * as net from "net";
import { ProductServerPort, Host } from "./config.js";
import { getTime } from "../src/helper.js";
import { Socket } from "dgram";

const productServer = net.createServer((socket: net.Socket) =>
    console.log("[PRODUCT SERVER] Client Connected")




)



productServer.listen(ProductServerPort, Host, () => {
    console.log(getTime() + ` [PRODUCT SERVER] Listening on ${ProductServerPort}`);
})