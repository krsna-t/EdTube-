import os
from django.core.management.base import BaseCommand
from api.models import Quote


QUOTES_DATA = """It's not who I am underneath, but what I do that defines me.|Batman
Do or do not. There is no try.|Yoda
Power comes in response to a need, not a desire.|Goku
Hard work is worthless for those that don't believe in themselves.|Naruto Uzumaki
The world isn't fair, but that's no reason to give up on it.|Deku
It ain't about how hard you hit. It's about how hard you can get hit and keep moving forward.|Rocky Balboa
The only limits we have are the ones we place on ourselves.|Master Splinter
With great power comes great responsibility.|Uncle Ben
Fear is the mind-killer. Fear is the little death that brings total obliteration.|Paul Atreides
Dreams don't work unless you do.|John Dutton
Your focus determines your reality.|Qui-Gon Jinn
The past can hurt, but the way I see it, you can either run from it or learn from it.|Rafiki
Success is not final, failure is not fatal: it is the courage to continue that counts.|Winston Churchill
The difference between a master and a beginner is that the master has failed more times than the beginner has ever tried.|Koro Sensei
The greatest teacher, failure is.|Yoda
The man who moves a mountain begins by carrying away small stones.|Confucius
We are what we repeatedly do. Excellence, then, is not an act, but a habit.|Aristotle
Courage is resistance to fear, mastery of fear—not absence of fear.|Mark Twain
Injustice anywhere is a threat to justice everywhere.|Martin Luther King Jr.
Do not dwell in the past, do not dream of the future, concentrate the mind on the present moment.|Buddha
The unexamined life is not worth living.|Socrates
Life must be understood backward. But it must be lived forward.|Søren Kierkegaard
The weak can never forgive. Forgiveness is the attribute of the strong.|Mahatma Gandhi
The mind is everything. What you think you become.|Buddha
A ship is safe in harbor, but that's not what ships are for.|William G.T. Shedd
Education is not the learning of facts, but the training of the mind to think.|Albert Einstein
Your time is limited, so don't waste it living someone else's life.|Steve Jobs
Fortune favors the brave.|Virgil
Knowledge is better than wealth, as it protects you.|Chanakya
Even a mistake may turn out to be the one thing necessary to a worthwhile achievement.|Krishna
We do not rise to the level of our expectations. We fall to the level of our training.|Archilochus
Life isn't about finding yourself. It's about creating yourself.|George Bernard Shaw
An ounce of action is worth a ton of theory.|Ralph Waldo Emerson
Rule your mind, or it will rule you.|Horace
Real knowledge is to know the extent of one's ignorance.|Confucius
We suffer more in imagination than in reality.|Seneca
That which does not kill us makes us stronger.|Friedrich Nietzsche
It does not matter how slowly you go as long as you do not stop.|Confucius
Pain is inevitable. Suffering is optional.|Haruki Murakami
You're braver than you believe, stronger than you seem, and smarter than you think.|Winnie the Pooh
Happiness is not something ready-made. It comes from your own actions.|Dalai Lama
Knowing others is intelligence; knowing yourself is true wisdom.|Lao Tzu
From suffering comes wisdom.|Aeschylus
A wise man learns from the folly of others.|Socrates
Be kind, for everyone you meet is fighting a harder battle.|Plato
To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.|Ralph Waldo Emerson
Steel sharpens steel, just as men sharpen men.|Norse Proverb
The greatest battles are fought within.|Heracles
Even the mightiest oak was once an acorn.|Norse Wisdom
The past cannot be changed, but the future is yet written.|Norse Proverb"""


class Command(BaseCommand):
    help = 'Load quotes into the database'

    def handle(self, *args, **options):
        Quote.objects.all().delete()
        count = 0
        for line in QUOTES_DATA.strip().split('\n'):
            line = line.strip()
            if '|' in line:
                text, author = line.split('|', 1)
                Quote.objects.create(text=text.strip(), author=author.strip())
                count += 1
        self.stdout.write(self.style.SUCCESS(f'Successfully loaded {count} quotes'))
