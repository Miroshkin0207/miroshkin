<<<<<<< HEAD
import { getRandom, createInterval, deleteInterval, listIntervals } from "./common.js";
let listSnows = [];
export async function startSnowfall()
{
    // Создание снежинок
    let count = 0;
    let maximumCount = 125;
    if (window.matchMedia("(max-width: 999px)").matches)
        maximumCount = 40;
    createInterval("snowfall", 150, () =>
=======
import { getRandom, delay } from "./common.js";
let snowfallInterval, moveInterval, listSnows = [];
export async function startSnowfall()
{
    // Создание снежинок
    snowfallInterval = setInterval(() =>
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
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
<<<<<<< HEAD
    });   

    // Движение снежинок
    createInterval("move", 10, () =>
=======
    }, 150);

    let count = 0;
    let maximumCount = 125;
    if (window.matchMedia("(max-width: 999px)").matches)
        maximumCount = 40;

    // Движение снежинок
    moveInterval = setInterval(async () =>
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
    {
        listSnows.forEach(snow => 
        {
            if (snow.needToStop)
            {
<<<<<<< HEAD
                setTimeout(() =>
                {
                    let numberInterval = 1;
                    listIntervals.forEach(i =>
                    {
                        if (i.name.includes("deleteSnow"))
                            numberInterval++;
                    });
                    createInterval(`deleteSnow${numberInterval}`, 50, number =>
                    {
                        if (snow.element.style.height != "0px")
                        {                      
                            snow.element.style.width = snow.element.clientWidth - 1 + "px";
                            snow.element.style.height = snow.element.clientHeight - 1 + "px";                      
                        }
                        else
                        {
                            deleteInterval(`deleteSnow${number}`);
                            snow.needToDel = true;
                        }                                          
                    })              
=======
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
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
                }, 1500);
                snow.canMove = false;
                snow.needToStop = false;
                return;
            }

<<<<<<< HEAD
            if (!snow.canMove && !snow.needToDel)
=======
            if (!snow.canMove)
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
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

            if (snow.y == window.screen.height - (window.matchMedia("(max-width: 999px)").matches ? 200 : 100))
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
<<<<<<< HEAD
    });
=======
    }, 10);
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
}

export function clearSnow()
{
<<<<<<< HEAD
    deleteInterval("snowfall");
    deleteInterval("move");
    listIntervals.forEach(i =>
    {
        if (i.name.includes("deleteSnow"))
            deleteInterval(i.name);
    })
=======
    clearInterval(snowfallInterval);
    clearInterval(moveInterval);
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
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
<<<<<<< HEAD
        this.y = this._y;        
=======
        this.y = -15;        
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
        this.direction = getRandom(1, 2) == 1 ? "r" : "l";
        this.isStraightPeriod = getRandom(1, 2) == 1;
        this.canMove = true;
        this.needToStop = false;
        this.needToDel = false;
    }

    get x() { return this._x }

    set x(value)
    {
<<<<<<< HEAD
        this.element.style.transform = `translateX(${value}px) translateY(${this.y}px)`;
=======
        this.element.style.left = this.x + "px";
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
        this._x = value;
    }

    get y() { return this._y }

    set y(value)
    {
<<<<<<< HEAD
        this.element.style.transform = `translateX(${this.x}px) translateY(${value}px)`;
=======
        this.element.style.top = this.y + "px";
>>>>>>> a75f65e39ea11a83be3d366ca0b26ddceb73bf10
        this._y = value;
    }
}
