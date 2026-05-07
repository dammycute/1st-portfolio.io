from django.core.management.base import BaseCommand
from portfolio.models import Skill, Project, Experience
from datetime import date

class Command(BaseCommand):
    help = 'Seeds the database with sample portfolio data'

    def handle(self, *args, **options):
        # Clear existing data
        Skill.objects.all().delete()
        Project.objects.all().delete()
        Experience.objects.all().delete()

        # Skills
        skills = [
            {'name': 'Python', 'category': 'Languages', 'proficiency': 90, 'is_ai_tool': False},
            {'name': 'React', 'category': 'Frameworks', 'proficiency': 85, 'is_ai_tool': False},
            {'name': 'Django', 'category': 'Frameworks', 'proficiency': 80, 'is_ai_tool': False},
            {'name': 'GitHub Copilot', 'category': 'AI Tools', 'proficiency': 95, 'is_ai_tool': True},
            {'name': 'ChatGPT API', 'category': 'AI Tools', 'proficiency': 85, 'is_ai_tool': True},
            {'name': 'Claude', 'category': 'AI Tools', 'proficiency': 90, 'is_ai_tool': True},
            {'name': 'LangChain', 'category': 'AI Tools', 'proficiency': 75, 'is_ai_tool': True},
        ]
        for s in skills:
            Skill.objects.create(**s)

        # Projects
        projects = [
            {
                'title': 'AI-Powered Task Orchestrator',
                'description': 'A smart task manager that uses LLMs to break down complex goals into actionable steps.',
                'ai_tools_used': 'ChatGPT (GPT-4o), LangChain, GitHub Copilot',
                'ai_role_description': 'AI was used to generate the initial project structure, write unit tests, and provide the core NLP logic for task decomposition.'
            },
            {
                'title': 'Neural-Style Portfolio Website',
                'description': 'A high-performance portfolio site built with React and Django, optimized via AI-driven refactoring.',
                'ai_tools_used': 'Claude 3.5 Sonnet, Cursor',
                'ai_role_description': 'Used AI to optimize CSS performance and refactor complex React components for better maintainability.'
            }
        ]
        for p in projects:
            Project.objects.create(**p)

        # Experience
        Experience.objects.create(
            company='Futuristic Solutions Inc.',
            position='AI-Augmented Developer',
            start_date=date(2022, 1, 1),
            description='Leading development of web applications with a focus on AI integration.',
            is_current=True,
            ai_integration_at_work='Standardized the use of LLM-based coding assistants across the team, increasing sprint velocity by 40%.'
        )

        self.stdout.write(self.style.SUCCESS('Successfully seeded portfolio data'))
