# Network Analysis – Waling Water Watch

## 1. Introduction

This document explains the network communication of the Waling Water Watch website. The website is hosted using GitHub Pages and loads water supply records from a JSON file using JavaScript's Fetch API.

## 2. HTTP Requests

The browser sends HTTP requests when a visitor opens the website.

### Main webpage request

- Request URL: `https://neupaneshankar449.github.io/sdg-local-impact/`
- Resource: Main HTML document
- HTTP method: GET
- Status code: 304 Not Modified

### JSON data request

- Resource: `data.json`
- HTTP method: GET
- Status code: 200 OK (from disk cache)
- Purpose: JavaScript uses the Fetch API to request water supply records.

## 3. Response Headers

Response headers provide information about the server's response.

The following headers were observed in Google Chrome Developer Tools:

| Header | Observed value | Meaning |
|---|---|---|
| Content-Type | application/json; charset=utf-8 | Identifies the JSON response and UTF-8 character encoding. |
| Cache-Control | max-age=600 | Allows the response to be considered fresh for 600 seconds. |
| Content-Encoding | gzip | Indicates that the response content was compressed using gzip. |
| ETag | W/"6b25580a-10e2" (data.json) | Identifies a particular version of the resource. |
| Last-Modified | Fri, 18 Dec 2026 15:58:02 GMT | Shows when the JSON resource was last modified. |
| X-Cache | MISS (data.json) / HIT (main document) | Reports the cache result at the caching layer. |

## 4. Browser Caching

Browser caching allows previously downloaded resources to be reused.

During testing, the main webpage returned:

- Status code: 304 Not Modified
- Cache-Control: max-age=600
- X-Cache: HIT

The 304 response indicates that the browser's cached copy could be reused because the resource had not changed.

The data.json request showed 200 OK (from disk cache) in Chrome. This means the browser served the JSON file from its local disk cache.

## 5. URL Anatomy

The live website URL is:

`https://neupaneshankar449.github.io/sdg-local-impact/`

Its parts are:

- Protocol: `https`
- Domain: `neupaneshankar449.github.io`
- Repository path: `/sdg-local-impact/`
- Resource example: `data.json`

HTTPS provides encrypted communication between the browser and the website server.

## 6. DNS Lookup

DNS (Domain Name System) translates domain names into IP addresses.

The following command was executed in Windows PowerShell:

`nslookup neupaneshankar449.github.io`

The lookup returned these IPv4 addresses:

- 185.199.108.153
- 185.199.109.153
- 185.199.110.153
- 185.199.111.153

It also returned these IPv6 addresses:

- 2606:50c0:8003::153
- 2606:50c0:8000::153
- 2606:50c0:8001::153
- 2606:50c0:8002::153

The DNS server was displayed as Unknown, but the lookup successfully returned IP addresses for the website domain.

## 7. Static vs Dynamic Websites

A static website serves files such as HTML, CSS, JavaScript, and JSON. GitHub Pages hosts the files for this project.

JavaScript makes the website interactive in the browser by rendering records, searching, filtering, sorting, and updating the summary.

The report form stores submitted records in the browser's localStorage. It does not send them to a server database.

## 8. Evidence Screenshots

The following screenshots are included in the screenshots folder:

1. Main webpage request and response headers.
2. JSON data request and response headers.
3. DNS lookup using nslookup.

## 9. Conclusion

The project uses HTTP GET requests to load the webpage and JSON data. Browser Developer Tools help inspect requests, response headers, and caching. DNS resolves the website's domain name into IP addresses, while JavaScript provides interactive features in the browser.