import { getRandom, delay } from "./common.js";
let snowfallInterval, moveInterval, listSnows = [];
export async function startSnowfall()
{
    // Создание снежинок
    snowfallInterval = setInterval(() =>
    {
        if (count < maximumCount)
        {
            let snowElement = document.createElement("div");
            snowElement.classList.add("snow");
            document.body.appendChild(snowElement);
            let snow = new Snow(snowElement);        
            listSnows.push(snow);
            count++;
        } 
    }, 150);

    let count = 0;
    let maximumCount = 75;
    if (matchMedia("max-width: 999px").matches)
        maximumCount = 50;

    // Движение снежинок
    moveInterval = setInterval(async () =>
    {
        listSnows.forEach(snow => 
        {
            if (snow.needToStop)
            {
                setTimeout(async () => 
                {
                    while (snow.element.style.height != "0px")
                    {                      
                        snow.element.style.width = snow.element.clientWidth - 1 + "px";
                        snow.element.style.height = snow.element.clientHeight - 1 + "px";
                        await delay(50);                       
                    }
                    snow.canMove = true;
                    snow.needToDel = true;               
                }, 1500);
                snow.canMove = false;
                snow.needToStop = false;
                return;
            }

            if (!snow.canMove)
                return;

            if (!snow.isStraightPeriod)
            {
                if (snow.direction == "r")
                    snow.x += 1;
                else
                    snow.x -= 1;
            }                         
            snow.y += 1;

            // Меняем направление
            if (getRandom(1, 500) == 5)
                snow.direction = snow.direction == "r" ? "l" : "r";
            // Прямой период
            if (getRandom(1, 500) == 5)
                snow.isStraightPeriod = !snow.isStraightPeriod;

            alert(matchMedia("max-width: 999px").matches);
            if (snow.y == window.screen.height - (matchMedia("max-width: 999px").matches ? 950 : 55))
                snow.needToStop = true;

            // Удаление снежинок
            if (snow.needToDel)
            {
                listSnows.shift();
                snow.element.remove();
                snow = null;
                count--;
            }
        });
    }, 10);
}

export function clearSnow()
{
    clearInterval(snowfallInterval);
    clearInterval(moveInterval);
    listSnows = [];
    document.querySelectorAll(".snow").forEach(snow =>
    {
        snow.remove();
    });
}

class Snow
{
    constructor(element)
    {
        this.element = element;
        this._x = getRandom(5, window.screen.width - 5);
        this.x = this._x;
        this._y = -15;     
        this.y = -15;        
        this.direction = getRandom(1, 2) == 1 ? "r" : "l";
        this.isStraightPeriod = getRandom(1, 2) == 1;
        this.canMove = true;
        this.needToStop = false;
        this.needToDel = false;
    }

    get x() { return this._x }

    set x(value)
    {
        this.element.style.left = this.x + "px";
        this._x = value;
    }

    get y() { return this._y }

    set y(value)
    {
        this.element.style.top = this.y + "px";
        this._y = value;
    }
}
