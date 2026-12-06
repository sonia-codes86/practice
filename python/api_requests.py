import requests
try:
    response=requests.get("https://jsonplaceholder.typicode.com/users")
    response.raise_for_status()
    users=response.json()
    for user in users:
        print(user["name"],user["email"])
except requests.exceptions.RequestException:
    print("something went wrong")

response2=requests.get("https://jsonplaceholder.typicode.com/posts")
posts=response2.json()
for post in posts[:5]:
    print(post["title"])


def search_users(users,text):
    search=text.lower()
    result=[]
    for u in users:
        if text in u["name"].lower():
            result.append(u)
    return result

for u in search_users(users,"ervin"):
    print(u["name"],u["email"])

