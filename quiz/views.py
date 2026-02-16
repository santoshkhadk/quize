from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from rest_framework_simplejwt.tokens import RefreshToken
# from rest_framework.decorators import api_view
# from rest_framework.response import Response
# from django.contrib.auth.models import User
from rest_framework import status
from django.db.models import Sum



@api_view(['POST'])
def login_view(request):
    user = authenticate(
        username=request.data.get("username"),
        password=request.data.get("password")
    )
    if not user:
        return Response({"error": "Invalid credentials"}, status=400)

    refresh = RefreshToken.for_user(user)
    return Response({
        "access": str(refresh.access_token),
        "refresh": str(refresh)
    })
import random
from rest_framework.permissions import IsAuthenticated


def generate_question():
    a = random.randint(1, 20)
    b = random.randint(1, 20)
    op = random.choice(["+", "-", "*", "/"])

    if op == "/":
        a = a / b

    question = f"{a} {op} {b}"
    answer = eval(question)
    return question, answer


@api_view(['GET'])
def get_questions(request):
    n = int(request.GET.get("n", 5))
    data = []

    for _ in range(n):
        q, ans = generate_question()
        data.append({"question": q, "answer": ans})

    return Response(data)
@api_view(['POST'])
def register_view(request):
    username = request.data.get("username")
    password = request.data.get("password")

    if not username or not password:
        return Response(
            {"error": "Username and password required"},
            status=status.HTTP_400_BAD_REQUEST
        )

    if User.objects.filter(username=username).exists():
        return Response(
            {"error": "Username already exists"},
            status=status.HTTP_400_BAD_REQUEST
        )

    User.objects.create_user(username=username, password=password)

    return Response({"message": "User registered successfully"})


from .models import Score
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def submit_score(request):
    user = request.user
    score = request.data.get("score")

    if score is None:
        return Response({"error": "Score is required"}, status=400)

    Score.objects.create(user=user, score=score)
    return Response({"message": "Score saved"})

@api_view(['GET'])
def leaderboard_view(request):
    # Aggregate total scores per user
    users = User.objects.annotate(total_score=Sum('score__score')).order_by('-total_score')[:10]  # top 10

    data = [
        {
            "username": u.username,
            "total_score": u.total_score or 0
        }
        for u in users
    ]
    return Response(data)