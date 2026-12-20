import { registerAppEvents } from "./modules/events.js";
import { registerPwaInstall } from "./modules/pwa.js";
import { boot } from "./modules/auth.js";

registerAppEvents();
registerPwaInstall();
void boot();
