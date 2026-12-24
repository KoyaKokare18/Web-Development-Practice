class Account:
   def __init__(self, balance=0):
     self._balance = balance
   def deposit(self, amount):
     if amount > 0:
      self._balance += amount
   def get_balance(self):
      return self._balance

account=Account(1000)
account.deposit(500)
print(account.get_balance())
  