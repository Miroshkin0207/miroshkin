// Импорт
import { switchOn, switchOff, createInterval, deleteInterval } from "./common.js";

// Заставка вначале
const params = new URLSearchParams(window.location.search);
const mir = document.querySelector(".mir");
const miroshkin = document.querySelector(".miroshkin");

if (params.get("dontNeedAnimation") != "true" && localStorage.getItem("mainAnimation") != "false")
{
    mir.style.display = "inline-block";
    miroshkin.style.display = "inline-block";
    mir.style.opacity = 1; 
    miroshkin.style.opacity = 0;

    const startMirX = mir.offsetLeft;
    let mirX = mir.offsetLeft;
    const mirScale = mir.offsetWidth;
    const startMiroshkinX = miroshkin.offsetLeft;
    let miroshkinX = miroshkin.offsetLeft;
    const miroshkinScale = miroshkin.offsetWidth;
    // На сколько элементы должны отклониться от их исходного положения
    const leftBorder = window.innerWidth / 2 - (mirScale + miroshkinScale) / 2;
    const rightBorder = leftBorder + mirScale;

    setTimeout(async () =>
    {
        await document.fonts.ready;
        createInterval("startMainAnimation", 1, () =>
        {
            if (miroshkin.style.opacity < 1)
                miroshkin.style.opacity = Number(miroshkin.style.opacity || 0) + 0.019;
            if (mirX > leftBorder)
            {
                mirX -= 5;
                mir.style.transform = `translateX(${mirX - startMirX}px)`;
            }
            if (miroshkinX < rightBorder)
            {
                miroshkinX += 5;        
                miroshkin.style.transform = `translateX(${miroshkinX - startMiroshkinX}px)`;
            }
        });
    }, 750);
}
else
{
    mir.remove();
    miroshkin.remove();
    switchOff();   
}

// Конец анимации
if (params.get("dontNeedAnimation") != "true" && localStorage.getItem("mainAnimation") != "false")
{   
    setTimeout(() => {
        deleteInterval("startMainAnimation");
        createInterval("endMainAnimation", 5, () =>
        {
            if (mir.style.opacity > 0)
            {
                mir.style.opacity -= 0.025;
                miroshkin.style.opacity -= 0.025;
            }
            else
            {
                mir.remove();
                miroshkin.remove();
                switchOff();
                setTimeout(() => document.body.style.overflowY = "visible", 1500);  
                deleteInterval("endMainAnimation");
                switchOff();
            }             
        });
    }, 2500);
}

// Цитаты
const quote = document.createElement("p");
const author = document.createElement("p");
quote.id = "quote";
author.id = "author";
document.querySelector(".quoteContainer").appendChild(quote);
document.querySelector(".quoteContainer").appendChild(author);

const quotes = [
    "Ненависть порождает ненависть.",
    "Не ошибается только тот, кто ничего не делает.",
    "Глупо бояться того, что ещё предстоит увидеть и узнать.",
    "Жизнь человека определяется тем, что он считает истинным и правильным. Это и формирует нашу реальность. Вот только что такое истина? Всего лишь понятие, реальность может оказаться миражом. А быть может, люди живут в мире собственных иллюзий?",
    "Те, кто способны простить себя и принять свою натуру, поистине сильны.",
    "Знание не есть ум.",
    "Кто хочет делать — ищет способ, кто не хочет — ищет причину.",
    "Не бывает безвыходных ситуаций. Бывают ситуации, выход из которых тебя не устраивает.",
    "Надо любить жизнь больше, чем смысл жизни.",
    "Понимание — начало согласия.",
    "Бороться и искать, найти и не сдаваться.",
    "Время лечит все раны.",
    "Если быть — так быть лучшим!",
    "Книги — корабли мысли, странствующие по волнам времени и бережно несущие свой драгоценный груз от поколения к поколению.",
    "Забыть друзей не значит повзрослеть.",
    "Тяжело в учении, легко в бою.",
    "Истина — это иллюзия, о которой забыли, что она иллюзия.",
    "Лидеры — торговцы надеждами.",
    "Отсутствие сна — не проблема. Проблема, когда ты не знаешь, ради чего просыпаешься по утрам.",
    "Всё, что мы слышим, — это мнение, а не факт. Всё, что мы видим, — это точка зрения, а не истина.",
    "Я мыслю, следовательно, я существую.",
    "Когда кажется, что весь мир настроен против тебя, помни, что самолёт взлетает против ветра!",
    "\"Невозможно\" — это слово из словаря глупцов.",
    "Бойся не того, кто изучает десять тысяч различных ударов. Бойся того, кто изучает один удар десять тысяч раз.",
    "Неважно, как медленно ты идёшь, пока не останавливаешься.",
    "Иногда люди не хотят слышать правду, потому что не желают разрушать свои иллюзии.",
    "То, что мы знаем, — это капля, а то, что не знаем, — океан.",
    "Никто тебе не друг, никто тебе не враг, но всякий человек тебе учитель.",
    "Любите врагов ваших.",
    "Человек видит мир таким, каков он сам.",
    "Логика может привести вас от пункта А к пункту Б, а воображение — куда угодно.",
    "Сложнее всего начать действовать, всё остальное зависит только от упорства.",
    "Всегда выбирайте самый трудный путь: на нём вы не встретите конкурентов.",
    "Успевает всё тот, кто никуда не торопится."
];

const authors = [
    "Нагато",
    "Альберт Эйнштейн",
    "Итачи",
    "Итачи",
    "Итачи",
    "Сократ",
    "Сократ",
    "Шикамару Нара",
    "Фёдор Михайлович Достоевский", 
    "Бенедикт Спиноза",  
    "Кровавая клятва дружбы из романа Вениамина Каверина «Два капитана»",   
    "Менандр",
    "Чкалов из романа Вениамина Каверина «Два капитана»",
    "Фрэнсис Бэкон",
    "Сайт <a href=\"https://jutsu.ru\">Jutsu.ru</a>",
    "Александр Васильевич Суворов",
    "Фридрих Ницше",
    "Наполеон Бонапарт",  
    "Альберт Эйнштейн",
    "Марк Аврелий",
    "Декарт",
    "Генри Форд",
    "Наполеон Бонапарт",
    "Брюс Ли",
    "Конфуций",
    "Фридрих Ницше",
    "Исаак Ньютон",
    "Сократ",
    "Иисус Христос",
    "Иоганн Вольфганг Гёте",
    "Альберт Эйнштейн",
    "Амелия Эрхарт",
    "Шарль де Голль",
    "Профессор Преображенский из повести Михаила Булгакова «Собачье сердце»"
];

// Получение случайного числа
function getRandom(min, max) 
{
    return min + Math.floor(Math.random() * (max - min + 1));
}

// Отображение текста и проверка повторной цитаты
let before = -1;
document.querySelector("#mainButton").onclick = async () => {
    let n;
    do
    {
        n = getRandom(0, quotes.length - 1);
    } while (n == before)  
    before = n;

    quote.innerHTML = "「 " + quotes[n] + "」";
    author.innerHTML = "— " + authors[n];

    const mainButton = document.querySelector("#mainButton");
    mainButton.innerHTML = "Повторить";
}

// Выпадающие списки
document.querySelector(".tabs").onclick = async () => showList(document.querySelector(".tabs"));
document.querySelectorAll(".tabs")[1].onclick = async () => showList(document.querySelectorAll(".tabs")[1]);
document.querySelectorAll(".tabs")[2].onclick = async () => showList(document.querySelectorAll(".tabs")[2]);
function showList(tab) 
{
    const overlay = document.querySelector(".overlay");
    overlay.style.display = "inline";
    let ul;
    if (tab.innerHTML == "Инструменты")
        ul = document.querySelector("ul");
    else if (tab.innerHTML == "Игры")
        ul = document.querySelectorAll("ul")[1];
    else if (tab.innerHTML == "Приложения")
        ul = document.querySelectorAll("ul")[2];

    ul.style.display = "flex";
    ul.style.width = tab.clientWidth + "px";
    ul.style.left = tab.offsetLeft + "px";
    ul.style.top = tab.offsetTop + tab.clientHeight + "px"

    if (matchMedia("(max-width: 999px)").matches)
        document.querySelector("header").style.zIndex = 1;

    overlay.addEventListener("click", () => {
        ul.style.display = "none";
        overlay.style.display = "none";
        document.querySelector("header").style.zIndex = 2;
    });
}

/* Ссылки */
async function exitMain(page)
{
    await switchOn(page);
    window.addEventListener("pageshow", event => 
    {
        if (event.persisted) 
            switchOff()
    });
}
    
document.getElementsByClassName("tabs")[3].onclick = () => exitMain("settings");
document.getElementsByTagName("button")[5].onclick = () => exitMain("history-of-changes");
document.getElementsByTagName("button")[6].onclick = () => exitMain("list-quotes");

// Инструменты
for (let i = 0; i < document.querySelector("#tools").children.length; i++)
{   
    document.querySelector("#tools").children[i].onclick = () =>
    {
        switch (i)
        {
            case 0:
                exitMain("calculator");
                break;
            case 1:
                exitMain("text-handler");
                break;
            case 2:
                exitMain("password-generator");
                break;
            case 3:
                exitMain("randomizer");
                break;
            case 4:
                exitMain("encoder-text");
                break;
        }
    }
}

// Игры
for (let i = 0; i < document.querySelector("#games").children.length; i++)
{   
    document.querySelector("#games").children[i].onclick = async () =>
    {
        switch (i)
        {
            case 0:
                exitMain("clicker");
                break;
            case 1:
                exitMain("kvadratik/main");
                break;
        }
    }
}

// Приложения
for (let i = 0; i < document.querySelector("#apps").children.length; i++)
{
    document.querySelector("#apps").children[i].onclick = async () =>
    {
        switch (i)
        {
            case 0:
                exitMain("apps/kvadratik");
                break;
        }
    }  
}
