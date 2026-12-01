from rest_framework import serializers

from .models import Achievement, Category


class CategorySerializer(serializers.ModelSerializer):
    achievement_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Category
        fields = ["id", "name", "slug", "tagline", "description", "accent", "order", "achievement_count"]


class AchievementSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_slug = serializers.CharField(source="category.slug", read_only=True)
    category_accent = serializers.CharField(source="category.accent", read_only=True)

    class Meta:
        model = Achievement
        fields = [
            "id", "title", "slug", "year", "summary", "description", "image_url", "credit",
            "featured", "is_fictional", "category_name", "category_slug", "category_accent",
        ]
