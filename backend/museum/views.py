from django.db.models import Count, Q
from rest_framework.viewsets import ReadOnlyModelViewSet

from .models import Achievement, Category
from .serializers import AchievementSerializer, CategorySerializer


class CategoryViewSet(ReadOnlyModelViewSet):
    queryset = Category.objects.annotate(achievement_count=Count("achievements"))
    serializer_class = CategorySerializer
    lookup_field = "slug"


class AchievementViewSet(ReadOnlyModelViewSet):
    """Filters: ?category=<slug>  ?q=<text>  ?fictional=true|false  ?featured=true"""

    serializer_class = AchievementSerializer
    lookup_field = "slug"

    def get_queryset(self):
        qs = Achievement.objects.select_related("category")
        p = self.request.query_params
        if p.get("category"):
            qs = qs.filter(category__slug=p["category"])
        if p.get("q"):
            q = p["q"]
            qs = qs.filter(Q(title__icontains=q) | Q(summary__icontains=q) | Q(description__icontains=q))
        if p.get("fictional") in ("true", "false"):
            qs = qs.filter(is_fictional=p["fictional"] == "true")
        if p.get("featured") == "true":
            qs = qs.filter(featured=True)
        return qs
