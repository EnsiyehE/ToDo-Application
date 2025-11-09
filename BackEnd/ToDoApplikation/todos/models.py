from django.db import models
from pygments.lexers import get_all_lexers
from pygments.styles import get_all_styles

LEXERS = [item for item in get_all_lexers() if item[1]]
LANGUAGE_CHOICES = sorted([(item[1][0], item[0]) for item in LEXERS])
STYLE_CHOICES = sorted([(item, item) for item in get_all_styles()])


class Todo(models.Model):
    STATUS_CHOICES = [
        ("offen", "Offen"),
        ("in_bearbeitung", "In Bearbeitung"),
        ("erledigt", "Erledigt"),
    ]
    id = models.AutoField(primary_key=True)
    titel = models.CharField()
    beschreibung = models.TextField(blank=True, null=True,max_length=500)
    status = models.CharField(choices=STATUS_CHOICES, default="offen")
    erstellt_am = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["id", "erstellt_am"]

    def __str__(self):
        return self.titel