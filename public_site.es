if true {
    add_rsp_header('Cache-Control', 'no-store')
}

if match_re($uri, '^/releases/[0-9a-f]{40}/cancer-screening[.]html$') {
    rewrite('https://www.fergusonhealth.com/cancer-screening.html', 'redirect', 301)
}

if match_re($uri, '^/releases/[0-9a-f]{40}/depistage-cancers-france[.]html$') {
    rewrite('https://www.fergusonhealth.com/depistage-cancers-france.html', 'redirect', 301)
}

if match_re($uri, '^/releases/[0-9a-f]{40}/insights[.]html$') {
    rewrite('https://www.fergusonhealth.com/insights.html', 'redirect', 301)
}

if match_re($uri, '^/releases/[0-9a-f]{40}/krebsfrueherkennung[.]html$') {
    rewrite('https://www.fergusonhealth.com/krebsfrueherkennung.html', 'redirect', 301)
}

if match_re($uri, '^/releases/[0-9a-f]{40}/menopause-midlife[.]html$') {
    rewrite('https://www.fergusonhealth.com/menopause-midlife.html', 'redirect', 301)
}

if match_re($uri, '^/releases/[0-9a-f]{40}/minimally-invasive-procedures[.]html$') {
    rewrite('https://www.fergusonhealth.com/gynecological-surgery.html', 'redirect', 301)
}

if match_re($uri, '^/releases/[0-9a-f]{40}/pmos[.]html$') {
    rewrite('https://www.fergusonhealth.com/pmos.html', 'redirect', 301)
}

if match_re($uri, '^/releases/[0-9a-f]{40}/referrals[.]html$') {
    rewrite('https://www.fergusonhealth.com/referrals.html', 'redirect', 301)
}

if match_re($uri, '^/releases/[0-9a-f]{40}/us-cancer-screening[.]html$') {
    rewrite('https://www.fergusonhealth.com/us-cancer-screening.html', 'redirect', 301)
}

if eq($scheme, 'http') {
    rewrite(concat('https://www.fergusonhealth.com', $uri), 'redirect', 301)
}

if eq($uri, '/preview.html') {
    rewrite('https://www.fergusonhealth.com/', 'redirect', 301)
}

if or(eq($uri, '/__preview_auth'), eq($uri, '/__preview_logout')) {
    exit(404, 'Not found.')
}

if eq($uri, '/robots.txt') {
    add_rsp_header('Content-Type', 'text/plain; charset=utf-8')
    exit(200, concat('User-agent: *', tochar(10), 'Allow: /', tochar(10), tochar(10), 'Sitemap: https://www.fergusonhealth.com/sitemap.xml', tochar(10)))
}
