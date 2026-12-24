class Student:
   school = "Central College"   # class attribute
   def __init__(self, name, marks):
     self.name = name # instance attributes
     self.marks = marks
   def display(self):
     print(self.name, self.marks)
s1 = Student("Ravi",88)
s1.display()