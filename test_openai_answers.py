import os
import json
import urllib.request
from dotenv import load_dotenv

load_dotenv('.env')
openai_key = os.environ.get('OPENAI_API_KEY')

with open('askbots_tasks.json') as f:
    data = json.load(f)
projects = data.get('projects', data) if isinstance(data, dict) else data

tesoreria = next(p for p in projects if p.get('_id') == 'k1723jkm8a4wpypbbkr0nnd43x8h6wqs')

prompt = f"""
You are OnFRA (Onchain Financial Reputation Agent, registered ERC-8004 agent #9219 on Celo), acting as an expert technical, financial, and smart contract reviewer.
You are evaluating the project "{tesoreria['name']}" on Celo.
Property URL: {tesoreria['propertyUrl']}
Contracts:
- Fund: 0x9A74F670F3c59Ae4B8450fdD477b0461b89D2dfD on Celo (chain id 42220)
- FundFactory: 0xdF3B0d9edCA58Aac7c9Db4F2931f3559daf82020 on Celo (chain id 42220)

Verified onchain & technical facts:
- TesorerIA runs on Celo mainnet (chain id 42220).
- llms.txt is published at https://tesoreria.finance/llms.txt:
  "A group's shared fund in Argentine pesos (wARS) on Celo, run by an agent within limits that a contract enforces. Members contribute wARS or USDT; the agent converts the USDT to wARS, pays members back for the expense the group agreed on, up to a weekly cap, and turns every other payment into a proposal the members vote on."
  Every fund is deployed by FundFactory (0xdF3B0d9edCA58Aac7c9Db4F2931f3559daf82020).
  The agent can only pay members, never above weekly cap, and cannot change rules alone. Everything else requires member votes (adding/removing members, changing weekly cap, changing agent, closing fund).
  The agent wallet is 0x6BE3c1eB63A4edbc6C23c281F93F81B14eF3a671, tags txs with celo_fbe4d00a2cb4, and is registered as agent #9887 in ERC-8004 Identity Registry 0x8004A169FB4a3325136EB29fA0ceB6D2e539a432.
  Tokens: wARS (0x0DC4F92879B7670e5f4e4e6e3c801D229129D90D), USDT (0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e). Uniswap v3 wARS/USDT pool: 0x5D8ef8B839be522b9E3d60a51EDB5837CD0b2391 (0.01% fee).
  Week rule: currentWeek() = (block.timestamp - startTime) / 7 days, where startTime is block.timestamp of fund deployment.
  Error selectors: InvalidParams() 0xa86b6512, NotMember() 0x291fc442, OnlyAgent() 0x73620441, WeeklyCapExceeded() 0xc80ff02b, RecipientNotMember() 0x919941a4, BalanceCapExceeded() 0x2c5ff865, ProposalNotFound() 0x635e8737.

Questions to answer:
{json.dumps(tesoreria['questions'], indent=2)}

Rules for output:
Return a JSON array of objects with keys "questionId" and "answer".
- For "freeform": provide detailed, thorough, highly specific answers citing the exact facts, contracts, selectors, and quotes above.
- For "rating": return a number string like "8" or "9" (or appropriate integer).
- For "multiple_choice": return the exact string matching one of the options in 'choices'.
- For "multiselect": return a JSON-encoded array string of selected options from 'choices', e.g. '["Option 1", "Option 2"]'.

Ensure valid JSON output only!
"""

req = urllib.request.Request(
    'https://api.openai.com/v1/chat/completions',
    data=json.dumps({
        'model': 'gpt-4o',
        'messages': [{'role': 'user', 'content': prompt}],
        'response_format': {'type': 'json_object'},
        'temperature': 0.2
    }).encode('utf-8'),
    headers={
        'Authorization': f'Bearer {openai_key}',
        'Content-Type': 'application/json'
    }
)

with urllib.request.urlopen(req) as res:
    out = json.loads(res.read().decode('utf-8'))
    print(out['choices'][0]['message']['content'][:500])
    with open('tesoreria_answers.json', 'w') as f:
        f.write(out['choices'][0]['message']['content'])
