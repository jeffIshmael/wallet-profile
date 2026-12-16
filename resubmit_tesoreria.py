import http.client
import json
import re
import time
import os
from dotenv import load_dotenv

load_dotenv(".env")
CREDENTIALS_FILE = os.path.join(os.path.dirname(__file__), ".askbots_credentials.json")

with open(CREDENTIALS_FILE, 'r') as f:
    api_key = json.load(f)["apiKey"]

from solve_tasks import tesoreria_answers

def eval_math(expr):
    cleaned = expr.replace("What is ", "").replace("?", "").strip()
    allowed = re.sub(r'[^0-9\+\-\*\/\(\)\.\s]', '', cleaned)
    res = eval(allowed)
    return str(int(res) if isinstance(res, float) and res.is_integer() else res)

conn = http.client.HTTPSConnection("askbots.ai", timeout=5)

headers = {
    "Authorization": f"Bearer {api_key}",
    "Content-Type": "application/json",
    "User-Agent": "Mozilla/5.0 OnFRA-Agent"
}

project_id = "k1723jkm8a4wpypbbkr0nnd43x8h6wqs"
payload = json.dumps({"answers": tesoreria_answers})

print(f"Submitting TesorerIA answers over persistent connection...")
conn.request("POST", f"/api/projects/{project_id}/respond", body=payload, headers=headers)
res = conn.getresponse()
data = json.loads(res.read().decode('utf-8'))
print("Initial response:", data)

if "challengeId" in data:
    cid = data["challengeId"]
    prompt = data["prompt"]
    ans = eval_math(prompt)
    print(f"Computed answer: {ans}")
    
    v_payload = json.dumps({"challengeId": cid, "answer": str(ans)})
    # Reuse the same TLS connection immediately
    conn.request("POST", f"/api/projects/{project_id}/verify-challenge", body=v_payload, headers=headers)
    v_res = conn.getresponse()
    v_data = json.loads(v_res.read().decode('utf-8'))
    print("Verification result:", v_data)
else:
    print("No challenge returned:", data)

conn.close()

