from django.core.validators import MaxValueValidator, MinValueValidator
from django.db import models
from django.utils.text import slugify

LAST_REAL_YEAR = 2026  # anything after this year is a fictional future concept


class Category(models.Model):
    name = models.CharField(max_length=80)
    slug = models.SlugField(unique=True)
    tagline = models.CharField(max_length=160, blank=True)
    description = models.TextField()
    accent = models.CharField(max_length=7, default="#4FE3F5", help_text="Hex colour, e.g. #4FE3F5")
    order = models.PositiveSmallIntegerField(default=0)

    class Meta:
        ordering = ["order", "name"]
        verbose_name_plural = "categories"

    def __str__(self):
        return self.name


class Achievement(models.Model):
    title = models.CharField(max_length=140)
    slug = models.SlugField(unique=True, blank=True)
    year = models.PositiveSmallIntegerField(
        validators=[MinValueValidator(2006), MaxValueValidator(2046)],
        help_text="2006-2026 = real achievement. 2027-2046 = fictional future concept.",
    )
    category = models.ForeignKey(Category, on_delete=models.CASCADE, related_name="achievements")
    summary = models.CharField(max_length=280)
    description = models.TextField()
    image_url = models.URLField(blank=True, help_text="Optional. A fallback is shown if empty or broken.")
    credit = models.CharField(max_length=160, blank=True, help_text="Who or what is behind it")
    featured = models.BooleanField(default=False)
    is_fictional = models.BooleanField(editable=False, default=False)

    class Meta:
        ordering = ["year", "title"]

    def save(self, *args, **kwargs):
        self.is_fictional = self.year > LAST_REAL_YEAR
        if not self.slug:
            base = slugify(self.title)[:120]
            self.slug = base if not Achievement.objects.filter(slug=base).exists() else f"{base}-{self.year}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.title} ({self.year})"
