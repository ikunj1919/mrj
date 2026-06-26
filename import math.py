import math
from turtle import *

def hearta(k):
    return 15 * math.sin(k) ** 3

def heartb(e):
    return 13 * math.cos(e) - 5 * math.cos(2 * e) - 2 * math.cos(3 * e) - math.cos(4 * e)

speed(0)
bgcolor("black")
color("#f73487")
hideturtle()

for i in range(9000):
    x = hearta(i) * 20
    y = heartb(i) * 20
    goto(x, y)
    goto(0, 0)

# Heart bann gaya, ab text likhte hai
penup()
goto(0, -220)
color("yellow")
write("I LOVE YOU MAUSAM ❤️", align="center", font=("Arial Rounded MT Bold", 22, "bold"))

done()