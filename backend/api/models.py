from django.db import models
from django.contrib.auth.models import User


class Product(models.Model):
    title=models.CharField(max_length=100)
    category=models.CharField(max_length=100)
    description=models.TextField()
    price=models.IntegerField()
    image=models.ImageField(upload_to='products/image/')
    inventory=models.IntegerField()
    sales=models.IntegerField()

class Order(models.Model):
    buyer = models.ForeignKey(User, on_delete=models.CASCADE)
    address=models.TextField()
    ispaid = models.BooleanField(default=False)

class OrderItem(models.Model):
    order = models.ForeignKey(Order,on_delete=models.CASCADE)
    product=models.ForeignKey(Product,on_delete=models.CASCADE)
    quantity=models.IntegerField(default=1)

