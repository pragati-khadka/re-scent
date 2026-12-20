
# RE:SCENT – Network Analysis

## 1. Website Request

The RE:SCENT website is hosted using GitHub Pages. When a user opens the website, the browser sends an HTTP GET request to the server to retrieve the website files.

- Request Method: GET
- Website URL: https://pragati-khadka.github.io/re-scent/
- Protocol: HTTPS
- Status: 304 Not Modified (as shown in the browser Network screenshot)

A GET request is used to retrieve resources from a server. A 304 Not Modified response means the browser can use its cached copy because the resource has not changed.

## 2. data.json Request

The website uses JavaScript fetch() to request survey records from data.json.

- Request Method: GET
- File URL: https://pragati-khadka.github.io/re-scent/data.json
- Response Status: 200 OK (as shown in the Network screenshot)
- Content Type: application/json

The JSON file contains anonymous survey records. JavaScript reads the response and displays the records on the website.

## 3. Important Response Headers

The following response headers were observed in the browser Developer Tools:

1. Content-Type: application/json
   - Indicates that the server is sending JSON-formatted data.

2. Cache-Control: max-age=600
   - Allows the browser to cache the resource for 600 seconds (10 minutes).

3. ETag: W/"6b27dcda-2531"
   - Provides a version identifier for the resource. The browser can use it to check whether the resource has changed.

## 4. Browser Cache (Second Load)

When the website is loaded again, the browser may use its cached resources instead of downloading everything again.

The Network screenshot shows a 304 Not Modified response for the website request. This indicates that the cached resource can be reused because it has not changed.

Caching helps reduce unnecessary network requests and can make the website load faster.

## 5. URL Structure

Example URL:

https://pragati-khadka.github.io/re-scent/

The URL contains three main parts:

- Scheme: https
- Host: pragati-khadka.github.io
- Path: /re-scent/

HTTPS provides an encrypted connection between the browser and the website server.

## 6. DNS Lookup

The DNS lookup was performed using the Windows Command Prompt command:

nslookup pragati-khadka.github.io

The lookup returned IPv4 and IPv6 addresses for the GitHub Pages host.

DNS (Domain Name System) translates a domain name into IP addresses so that the browser can locate the server.

The DNS lookup output and screenshot are included below.

## 7. Static or Dynamic Website

RE:SCENT is a static website hosted on GitHub Pages.

It uses HTML for structure, CSS for styling, JavaScript for interaction, and JSON for survey data.

JavaScript runs in the user's browser to fetch and display records, search and filter responses, and store locally submitted records using localStorage.

The website does not require a server-side database or backend application.

## 8. Network Screenshots

### 1. Website Request
![Website Request](network-screenshots/page-request.png)

### 2. data.json Request Details
![data.json Request](network-screenshots/data-json-general.png)

### 3. data.json Response Headers
![Response Headers](network-screenshots/data-json-response-headers.png)

### 4. Browser Cache (Second Load)
![Browser Cache](network-screenshots/second-load-cache.png)

### 5. DNS Lookup
![DNS Lookup](network-screenshots/dns-lookup.png)
