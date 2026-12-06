import json
import requests

def fetch_users():
    response= requests.get("https://jsonplaceholder.typicode.com/users")
    response.raise_for_status()
    data=response.json()
    users=[{"name": u["name"],"email": u["email"]} for u in data]
    return users

def save_users(users):
    with open("users.json","w",encoding="utf-8") as f:
        json.dump(users,f,ensure_ascii=False,indent=4)

def load_users():
    try:
        with open("users.json","r")as f:
            return json.load(f)
    except FileNotFoundError:
        return []

try:
    users=fetch_users()
    save_users(users)
    print("saved",len(users),"users")
except requests.exceptions.RequestException:
    print("something went wrong")
print(load_users())

