from django.urls import path
from . import views

urlpatterns = [
    # Quotes
    path('quotes/random/', views.random_quote, name='random-quote'),
    path('quotes/', views.all_quotes, name='all-quotes'),

    # Search
    path('search/dictionary/', views.dictionary_search, name='dictionary-search'),
    path('search/wikipedia/', views.wikipedia_search, name='wikipedia-search'),

    # Tasks
    path('tasks/', views.tasks, name='tasks'),
    path('tasks/<int:task_id>/', views.task_detail, name='task-detail'),
]
