"""Local SEO prototype. Never deploy this directory."""
import tempfile, subprocess
from xml.etree import ElementTree as ET
from urllib.parse import urlsplit, urljoin
from html.parser import HTMLParser
from build import ROOT, build, SITE

from pathlib import Path
NAMESPACE = 'http://www.sitemaps.org/schemas/sitemap/0.9'

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links, self.canon = set(), [], []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if 'id' in a:
            self.ids.add(a['id'])
        if a.get('rel') == 'canonical':
            self.canon.append(a['href'])
        for key in ('href', 'src', 'poster'):
            if a.get(key):
                self.links.append(a[key])

def preview():
    revision = subprocess.check_output(['git','rev-parse','HEAD'], cwd=ROOT, text=True).strip()
    out = Path(tempfile.mkdtemp(prefix='fwh-local-')) / 'site'
    build(revision, output=out)
    parsed = {}
    for source in sorted(out.glob('*.html')):
        if source.name == 'preview.html':
            continue
        new = '/' if source.name == 'index.html' else '/' + source.name
        parsed[new] = Links()
        parsed[new].feed(source.read_text())
        assert parsed[new].canon == [SITE+new]
    xml = out/'sitemap.xml'
    assert sorted(e.text for e in ET.parse(xml).iter('{'+NAMESPACE+'}loc')) == sorted(SITE+p for p in parsed)
    count = 0
    for page, doc in parsed.items():
        for link in doc.links:
            u = urlsplit(urljoin(SITE+page,link))
            if u.hostname != 'www.fergusonhealth.com':
                continue
            count += 1
            if u.path in parsed:
                assert not u.fragment or u.fragment in parsed[u.path].ids, (page,link)
            else:
                assert not u.path.endswith('.html') and (out/u.path[1:]).is_file(), (page,link)
    print(out,len(parsed),count)

if __name__ == '__main__':
    preview()
