import { getRandom, createInterval, deleteInterval, listIntervals } from "./common.js";
let listSnows = [];
export async function startSnowfall()
{
    // Создание снежинок
    let count = 0;
    let maximumCount = 125;
    let createSnowPeriod = 150;
    if (window.matchMedia("(max-width: 999px)").matches)
    {
        maximumCount = 70;
        createSnowPeriod = 250;
    }
    createInterval("snowfall", createSnowPeriod, () =>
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
    });   

    // Движение снежинок
    createInterval("move", 10, () =>
    {
        listSnows.forEach(snow => 
        {
            if (snow.needToStop)
            {
                setTimeout(() =>
                {
                    let numberInterval = 1;
                    listIntervals.forEach(i =>
                    {
                        if (i.name.includes("deleteSnow") && Number(i.name.slice(10)) >= numberInterval)
                            numberInterval = Number(i.name.slice(10)) + 1;
                    });
                    createInterval(`deleteSnow${numberInterval}`, 50, numberInterval =>
                    {
                        if (snow.element.style.height != "0px")
                        {                      
                            snow.element.style.width = snow.element.clientWidth - 1 + "px";
                            snow.element.style.height = snow.element.clientHeight - 1 + "px";                      
                        }
                        else
                        {
                            let maximumNumberInterval = 1;
                            listIntervals.forEach(i =>
                            {
                                if (i.name.includes("deleteSnow") && Number(i.name.slice(10)) >= maximumNumberInterval)
                                    maximumNumberInterval = Number(i.name.slice(10)) + 1;
                            });
                            deleteInterval(`deleteSnow${maximumNumberInterval}`);
                            snow.needToDel = true;
                        }                                          
                    })              
                }, 1500);
                snow.canMove = false;
                snow.needToStop = false;
                return;
            }

            if (!snow.canMove && !snow.needToDel)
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
    });
}

export function clearSnow()
{
    deleteInterval("snowfall");
    deleteInterval("move");
    listIntervals.forEach(i =>
    {
        if (i.name.includes("deleteSnow"))
            deleteInterval(i.name);
    })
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
        this.y = this._y;        
        this.direction = getRandom(1, 2) == 1 ? "r" : "l";
        this.isStraightPeriod = getRandom(1, 2) == 1;
        this.canMove = true;
        this.needToStop = false;
        this.needToDel = false;
    }

    get x() { return this._x }

    set x(value)
    {
        this.element.style.transform = `translateX(${value}px) translateY(${this.y}px)`;
        this._x = value;
    }

    get y() { return this._y }

    set y(value)
    {
        this.element.style.transform = `translateX(${this.x}px) translateY(${value}px)`;
        this._y = value;
    }
}
