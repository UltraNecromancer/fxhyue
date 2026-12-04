// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import "@dotenvx/dotenvx/config";
import { Client } from "seyfert";

const client = new Client();

void client.start();
