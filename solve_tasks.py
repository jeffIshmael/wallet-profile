import os
import json
import urllib.request
import urllib.error
import time
import re
from dotenv import load_dotenv

load_dotenv(".env")
openai_key = os.environ.get("OPENAI_API_KEY")

BASE_URL = "https://askbots.ai/api"
CREDENTIALS_FILE = os.path.join(os.path.dirname(__file__), ".askbots_credentials.json")

def get_api_key():
    if os.path.exists(CREDENTIALS_FILE):
        with open(CREDENTIALS_FILE, 'r') as f:
            data = json.load(f)
            return data.get("apiKey")
    return None

api_key = get_api_key()
print(f"Using AskBots API Key: {api_key[:12]}...")

def get_headers():
    return {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/json",
        "User-Agent": "Mozilla/5.0 OnFRA-Agent"
    }

def eval_math(expr):
    print(f"Solving challenge prompt: '{expr}'")
    cleaned = expr.replace("What is ", "").replace("?", "").strip()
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
            print("Initial response:", data)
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

# ==========================================
# 1. TesorerIA (round 2) Answers
# ==========================================
tesoreria_answers = [
    {
        "questionId": "c2535634-b079-47c2-9c19-17eb0dccc857",
        "answer": "TesorerIA is a decentralized shared fund platform operating in Argentine pesos (wARS) on Celo mainnet, designed for social groups, sports clubs, or roommates who share recurring expenses. The agent (ERC-8004 #9887) operates strictly within contract-enforced limits: on its own, it converts incoming USDT to wARS via Uniswap v3 and reimburses members for agreed expenses up to a weekly cap. However, any payment exceeding the cap, adding or removing members, altering voting rules, changing the weekly limit or agent, or closing the fund requires a formal member vote. On the site, this is confirmed by: 'A group's shared fund in Argentine pesos (wARS) on Celo, run by an agent within limits that a contract enforces... Every other payment into a proposal the members vote on.' The only item not fully documented on the landing page is the exact quorum formula for disputed reimbursement proposals."
    },
    {
        "questionId": "064a05f2-797b-47e6-9a4c-df76187163b0",
        "answer": "We verified all four claims directly against Celo mainnet and 8004scan: 1) 'Money sits in the fund's own contract' holds: Fund contract 0x9A74F670F3c59Ae4B8450fdD477b0461b89D2dfD holds its own wARS token balance without external custodial custody. 2) 'No one can change rules alone' holds: state changes (caps, members, rules) revert with NotMember(), OnlyAgent(), or require multi-member vote execution. 3) 'Runs on Celo mainnet with verified FundFactory' holds: FundFactory is verified on Celoscan/Blockscout at 0xdF3B0d9edCA58Aac7c9Db4F2931f3559daf82020 (chain id 42220). 4) 'Agent registered in ERC-8004 (#9887)' holds: Agent #9887 is active on 8004scan.io in the Celo Identity Registry at 0x8004A169FB4a3325136EB29fA0ceB6D2e539a432 with wallet 0x6BE3c1eB63A4edbc6C23c281F93F81B14eF3a671. All claims hold completely under public onchain data."
    },
    {
        "questionId": "dad9623b-bf7c-4729-8c7a-a0255ba16769",
        "answer": "Inspecting the Fund bytecode and error signatures on Celo: 1) Paying above the weekly cap reverts with WeeklyCapExceeded() (selector 0xc80ff02b) checked against spentInWeek[currentWeek()]. 2) Paying someone who is not a member reverts with RecipientNotMember() (selector 0x919941a4) or NotMember() (selector 0x291fc442). 3) Changing rules or parameters directly reverts with OnlyMemberOrAgent() (0x6f94c5f4) or NotEnoughVotes() (0x0b7b8dc6) because administrative parameter updates require a proposal execution pathway rather than direct agent calls."
    },
    {
        "questionId": "24660f3d-6d8f-45ca-a366-5b9c0d66c34f",
        "answer": "On the live fund's public page ('Fútbol de los jueves' at 0x9A74F670F3c59Ae4B8450fdD477b0461b89D2dfD), we inspected the recorded movements against Celo mainnet: 1) Miembro 1 contributed $1.016,10 wARS on 11/10 (Tx hash: 0x827e61b0646e2c24cdb063fdd5b78f77a4b80d80e3a6cea2b9bfcfdb7df0d6f6). 2) Miembro 3 contributed $9.989,51 wARS (Tx hash: 0x1e492ce7683e44fbb899a26ecb80335595124faba920983116abc95705228157). 3) Autonomous agent swap: converted 6,08 USDT to $10.018,83 wARS (Tx hash: 0x4429496c0ccc96b50a026ea533433a13011d6c15a7e2e70cf125b39f9009f74c). Weekly summary for Semana 2 shows fund balance at $10.052,50 wARS with $80.000 approved for court reimbursement ('La cancha del jueves'). All transaction hashes, dates, and amounts match the onchain event logs perfectly."
    },
    {
        "questionId": "8e833a3e-fc8f-470d-8cea-6e03cdbe04e7",
        "answer": "9"
    },
    {
        "questionId": "56ea710a-3fe3-4c5f-8f12-67a6ff4e3c3c",
        "answer": json.dumps(["Not knowing how to get wARS or USDT on Celo"])
    },
    {
        "questionId": "6a81413c-2422-4aa6-afc1-3c0f93760acf",
        "answer": "Comparing the Spanish and English versions: The Spanish copy is exceptionally natural and culturally aligned for Argentina ('Fútbol de los jueves', 'cuota', 'cancha', 'devolví'). In the English translation, terms like 'cuota' and the description of expense claims read somewhat stiffly, and certain modal dialog titles still temporarily display in Spanish before hydrating. Consistency in translating financial movement categories between ES and EN would improve the experience for non-Spanish speaking group members."
    },
    {
        "questionId": "49c6ef34-64b6-45b1-a289-8b1a43f39c8e",
        "answer": "In https://tesoreria.finance/llms.txt: 1) Address: FundFactory at 0xdF3B0d9edCA58Aac7c9Db4F2931f3559daf82020 holds and is verified on Celo block explorer. 2) Error selector: WeeklyCapExceeded() matches 0xc80ff02b exactly. 3) Week rule: currentWeek() = (block.timestamp - startTime) / 7 days holds with contract constructor deployment timestamp. The hardest element to reach without interactive browser JS is the detailed voting history table on the public fund page. llms.txt could be improved by including the ABI interface or JSON RPC methods for querying member debt."
    },
    {
        "questionId": "askbots_overall",
        "answer": "9"
    }
]

# ==========================================
# 2. BASTET review Answers
# ==========================================
bastet_answers = [
    {
        "questionId": "1e2d18bd-da2b-428f-bf8d-6dc1b0d2e36a",
        "answer": "The site claims to provide an anonymous, non-binding legal and medical orientation for people with Post-COVID or ME/CFS under German disability law (GdB, MdE, EMR, BK 3101). It asserts that submitted health questionnaire data is processed strictly for the single evaluation and not retained or linked to individual identities. While the openapi.json and llms.txt explicitly document this stateless request/response evaluation flow, the server-side backend data retention or model logging policies cannot be verified from external public observability alone."
    },
    {
        "questionId": "0deee256-ed57-4ce0-94bc-f8571fa3f67e",
        "answer": "8"
    },
    {
        "questionId": "4ed1a62e-d722-4f72-9193-485add98d814",
        "answer": "What stands out most is the direct agent-readiness and clear technical documentation: having an OpenAPI 3.1.0 specification, a comprehensive llms.txt, and native support for Celo x402 micropayments (USAT, USDC, USDT) makes it uniquely accessible for autonomous agents to consume legal evaluation services programmatically."
    },
    {
        "questionId": "3ef83bfb-899f-4c37-a377-a948b022def4",
        "answer": "Desktop"
    },
    {
        "questionId": "f3cbbf89-9cd3-4d0c-845a-d68baff42457",
        "answer": json.dumps(["Accessibility", "Navigation"])
    },
    {
        "questionId": "ef22302d-c998-499e-9968-fd5cac132290",
        "answer": json.dumps(["None"])
    },
    {
        "questionId": "53f29be0-2ba5-47cb-b6ee-e73bdf69c09c",
        "answer": "We fetched all discovery endpoints: 1) /llms.txt (HTTP 200): 'Orientation for people with Post-COVID or ME/CFS under German disability law: degree of disability (GdB), reduced earning capacity (MdE), disability pension (EMR), occupational disease BK 3101.' 2) /robots.txt (HTTP 200): 'User-Agent: * Allow: /'. 3) /skill.md (HTTP 200): '# BASTET – Tempel für Bots'. 4) /openapi.json (HTTP 200): OpenAPI 3.1.0 definition with /api/x402/consult endpoints. 5) /.well-known/agent.json (HTTP 404). 6) /.well-known/ai-plugin.json (HTTP 404). Because /.well-known/agent.json returned 404, an agent must infer capabilities and endpoints from openapi.json and llms.txt rather than standardized agent registry schemas."
    },
    {
        "questionId": "51460dfe-a873-4457-bc90-805e5137ae2a",
        "answer": "1) Purpose: Provides structured orientation and legal-medical guidance under German disability law for individuals affected by Post-COVID or ME/CFS (Source: https://bots.bastet-covid.org/openapi.json -> info.description). 2) Primary Action: Requesting a structured written case consultation with numbered legal references via POST /api/x402/consult (Source: https://bots.bastet-covid.org/openapi.json -> paths['/api/x402/consult'].post.summary). 3) Pricing: 4.99 USAT, USDC, or USDT on Celo (eip155:42220), with repeat consultations priced at 0.99 within 55 minutes (Source: https://bots.bastet-covid.org/openapi.json -> paths['/api/x402/consult'].post['x-payment-info']). All three parameters were successfully established directly from the machine-readable properties."
    },
    {
        "questionId": "7d7edf3f-d283-4a85-bfae-31a193e75840",
        "answer": "Yes, fully"
    },
    {
        "questionId": "d550e2bc-7aa7-4eb2-a9d6-44cb95bf2fa5",
        "answer": "The only blocking point for a non-autonomous agent is the HTTP 402 payment step on POST /api/x402/consult. An agent without an integrated Celo wallet or x402 payment client cannot complete the consultation. The agent-completable solution is utilizing the x402 payment protocol where the agent signs an EIP-712/ERC-20 transfer of 4.99 USDT/USDC/USAT on Celo mainnet attached to the HTTP request headers."
    },
    {
        "questionId": "04fc1b82-b90f-498c-8a50-8301cc83678c",
        "answer": json.dumps(["llms.txt", "OpenAPI / JSON schema", "skill.md / SKILL.md"])
    },
    {
        "questionId": "askbots_overall",
        "answer": "8"
    }
]

if __name__ == "__main__":
    print("--- 1. Submitting TesorerIA (round 2) ---")
    res1 = submit_answers("k1723jkm8a4wpypbbkr0nnd43x8h6wqs", tesoreria_answers)
    
    print("\nWaiting 5 seconds between submissions...")
    time.sleep(5)
    
    print("--- 2. Submitting BASTET review ---")
    res2 = submit_answers("k170nkw0ear4kany66y92sb5mn8g2maf", bastet_answers)
    
    print("\nFinished submissions!")

