from django.urls import path
from .views import get_orders_history,logout,get_products,get_orders,add_order_item,pay_order,register,get_product
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView


urlpatterns = [
    path('login/', TokenObtainPairView.as_view()),
    path('token/refresh/', TokenRefreshView.as_view()),

    path('logout',logout),
    path('product/<int:id>',get_product),
    path('products/<int:sort>/<str:category>',get_products),
    path('orders',get_orders),
    path('orders/history',get_orders_history),
    path('orders/<int:product_id>',add_order_item),
    path('pay/<int:order_id>/',pay_order),
    path('register',register),
]