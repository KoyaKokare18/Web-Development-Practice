from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass
class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14 * self.radius ** 2


class Rectangle(Shape):
    def __init__(self, length, readth):
        self.length = length
        self.breadth = breadth

    def area(self):
        return self.length * self.breadth


c = Circle(5)
r = Rectangle(10, 5)

print(c.area())  # 78.5
print(r.area())  # 50    