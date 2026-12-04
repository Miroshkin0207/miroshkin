// Импорт
import { switchOn, switchOff } from "/main/common.js";

// Переход на главную страницу... И не только)
document.querySelector("#back").onclick = async () =>
{
    await switchOn();
    window.addEventListener("pageshow", event => 
    {
        if (event.persisted) 
            switchOff()
    });
    
    switch (document.querySelector("textarea").value.toLowerCase())
    {
        case "metanit":
            window.location.href = "https://metanit.com";
            break;
        case "anikill":
            window.location.href = "https://anikill.vercel.app";
            break;
        case "секретик":
            window.location.href = "https://ya.ru/video/preview/11719282409881555709?utm_source=copy_link&utm_medium=social&utm_campaign=share";
            break;
        default:
            window.location.href = "/main/?dontNeedAnimation=true";
            break;
    }
}

document.querySelector("textarea").oninput = () => textInput();
function textInput() {
    let chars = document.querySelectorAll("h2")[0]
    let words = document.querySelectorAll("h2")[1]
    let text = document.querySelector("textarea").value

    let countChars = 0
    let countWords = 0
    let countSpaces = 0
    for (let i = 0; i < text.length; i++) {
        countChars++      
    }

    text = text.trim()
    for (let i = 0; i < text.length; i++) {       
        if (text[i] == " ") {
            countSpaces++
        }
        countWords = countSpaces + 1
    }

    chars.innerHTML = `Количество символов: ${countChars}`

    if (text[text.length - 1] != " ") {
        words.innerHTML = `Количество слов: ${countWords}`
    }
    else {
            words.innerHTML = `Количество слов: ${countWords - 1}`               
    }
}
