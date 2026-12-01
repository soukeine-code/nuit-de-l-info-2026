from django.core.management.base import BaseCommand

from museum.models import Achievement, Category
from museum.seed_data import ACHIEVEMENTS, CATEGORIES


class Command(BaseCommand):
    help = "Load sample museum content. Does nothing if content already exists."

    def handle(self, *args, **options):
        if Achievement.objects.exists():
            self.stdout.write("Museum already has content - skipped.")
            return
        cats = {}
        for i, (slug, name, tagline, description, accent) in enumerate(CATEGORIES):
            cats[slug] = Category.objects.create(
                slug=slug, name=name, tagline=tagline, description=description, accent=accent, order=i
            )
        for title, year, cat, summary, description, credit, featured in ACHIEVEMENTS:
            Achievement.objects.create(
                title=title, year=year, category=cats[cat], summary=summary,
                description=description, credit=credit, featured=featured,
            )
        self.stdout.write(self.style.SUCCESS(f"Loaded {len(CATEGORIES)} rooms and {len(ACHIEVEMENTS)} exhibits."))
