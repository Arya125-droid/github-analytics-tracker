# GitHub User Activity CLI

A lightning-fast Command Line Interface (CLI) application built with modern, native Node.js (ES Modules) that fetches and beautifully displays real-time GitHub user event metrics right inside your terminal.

This project is a fully completed solution for the **[GitHub User Activity](https://roadmap.sh/projects/github-user-activity)** challenge on **Roadmap.sh**.

---

## Architectural Constraints & Highlights

This utility was developed following strict production constraints designed to maximize optimization and minimize package footprints:

* **Zero External Dependencies:** Built entirely with native Node.js global APIs. No `axios`, `request`, or external third-party HTTP wrappers were utilized to fetch network data streams.
* **Native Protocol Handling:** Leverages the native asynchronous `fetch()` architecture to open and parse network sockets cleanly across asynchronous event loops.
* **Defensive Payload Fallbacks:** Programmed with multi-tiered short-circuit fallback logic to gracefully handle variations in GitHub's real-time event JSON payload structures (such as branch ref-updates missing explicit commit sizes), preventing `undefined` tokens from leaking into the interface.
* **Robust Error Isolation boundaries:** Built-in network interceptors catch explicit API failures, network dropouts, or `404 Not Found` statuses gracefully without throwing fatal thread stack-trace crashes.

---

## Tech Stack & Pillars Covered

* **Runtime Platform:** Node.js (v24+)
* **Module Engine:** ECMAScript Modules (ESM) via `"type": "module"`
* **Network Protocol Layer:** Native REST HTTP over TLS (GitHub API v3)
* **Pillars Mastered:** Network Error Boundary Management, Short-Circuit Evaluation, and Script-to-Executable Symlinking.

---

## Project Directory Layout

```text
github-activity/
├── package-lock.json
├── package.json          
└── src/
    └── server.js    
```
---

## Installation & Global Environment Configuration

To turn this local script into a global terminal tool available from any directory on your operating system, follow these configuration steps:

1. **Enable Script Execution Permissions**
Open your terminal inside the project root folder and unlock your environment shell execution privileges for your script:
```Bash
chmod +x src/server.js 
```

2. **Link the Binary Globally**
Instruct your system environment path registry to associate the executable keyword (`github-activity`) specified in your `package.json` to your local script repository:
```Bash
npm link
```
---

## Command Execution and Testing Suite

Once linked, close your current terminal tab and open a brand-new window from any directory path on your machine to interface with the GitHub REST API:

1. **Run with Real GitHub Data**
Provide any valid GitHub username as a direct trailing command-line argument:
```Bash
github-activity Arya125-droid
```

**Expected Output:**

```Plaintext
Recent Activity for GitHub User: Arya125-droid
=================================================
- Pushed 3 commit(s) to Arya125-droid/task-tracker
- Created a new branch in Arya125-droid/task-tracker
- Triggered a PullRequestEvent in LabsCrypt/flowfi
```

2. **Verify the Missing Argument Guard Gate**
Test the application boundaries by calling the binary without appending any target username:
```Bash
github-activity
```

**Expected Output:**

```Plaintext
Please provide a GitHub username as an argument.
```

3. **Verify the API 404 Error Boundary**
Ensure fake usernames or empty accounts are handled cleanly without crashing the CLI application process:
```Bash
github-activity fakeuserthatdefinitelydoesnotexist12345
```

**Expected Output:** 

```Plaintext
ERROR: User 'fakeuserthatdefinitelydoesnotexist12345' not found.
```

## Engineering Detail: The User-Agent Constraint

This application overrides default fetch headers to explicitly include a custom `User-Agent` string (`User-Agent: node.js-cli-app`). The GitHub REST API strictly requires this identifier to track bot frequencies and prevent rogue scraping. Making an unauthenticated network handshake without this signature triggers an immediate `403 Forbidden` response from GitHub's outermost edge security gateway.

