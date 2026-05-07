from django.test import TestCase
from .models import Skill, Project

class PortfolioModelTest(TestCase):
    def setUp(self):
        self.skill = Skill.objects.create(name="AI Test Skill", category="Testing", proficiency=100, is_ai_tool=True)
        self.project = Project.objects.create(title="AI Test Project", description="Test Desc")

    def test_skill_creation(self):
        self.assertEqual(self.skill.name, "AI Test Skill")
        self.assertTrue(self.skill.is_ai_tool)

    def test_project_creation(self):
        self.assertEqual(self.project.title, "AI Test Project")
