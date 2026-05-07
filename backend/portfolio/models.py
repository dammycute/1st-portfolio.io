from django.db import models

class Skill(models.Model):
    name = models.CharField(max_length=100)
    category = models.CharField(max_length=100) # e.g., Languages, AI Tools, Frameworks
    proficiency = models.IntegerField(default=0) # 0-100
    is_ai_tool = models.BooleanField(default=False)

    def __str__(self):
        return self.name

class Project(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    image_url = models.URLField(blank=True)
    github_link = models.URLField(blank=True)
    live_link = models.URLField(blank=True)
    ai_tools_used = models.CharField(max_length=200, blank=True) # e.g., ChatGPT, Copilot, Midjourney
    ai_role_description = models.TextField(blank=True) # Description of how AI partnered in this project

    def __str__(self):
        return self.title

class Experience(models.Model):
    company = models.CharField(max_length=200)
    position = models.CharField(max_length=200)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    description = models.TextField()
    is_current = models.BooleanField(default=False)
    ai_integration_at_work = models.TextField(blank=True) # How AI tools were used in this role

    def __str__(self):
        return f"{self.position} at {self.company}"
