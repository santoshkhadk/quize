from django.urls import path
from .views import register_view, login_view, get_questions,submit_score,leaderboard_view


urlpatterns = [
    path("register/", register_view),
    path("login/", login_view),
    path("questions/", get_questions),
    path("submit-score/", submit_score),
      path("leaderboard/", leaderboard_view),

]