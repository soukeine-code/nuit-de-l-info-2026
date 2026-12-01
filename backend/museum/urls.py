from rest_framework.routers import DefaultRouter

from .views import AchievementViewSet, CategoryViewSet

router = DefaultRouter()
router.register("categories", CategoryViewSet, basename="category")
router.register("achievements", AchievementViewSet, basename="achievement")
urlpatterns = router.urls
