from django.contrib import admin

from .models import Achievement, Category

admin.site.site_header = "MUSEUM 2046 - Curator"


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "accent", "order")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(Achievement)
class AchievementAdmin(admin.ModelAdmin):
    list_display = ("title", "year", "category", "is_fictional", "featured")
    list_filter = ("category", "is_fictional", "featured")
    search_fields = ("title", "summary", "description")
    readonly_fields = ("is_fictional",)
