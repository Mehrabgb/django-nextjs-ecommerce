from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Product,Order,OrderItem
from rest_framework import status
from .serializers import OrderItemSerializer,ProductSerializer,OrderSerializer,CreateOrderItemSerializer,RegisterSerializer
from django.shortcuts import get_object_or_404
from rest_framework.permissions import IsAuthenticated

@api_view(['GET'])
def get_products(request,sort,category):
    if sort not in [1, 2, 3, 4]:
        return Response(
            {'error': 'Invalid sort option'},
            status=status.HTTP_400_BAD_REQUEST
    )
    if category=='all' :
        if sort == 1 :
            products = Product.objects.all()
        elif sort == 2:
            products = Product.objects.all().order_by('-price')
        elif sort == 3:
            products = Product.objects.all().order_by('price')
        elif sort == 4:
            products = Product.objects.all().order_by('-sales')
    else:
        if sort == 1 :
            products = Product.objects.filter(category=category)
        elif sort == 2:
            products = Product.objects.filter(category=category).order_by('-price')
        elif sort == 3:
            products = Product.objects.filter(category=category).order_by('price')
        elif sort == 4:
            products = Product.objects.filter(category=category).order_by('-sales')
        
    serializer = ProductSerializer(products, many=True)

    return Response(serializer.data)


@api_view(['GET'])
def get_product(request,id):
    product = Product.objects.get(id=id)
    serializer = ProductSerializer(product)
    return Response(serializer.data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_orders(request):
    order = Order.objects.filter(buyer=request.user,ispaid=False).first()

    if not order:
        order = Order.objects.create(buyer=request.user,ispaid=False)

    serializer = OrderSerializer(order)

    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_orders_history(request):
    order = Order.objects.filter(buyer=request.user,ispaid=True)

    serializer = OrderSerializer(order, many=True)

    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_order_item(request, product_id):

    order = get_object_or_404(Order,buyer=request.user,ispaid=False)
    product = get_object_or_404(Product, id=product_id)

    serializer = CreateOrderItemSerializer(data=request.data)

    if serializer.is_valid():

        quantity = serializer.validated_data['quantity']

        order_item, created = OrderItem.objects.get_or_create(
            order=order,
            product=product,
            defaults={'quantity': quantity}
        )

        if not created:
            order_item.quantity = quantity
            order_item.save()

        return Response(
            OrderItemSerializer(order_item).data,
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def pay_order(request, order_id):

    order = get_object_or_404(Order,id=order_id,buyer=request.user)
    orderitems = OrderItem.objects.filter(order_id=order_id)

    if order.ispaid:
        return Response(
            {'error': 'Order is already paid'},
            status=status.HTTP_400_BAD_REQUEST
        )
    for item in orderitems:
        item.product.inventory -= item.quantity
        item.product.sales += item.quantity
        item.product.save()

    order.ispaid = True
    order.address=request.data.get('address')
    order.save()

    new_order = Order.objects.create(buyer=request.user,ispaid=False)
    
    return Response(
        {
            'message': 'Order paid successfully',
            'order_id': order.id,
            'ispaid': order.ispaid
        },
        status=status.HTTP_200_OK
    )

        #authentication

@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {'message': 'User created successfully'},
            status=status.HTTP_201_CREATED
        )

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

from rest_framework_simplejwt.tokens import RefreshToken

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout(request):
    try:
        refresh_token = request.data['refresh']
        token = RefreshToken(refresh_token)
        token.blacklist()

        return Response({'message': 'Logged out successfully'})

    except Exception:
        return Response(
            {'error': 'Invalid token'},
            status=status.HTTP_400_BAD_REQUEST
        )