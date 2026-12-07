# GitHub Activity CLI

A simple command-line application built with Python that fetches and displays the recent public activity of any GitHub user using the GitHub REST API.

## Features

- Fetches recent public GitHub activity using the GitHub Events API.
- Displays activities in a human-readable format.
- Identifies push events and groups them by repository and branch.
- Detects branch creation and deletion from push events.
- Tracks repository stars, issue activities, repository creation, and forks.
- Handles common errors, including invalid usernames, API rate limits, network failures, and request timeouts.
- Uses only Python's standard library. No external dependencies required.

## Requirements

- Python 3.9 or later
- Internet connection

## Usage

Clone this repository:

```bash
git clone <your-repository-url>
```

Navigate to the project directory:

```bash
cd git-usertracker
```

Run the application:

```bash
python3 github-activity.py <username>
```

Replace `<username>` with the GitHub username whose activity you want to view.

For example:

```bash
python3 github-activity.py kamranahmedse
```

## Example Output

```text
- Pushed 3 times to main branch of kamranahmedse/developer-roadmap
- Repo kamranahmedse/developer-roadmap was starred
- Opened an issue in kamranahmedse/developer-roadmap
- Created branch feature-login in kamranahmedse/developer-roadmap
- Forked kamranahmedse/developer-roadmap
```

*Example output is illustrative.*

Note: Push counts represent the number of push events, not the number of individual commits.

## Error Handling

The application handles common errors gracefully:

| Error | Description |
|---|---|
| Missing username | Prompts the user to provide a GitHub username |
| HTTP 404 | GitHub user not found |
| HTTP 403 / 429 | API access restriction or rate limit exceeded |
| HTTP 5xx | GitHub server error |
| Network error | Connection or internet-related failure |
| Timeout | GitHub request took too long |
| Invalid JSON | Unable to parse the API response |

If the user has no recent public activity, the application displays an appropriate message.

## API Used

This project uses the GitHub REST API:

```text
https://api.github.com/users/<username>/events
```

For more information, refer to the [GitHub REST API documentation](https://docs.github.com/en/rest/activity/events).

## Technologies Used

- **Python 3** – Core programming language
- **urllib** – HTTP requests
- **json** – JSON response parsing
- **sys** – Command-line argument handling

All functionality is implemented using Python's standard library without external libraries or frameworks.

## What I Learned

Through this project, I practised:

- Working with REST APIs and HTTP requests.
- Fetching and processing JSON data.
- Handling nested dictionaries and lists.
- Working with command-line arguments.
- Implementing exception handling.
- Processing and formatting API responses.
- Using Python functions and the `if __name__ == "__main__"` entry point.

---

**Built as a hands-on project to practise Python, API integration, and command-line application development.**