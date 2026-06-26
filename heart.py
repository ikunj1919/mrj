import math 
from turtle import *
def hearta(k):
    return 15 * math.sin(k) ** 3
def heartb(e):
    return 13 * math.cos(e) - 5 *\
    math.cos(2 * e) - 2 *\
    math.cos(3 * e) - math.cos(4 * e)
speed(5000)
bgcolor("black")
for i in  range(9000):
    goto(hearta(i)*20, heartb(i)*20)
    for j in range(5):
        color("#f73487")
    goto(0, 0)

    penup()
goto(0, -220)
color("white")
write("I LOVE YOU MAUSAM ❤️", align="center", font=("Arial Rounded MT Bold", 22, "bold"))
 
done()

  