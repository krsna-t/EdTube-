import random
import json
import urllib.request
import urllib.parse
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.views.decorators.csrf import csrf_exempt
from .models import Quote, Task


@require_http_methods(["GET"])
def random_quote(request):
    """Return a random quote from the database."""
    quotes = Quote.objects.all()
    if not quotes.exists():
        return JsonResponse({
            "text": "The beautiful thing about learning is that no one can take it away from you.",
            "author": "B.B. King"
        })
    quote = random.choice(list(quotes))
    return JsonResponse({"text": quote.text, "author": quote.author})


@require_http_methods(["GET"])
def all_quotes(request):
    """Return all quotes."""
    quotes = list(Quote.objects.values('text', 'author'))
    return JsonResponse({"quotes": quotes, "count": len(quotes)})


@require_http_methods(["GET"])
def dictionary_search(request):
    """Proxy to Free Dictionary API to avoid CORS issues."""
    word = request.GET.get('word', '').strip()
    if not word:
        return JsonResponse({"error": "No word provided"}, status=400)

    try:
        url = f"https://api.dictionaryapi.dev/api/v2/entries/en/{urllib.parse.quote(word)}"
        req = urllib.request.Request(url, headers={'User-Agent': 'EdTube/1.0'})
        with urllib.request.urlopen(req, timeout=5) as response:
            data = json.loads(response.read().decode())
        return JsonResponse({"type": "dictionary", "results": data})
    except urllib.error.HTTPError as e:
        if e.code == 404:
            # Try Wikipedia fallback
            return wikipedia_search_internal(word)
        return JsonResponse({"error": "Word not found"}, status=404)
    except Exception as e:
        return JsonResponse({"error": str(e)}, status=500)


def wikipedia_search_internal(term):
    """Internal helper: search Wikipedia."""
    try:
        url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{urllib.parse.quote(term)}"
        req = urllib.request.Request(url, headers={'User-Agent': 'EdTube/1.0'})
        with urllib.request.urlopen(req, timeout=5) as response:
            data = json.loads(response.read().decode())
        return JsonResponse({
            "type": "wiki",
            "title": data.get("title", ""),
            "extract": data.get("extract", ""),
            "thumbnail": data.get("thumbnail", {}).get("source", None),
            "url": f"https://en.wikipedia.org/wiki/{urllib.parse.quote(data.get('title', term))}"
        })
    except Exception as e:
        return JsonResponse({"error": "No results found"}, status=404)


@require_http_methods(["GET"])
def wikipedia_search(request):
    """Proxy to Wikipedia API."""
    term = request.GET.get('term', '').strip()
    if not term:
        return JsonResponse({"error": "No search term provided"}, status=400)
    return wikipedia_search_internal(term)


@csrf_exempt
@require_http_methods(["GET", "POST"])
def tasks(request):
    """Get or create tasks for a session."""
    session_key = request.session.session_key
    if not session_key:
        request.session.create()
        session_key = request.session.session_key

    if request.method == "GET":
        task_list = list(Task.objects.filter(session_key=session_key).values(
            'id', 'text', 'completed', 'created_at'
        ))
        return JsonResponse({"tasks": task_list})

    elif request.method == "POST":
        try:
            body = json.loads(request.body)
            text = body.get('text', '').strip()
            if not text:
                return JsonResponse({"error": "Task text required"}, status=400)
            task = Task.objects.create(session_key=session_key, text=text)
            return JsonResponse({
                "id": task.id,
                "text": task.text,
                "completed": task.completed,
                "created_at": task.created_at.isoformat()
            }, status=201)
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)


@csrf_exempt
@require_http_methods(["PUT", "DELETE"])
def task_detail(request, task_id):
    """Update or delete a specific task."""
    session_key = request.session.session_key

    try:
        task = Task.objects.get(id=task_id, session_key=session_key)
    except Task.DoesNotExist:
        return JsonResponse({"error": "Task not found"}, status=404)

    if request.method == "DELETE":
        task.delete()
        return JsonResponse({"success": True})

    elif request.method == "PUT":
        try:
            body = json.loads(request.body)
            task.completed = body.get('completed', task.completed)
            task.text = body.get('text', task.text)
            task.save()
            return JsonResponse({
                "id": task.id,
                "text": task.text,
                "completed": task.completed,
            })
        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON"}, status=400)
