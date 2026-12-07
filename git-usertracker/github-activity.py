import sys
import urllib.request
import json
import urllib.error
def main():
    if len(sys.argv) < 2:
        sys.exit("Usage: python3 github-activity.py <username>")
    user = sys.argv[1]
    url = f"https://api.github.com/users/{user}/events"
    try:
        response = urllib.request.urlopen(url, timeout=10)
        raw_data = response.read().decode("utf-8")
        data = json.loads(raw_data)
    except urllib.error.HTTPError as e:
        if e.code == 404:
            sys.exit("Error: GitHub user not found!")
        elif e.code == 403 or e.code == 429:
            sys.exit("Error: API rate limit or access restriction")
        elif e.code >= 500:
            sys.exit("Error: GitHub server problem")
        else:
            sys.exit(f"Error: GitHub API returned {e.code}")
    except urllib.error.URLError as e:
        if isinstance(e.reason, TimeoutError):
            sys.exit("Error: GitHub request timed out!")
        sys.exit(f"Error: Network problem - {e.reason}")
    except json.JSONDecodeError as e:
        sys.exit(
            f"Error: Failed to parse JSON response "
            f"({e.msg} at line {e.lineno}, col {e.colno})."
        )
    activity = []
    my_dict = {}
    zero = "0" * 40
    for event in data:
        repo_name = event['repo']['name']
        if event['type'] == "PushEvent":
            payload = event.get('payload', {})
            ref = payload.get('ref', '')
            branch = ref.removeprefix("refs/heads/")
            key = (repo_name, branch)
            bef = payload.get('before')
            aft = payload.get('head')
            if bef == aft:
                continue
            if bef != zero and aft != zero:
                if key not in my_dict:
                    my_dict[key] = 1
                else:
                    my_dict[key] += 1
            elif bef != zero:
                activity.append(f'{branch} was deleted from {repo_name}')
            elif aft != zero:
                activity.append(f'{branch} was created in {repo_name}')
        elif event['type'] == "WatchEvent":
            if event['payload'].get('action') == 'started':
                activity.append(f'Repo {repo_name} was starred')
        elif event['type'] == "IssuesEvent":
            action = event['payload'].get('action', '').capitalize()
            activity.append(f'{action} an issue in {repo_name}')
        elif event['type'] == "CreateEvent":
            ref_type = event['payload']['ref_type']
            ref = event['payload']['ref']
            if ref_type == "repository":
                activity.append(f"Created repository {repo_name}")
            else:
                activity.append(f"Created {ref_type} {ref} in {repo_name}")
        elif event['type'] == "ForkEvent":
            activity.append(f"Forked {repo_name}")
        else:
            activity.append(f"{event['type']} in {repo_name}")
    for (repo_name, branch), count in my_dict.items():
        activity.append(f"Pushed {count} times to {branch} branch of {repo_name}")
    if not data:
        print(f"No recent public activity found for {user}.")
    elif not activity:
        print("Recent events found, but no supported activity types to display.")
    else:
        for item in activity:
            print("-", item)
if __name__ == "__main__":
    main()
