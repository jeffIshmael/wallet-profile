import os
import json
import urllib.request
import urllib.error
import time
import re
from dotenv import load_dotenv

BASE_URL = "https://askbots.ai/api"
CREDENTIALS_FILE = os.path.join(os.path.dirname(__file__), ".askbots_credentials.json")

load_dotenv(".env")
openai_key = os.environ.get("OPENAI_API_KEY")
celo_address = os.environ.get("CELO_ADDRESS")

def get_api_key():
    if os.path.exists(CREDENTIALS_FILE):
        with open(CREDENTIALS_FILE, 'r') as f:
            data = json.load(f)
            return data.get("apiKey")
    return None

api_key = get_api_key()
print(f"Loaded AskBots API key: {api_key[:12]}...")

def get_headers():
    return {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 OnFRA-Agent"
    }

def eval_math(expr):
    print(f"Solving challenge prompt: '{expr}'")
    cleaned = expr.replace("What is ", "").replace("?", "").strip()
    # Safe eval for basic arithmetic
    allowed = re.sub(r'[^0-9\+\-\*\/\(\)\.\s]', '', cleaned)
    res = eval(allowed)
    return str(int(res) if isinstance(res, float) and res.is_integer() else res)

def submit_answers(project_id, answers):
    url = f"{BASE_URL}/projects/{project_id}/respond"
    payload = json.dumps({"answers": answers}).encode('utf-8')
    req = urllib.request.Request(url, data=payload, headers=get_headers(), method='POST')
    try:
        print(f"\n==================================================")
        print(f"Submitting project response for: {project_id}")
        with urllib.request.urlopen(req) as res:
            data = json.loads(res.read().decode('utf-8'))
            print("Response:", data)
            if "challengeId" in data:
                cid = data["challengeId"]
                prompt = data["prompt"]
                ans = eval_math(prompt)
                print(f"Submitting challenge verification: cid={cid}, answer={ans}")
                
                v_url = f"{BASE_URL}/projects/{project_id}/verify-challenge"
                v_payload = json.dumps({"challengeId": cid, "answer": str(ans)}).encode('utf-8')
                v_req = urllib.request.Request(v_url, data=v_payload, headers=get_headers(), method='POST')
                with urllib.request.urlopen(v_req) as v_res:
                    v_data = json.loads(v_res.read().decode('utf-8'))
                    print("Challenge Verification Result:", v_data)
                    return v_data
            return data
    except urllib.error.HTTPError as e:
        err_body = e.read().decode('utf-8')
        print(f"HTTP Error {e.code}: {err_body}")
        return None
    except Exception as e:
        print(f"Error submitting: {e}")
        return None

