from django.db import models


class Quote(models.Model):
    text = models.TextField()
    author = models.CharField(max_length=200)

    def __str__(self):
        return f'"{self.text[:50]}..." — {self.author}'

    class Meta:
        ordering = ['?']  # Random ordering


class Task(models.Model):
    """Server-side task storage (optional - frontend can also use localStorage)"""
    session_key = models.CharField(max_length=100)
    text = models.CharField(max_length=500)
    completed = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.text

    class Meta:
        ordering = ['-created_at']
