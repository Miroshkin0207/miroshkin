// Импорт
import { switchOff, switchOn } from "/main/common.js";

// Возвращаемся назад к игре
document.querySelector("button").onclick = () =>
{
    switchOn("kvadratik/main");
    window.addEventListener("pageshow", event => 
    {
        if (event.persisted) 
            switchOff()
    });
};
