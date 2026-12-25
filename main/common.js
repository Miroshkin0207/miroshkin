import { startSnowfall } from "./snow.js";


// Создание временных интервалов
class Interval
{
    static listIntervals = [];
    name;
    time;
    lastTime = 0;
    func;

    constructor(name, time, func)
    {
        this.name = name;
        this.time = time;
        this.func = func;
    }
}

export let listIntervals = Interval.listIntervals;
function updateScreen(currentTime)
{   
    for (let i = 0; i < listIntervals.length; i++)
    {
        if (currentTime - listIntervals[i].lastTime >= listIntervals[i].time) 
        {
            listIntervals[i].lastTime = currentTime;
            listIntervals[i].func();            
        }
    }
    requestAnimationFrame(updateScreen);
}
requestAnimationFrame(updateScreen);

export function createInterval(name, time, func)
{
    listIntervals.push(new Interval(name, time, func));
}

export function deleteInterval(name)
{
    for (let i = 0; i < listIntervals.length; i++)
    {
        if (listIntervals[i].name == name)
        {
            listIntervals[i] = null;
            listIntervals.splice(i, 1);
        }
    };
}

export async function delay(time)
{
    return new Promise(resolve =>
    {
        setTimeout(() =>
        {
            resolve();
        }, time);
    });
}

setInterval(() => console.log(listIntervals), 1000);

// Снег
if (localStorage.getItem("snow") != "false" && document.querySelector("title").innerHTML != "Квадратик")
    startSnowfall();

// Получение случайного числа (правое число включительно)
export function getRandom(min, max) 
{
    return min + Math.floor(Math.random() * (max - min + 1));
}

const bg = document.querySelector(".bg");
if (document.querySelector("title").innerHTML != "Сайт Мирошкин")
    switchOff();

// Фон исчезает
export function switchOff() 
{          
    if (localStorage.getItem("animationOn") != "false")
    {
        document.body.style.overflowY = "hidden";
        bg.style.opacity = 1; 
        createInterval("switchOff", 1, () =>
        {
            if (bg.style.opacity > 0)
                bg.style.opacity -= 0.035;
            else
            {
                bg.style.display = "none";
                document.body.style.overflowY = "visible";
                deleteInterval("switchOff");
            }
        });
    }
    else
    {
        bg.style.display = "none";
        deleteInterval("switchOff");
    }
}

// Фон появляется
export async function switchOn(link = "main/?dontNeedAnimation=true")
{   
    if (localStorage.getItem("animationOn") != "false")
    {
        document.body.style.overflowY = "hidden";
        bg.style.display = "inline-block";
        bg.style.opacity = 0;
        createInterval("switchOn", 1, () => 
        {        
            if (bg.style.opacity < 1)
                bg.style.opacity = Number(bg.style.opacity) + 0.035;
            else
            {
                deleteInterval("switchOn");
                window.location.href = "/" + link + (link.includes("?") ? "" : "/");
            }
        });
    }
    else
        window.location.href = "/" + link + (link.includes("?") ? "" : "/");
}

// Переход на главную
if (document.querySelector("#back"))
{   
    document.querySelector("#back").onclick = async () =>
    {
        await switchOn();
    };
    window.addEventListener("pageshow", event => 
    {
        if (event.persisted) 
            switchOff();
    });
}

// Переключатели в настройках
export async function switchSetting(switchElement, circle, item)
{
    const indent = 15;
    // Отключение
    if (circle.offsetLeft > 0)
    {
        localStorage.setItem(item, "false");
        
        // Закрепляем цвета, чтобы они не сбросились при присваивании новой анимации       
        switchElement.style.animation = "backgroundOff 750ms forwards";
        circle.style.animation = "circleOff 750ms forwards";
        setTimeout(() => {
            switchElement.style.backgroundColor = "white";
            circle.style.backgroundColor = "white";
            circle.style.border = "rgba(25, 0, 255, 0.9) solid 5px";
            switchElement.style.animation = "";
            circle.style.animation = "";
        }, 750);
        
        while (circle.style.left != -indent + "px")
        {
            circle.style.left = circle.offsetLeft - 1 + "px";
            await delay(5);
        }    
    }
    // Включение
    else
    {
        localStorage.setItem(item, "true");
        
        switchElement.style.animation = "backgroundOn 750ms forwards";
        circle.style.animation = "circleOn 750ms forwards";
        setTimeout(() => {
            switchElement.style.backgroundColor = "rgba(25, 0, 255, 0.9)";
            circle.style.backgroundColor = "rgb(25, 0, 255)";
            circle.style.border = "white solid 5px";
            switchElement.style.animation = "";
            circle.style.animation = "";
        }, 750);
        while (circle.style.left != circle.clientWidth + indent + "px")
        {
            circle.style.left = circle.offsetLeft + 1 + "px";
            await delay(5);
        }
    }
}

// Открыть меню
export function openMenu(menu, display = "flex")
{
    document.querySelector(".overlay").style.display = "inline-block";
    document.querySelector(menu).style.display = display;
}

// Закрыть меню
export function exitMenu(menu)
{
    document.querySelector(".overlay").style.display = "none";
    document.querySelector(menu).style.display = "none";
}

/* Фон, цвета, шрифт... */
// Списки исключений
export const listExceptionsColor = document.querySelectorAll("#selectFontFamilyText, .menusLabel, .countdown p");
export const listExceptionsFontFamily = document.querySelectorAll("#TimesNewRoman, #Calibri, #Arial, #Monospace, #MiamaNueva");
export const listExceptionsButton = document.querySelectorAll(".exit, #help, #start, .gamepad button");

document.body.style.backgroundColor = localStorage.getItem("bgColor");

// Цвет текста
document.querySelectorAll("h1, h2, h3, h4, h5, h6, p, label").forEach(element => {
    let isException = false;
    for (let i = 0; i < listExceptionsColor.length; i++)
    {
        if (element == listExceptionsColor[i])
            isException = true;     
    }
    if (!isException)
        element.style.color = localStorage.getItem("fontColor");
});

// Шрифт
document.querySelectorAll("h1, h2, h3, h4, h5, h6, p, label, button").forEach(element => {
    let isException = false;
    for (let i = 0; i < listExceptionsFontFamily.length; i++)
    {
        if (element == listExceptionsFontFamily[i])
            isException = true;     
    }
    if (!isException)
        element.style.fontFamily = localStorage.getItem("fontFamily");
});

// Цвет фона и текста кнопок
document.querySelectorAll("button, header").forEach(element => {
    let isException = false;
    for (let i = 0; i < listExceptionsButton.length; i++)
    {
        if (element == listExceptionsButton[i])
            isException = true;     
    }
    if (!isException)
    {
        element.style.backgroundColor = localStorage.getItem("buttonBg");
        element.style.color = localStorage.getItem("buttonColor"); 
    }    
});
document.querySelector(":root").style.setProperty("--buttonColor", localStorage.getItem("buttonColor"));
document.querySelector(":root").style.setProperty("--buttonHoverBg", localStorage.getItem("buttonHoverBg"));
document.querySelector(":root").style.setProperty("--buttonHoverColor", localStorage.getItem("buttonHoverColor"));    

// Фон и цвет текста меню
document.querySelectorAll(".menus").forEach(element => {
    element.style.backgroundColor = localStorage.getItem("menusBg");
});
document.querySelectorAll(".menusLabel").forEach(element => {
    element.style.color = localStorage.getItem("menusLabelColor");
});

// Ссылки
document.querySelectorAll("a").forEach(element => element.style.color = localStorage.getItem("linkColor"));
document.querySelector(":root").style.setProperty("--linkHoverColor", localStorage.getItem("linkHoverColor"));

// Скопировать
let isCopying = false;
export async function copyResult(result) 
{     
    const messageCopy = document.querySelector(".messageCopy");
    navigator.clipboard.writeText(result);
    if (!isCopying) 
    {
        isCopying = true;    
        messageCopy.style.display = "inline-block";
        await delay(750);
        messageCopy.style.opacity = 1;
        createInterval("turnOffMessage", 15, () =>
        {
            if (messageCopy.style.opacity > 0)
                messageCopy.style.opacity -= 0.025;
            else
            {
                deleteInterval("turnOffMessage");
                messageCopy.style.display = "none";
                messageCopy.style.opacity = 1;
                isCopying = false;
            }
        });        
    }
}

// Вызов предупреждающего сообщения
export async function showCaution(text, isGreen = false)
{
    const caution = document.querySelector(".caution");
    caution.style.display = "inline-block";
    caution.style.color = isGreen ? "Green" : "Red";
    document.querySelector("#cautionText").innerHTML = text;
    let cautionY = -100;
    createInterval("caution", 1, () =>
    {
        cautionY += 5;
        if (cautionY <= 50)
            caution.style.transform = `translateX(-50%) translateY(${cautionY}%)`;
        else
            deleteInterval("caution");
    });
    
    await delay(1500);
    createInterval("cautionEnd", 1, () =>
    {
        cautionY -= 5;
        if (cautionY >= -100)
            caution.style.transform = `translateX(-50%) translateY(${cautionY}%)`;
        else
        {
            deleteInterval("cautionEnd");
            caution.style.display = "none";
            caution.style.transform = "translateX(-50%) translateY(-100%)";
        }
    });
}