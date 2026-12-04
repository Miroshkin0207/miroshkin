// Импорт
import { switchOff, switchOn } from "/main/common.js";

// Возвращаемся назад к игре
async function back() {
    await switchOn();
    window.location.href = "/kvadratik/main/";
    await switchOff();
}