from html.parser import HTMLParser
from pathlib import Path
import unittest

DRAFT = Path(__file__).resolve().parents[1] / "draft"


class InsightLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.articles = {}
        self.article = None
        self.services = set()
        self.in_services = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "section" and attrs.get("id") in ("care", "menopause-resources"):
            self.in_services = True
        if tag == "article":
            self.article = attrs.get("id", "")
            self.articles[self.article] = []
        if tag == "a":
            href = attrs.get("href", "")
            if self.in_services and href.startswith("insights.html#"):
                self.services.add(href.split("#", 1)[1])
            if self.article is not None:
                self.articles[self.article].append(href)

    def handle_endtag(self, tag):
        if tag == "section":
            self.in_services = False
        if tag == "article":
            self.article = None


class InsightLinkTests(unittest.TestCase):
    def test_service_and_booking_links(self):
        home = InsightLinks()
        home.feed((DRAFT / "index.html").read_text(encoding="utf-8"))
        links = InsightLinks()
        links.feed((DRAFT / "insights.html").read_text(encoding="utf-8"))
        self.assertTrue(links.articles)
        self.assertNotIn("", links.articles)
        menopause = InsightLinks()
        menopause.feed((DRAFT / "menopause-midlife.html").read_text(encoding="utf-8"))
        self.assertEqual(menopause.services, {"bone-health", "protein", "menopause-video"})
        self.assertFalse(home.services & menopause.services)
        self.assertEqual(set(links.articles), home.services | menopause.services)
        for topic, targets in links.articles.items():
            with self.subTest(topic=topic):
                self.assertIn("index.html#locations", targets)
