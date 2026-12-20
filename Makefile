# Local server that tells the browser not to cache, so edited files show up on a normal reload
serve:
	python3 -c 'import http.server as h; \
	h.SimpleHTTPRequestHandler.end_headers = lambda s, end=h.SimpleHTTPRequestHandler.end_headers: (s.send_header("Cache-Control", "no-store"), end(s)); \
	h.test(h.SimpleHTTPRequestHandler, port=8000, bind="127.0.0.1")'

# Phone layout check in headless Chrome; set CHROME=/path/to/chrome if it isn't found
CHROME ?= $(shell command -v chromium || command -v google-chrome || echo "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
test:
	@python3 -m http.server 8001 -b 127.0.0.1 >/dev/null 2>&1 & pid=$$!; sleep 1; \
	"$(CHROME)" --headless --virtual-time-budget=10000 --dump-dom http://127.0.0.1:8001/tests/layout.html 2>/dev/null \
	  | awk '/<pre id="out">/{f=1} f{print} f&&/<\/pre>/{exit}' | sed 's/<[^>]*>//g' > /tmp/layout.txt; kill $$pid; \
	cat /tmp/layout.txt; grep -q '^PASS' /tmp/layout.txt
