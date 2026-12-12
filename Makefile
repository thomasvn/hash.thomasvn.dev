# Local server that tells the browser not to cache, so edited files show up on a normal reload
serve:
	python3 -c 'import http.server as h; \
	h.SimpleHTTPRequestHandler.end_headers = lambda s, end=h.SimpleHTTPRequestHandler.end_headers: (s.send_header("Cache-Control", "no-store"), end(s)); \
	h.test(h.SimpleHTTPRequestHandler, port=8000, bind="127.0.0.1")'
