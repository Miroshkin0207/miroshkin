// Импорт
import { switchOff, switchOn } from "/main/common.js";

// Возвращаемся назад к игре
async function back() {
    await switchOn();
    window.location.href = "/kvadratik/main/";
    window.addEventListener("pageshow", event => 
    {
        if (event.persisted) 
            switchOff()
    });
}