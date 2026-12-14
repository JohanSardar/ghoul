// Every built-in model Rinkie's catalog listed on 2026-12-13, one per line:
// provider, model ID and name separated by tabs.
export const providers: Record<string, string> = {
  "amazon-bedrock": "Amazon Bedrock",
  "ant-ling": "Ant Ling",
  anthropic: "Anthropic",
  azure: "Azure",
  baseten: "Baseten",
  cerebras: "Cerebras",
  "cloudflare-ai-gateway": "Cloudflare AI Gateway",
  "cloudflare-workers-ai": "Cloudflare Workers AI",
  deepseek: "DeepSeek",
  fireworks: "Fireworks",
  "github-copilot": "GitHub Copilot",
  google: "Google",
  "google-vertex": "Google Vertex AI",
  groq: "Groq",
  huggingface: "Hugging Face",
  "kimi-coding": "Kimi For Coding",
  meta: "Meta",
  minimax: "MiniMax",
  "minimax-cn": "MiniMax CN",
  mistral: "Mistral",
  moonshotai: "Moonshot AI",
  "moonshotai-cn": "Moonshot AI CN",
  nvidia: "NVIDIA",
  openai: "OpenAI",
  "openai-codex": "OpenAI Codex",
  opencode: "OpenCode Zen",
  "opencode-go": "OpenCode Go",
  openrouter: "OpenRouter",
  "qwen-token-plan": "Qwen Token Plan Team",
  "qwen-token-plan-cn": "Qwen Token Plan Team CN",
  "qwen-token-plan-individual": "Qwen Token Plan Individual",
  "qwen-token-plan-individual-cn": "Qwen Token Plan Individual CN",
  radius: "Radius",
  together: "Together",
  "vercel-ai-gateway": "Vercel AI Gateway",
  xai: "xAI",
  xiaomi: "Xiaomi",
  "xiaomi-token-plan-ams": "Xiaomi Token Plan AMS",
  "xiaomi-token-plan-cn": "Xiaomi Token Plan CN",
  "xiaomi-token-plan-sgp": "Xiaomi Token Plan SGP",
  zai: "Z.AI",
  "zai-coding-cn": "Z.AI Coding CN",
};

export const models = `amazon-bedrock	amazon.nova-2-lite-v1:0	Nova 2 Lite
amazon-bedrock	amazon.nova-lite-v1:0	Nova Lite
amazon-bedrock	amazon.nova-micro-v1:0	Nova Micro
amazon-bedrock	amazon.nova-pro-v1:0	Nova Pro
amazon-bedrock	anthropic.claude-fable-5	Claude Fable 5
amazon-bedrock	anthropic.claude-fable-5-1	Claude Fable 5.1
amazon-bedrock	anthropic.claude-fable-5-2	Claude Fable 5.2
amazon-bedrock	anthropic.claude-haiku-4-5-20251001-v1:0	Claude Haiku 4.5
amazon-bedrock	anthropic.claude-haiku-5-5	Claude Haiku 5.5
amazon-bedrock	anthropic.claude-opus-4-1-20250805-v1:0	Claude Opus 4.1
amazon-bedrock	anthropic.claude-opus-4-5-20251101-v1:0	Claude Opus 4.5
amazon-bedrock	anthropic.claude-opus-4-6-v1	Claude Opus 4.6
amazon-bedrock	anthropic.claude-opus-4-7	Claude Opus 4.7
amazon-bedrock	anthropic.claude-opus-4-8	Claude Opus 4.8
amazon-bedrock	anthropic.claude-opus-5-5	Claude Opus 5.5
amazon-bedrock	anthropic.claude-sonnet-4-5-20250929-v1:0	Claude Sonnet 4.5
amazon-bedrock	anthropic.claude-sonnet-4-6	Claude Sonnet 4.6
amazon-bedrock	anthropic.claude-sonnet-5	Claude Sonnet 5
amazon-bedrock	anthropic.claude-sonnet-5-5	Claude Sonnet 5.5
amazon-bedrock	apac.amazon.nova-lite-v1:0	Nova Lite (APAC)
amazon-bedrock	apac.amazon.nova-micro-v1:0	Nova Micro (APAC)
amazon-bedrock	apac.amazon.nova-pro-v1:0	Nova Pro (APAC)
amazon-bedrock	au.anthropic.claude-haiku-4-5-20251001-v1:0	Claude Haiku 4.5 (AU)
amazon-bedrock	au.anthropic.claude-haiku-5-5	Claude Haiku 5.5 (AU)
amazon-bedrock	au.anthropic.claude-opus-4-6-v1	AU Anthropic Claude Opus 4.6
amazon-bedrock	au.anthropic.claude-opus-4-7	Claude Opus 4.7 (AU)
amazon-bedrock	au.anthropic.claude-opus-4-8	Claude Opus 4.8 (AU)
amazon-bedrock	au.anthropic.claude-opus-5	Claude Opus 5 (AU)
amazon-bedrock	au.anthropic.claude-opus-5-5	Claude Opus 5.5 (AU)
amazon-bedrock	au.anthropic.claude-sonnet-4-5-20250929-v1:0	Claude Sonnet 4.5 (AU)
amazon-bedrock	au.anthropic.claude-sonnet-4-6	AU Anthropic Claude Sonnet 4.6
amazon-bedrock	au.anthropic.claude-sonnet-5	Claude Sonnet 5 (AU)
amazon-bedrock	au.anthropic.claude-sonnet-5-5	Claude Sonnet 5.5 (AU)
amazon-bedrock	ca.amazon.nova-lite-v1:0	Nova Lite (CA)
amazon-bedrock	ca.anthropic.claude-haiku-5-5	Claude Haiku 5.5 (Canada)
amazon-bedrock	ca.anthropic.claude-sonnet-5-5	Claude Sonnet 5.5 (Canada)
amazon-bedrock	deepseek.v3-v1:0	DeepSeek-V3.1
amazon-bedrock	deepseek.v3.2	DeepSeek V3.2
amazon-bedrock	eu.amazon.nova-2-lite-v1:0	Nova 2 Lite (EU)
amazon-bedrock	eu.amazon.nova-lite-v1:0	Nova Lite (EU)
amazon-bedrock	eu.amazon.nova-micro-v1:0	Nova Micro (EU)
amazon-bedrock	eu.amazon.nova-pro-v1:0	Nova Pro (EU)
amazon-bedrock	eu.anthropic.claude-haiku-4-5-20251001-v1:0	Claude Haiku 4.5 (EU)
amazon-bedrock	eu.anthropic.claude-haiku-5-5	Claude Haiku 5.5 (EU)
amazon-bedrock	eu.anthropic.claude-opus-4-5-20251101-v1:0	Claude Opus 4.5 (EU)
amazon-bedrock	eu.anthropic.claude-opus-4-6-v1	Claude Opus 4.6 (EU)
amazon-bedrock	eu.anthropic.claude-opus-4-7	Claude Opus 4.7 (EU)
amazon-bedrock	eu.anthropic.claude-opus-4-8	Claude Opus 4.8 (EU)
amazon-bedrock	eu.anthropic.claude-opus-5	Claude Opus 5 (EU)
amazon-bedrock	eu.anthropic.claude-opus-5-5	Claude Opus 5.5 (EU)
amazon-bedrock	eu.anthropic.claude-sonnet-4-5-20250929-v1:0	Claude Sonnet 4.5 (EU)
amazon-bedrock	eu.anthropic.claude-sonnet-4-6	Claude Sonnet 4.6 (EU)
amazon-bedrock	eu.anthropic.claude-sonnet-5	Claude Sonnet 5 (EU)
amazon-bedrock	eu.anthropic.claude-sonnet-5-5	Claude Sonnet 5.5 (EU)
amazon-bedrock	eu.mistral.pixtral-large-2502-v1:0	Pixtral Large (25.02) (EU)
amazon-bedrock	global.amazon.ergo-1.0	Ergo 1.0 (Global)
amazon-bedrock	global.amazon.nova-2-lite-v1:0	Nova 2 Lite (Global)
amazon-bedrock	global.anthropic.claude-fable-5	Claude Fable 5 (Global)
amazon-bedrock	global.anthropic.claude-fable-5-1	Claude Fable 5.1 (Global)
amazon-bedrock	global.anthropic.claude-fable-5-2	Claude Fable 5.2 (Global)
amazon-bedrock	global.anthropic.claude-haiku-4-5-20251001-v1:0	Claude Haiku 4.5 (Global)
amazon-bedrock	global.anthropic.claude-haiku-5-5	Claude Haiku 5.5 (Global)
amazon-bedrock	global.anthropic.claude-opus-4-5-20251101-v1:0	Claude Opus 4.5 (Global)
amazon-bedrock	global.anthropic.claude-opus-4-6-v1	Claude Opus 4.6 (Global)
amazon-bedrock	global.anthropic.claude-opus-4-7	Claude Opus 4.7 (Global)
amazon-bedrock	global.anthropic.claude-opus-4-8	Claude Opus 4.8 (Global)
amazon-bedrock	global.anthropic.claude-opus-5	Claude Opus 5 (Global)
amazon-bedrock	global.anthropic.claude-opus-5-5	Claude Opus 5.5 (Global)
amazon-bedrock	global.anthropic.claude-sonnet-4-5-20250929-v1:0	Claude Sonnet 4.5 (Global)
amazon-bedrock	global.anthropic.claude-sonnet-4-6	Claude Sonnet 4.6 (Global)
amazon-bedrock	global.anthropic.claude-sonnet-5	Claude Sonnet 5 (Global)
amazon-bedrock	global.anthropic.claude-sonnet-5-5	Claude Sonnet 5.5 (Global)
amazon-bedrock	global.moonshotai.kimi-k3	Kimi K3 (Global)
amazon-bedrock	global.moonshotai.kimi-k3.1	Kimi K3.1 Pro Highspeed (Global)
amazon-bedrock	global.openai.gpt-5.6-luna	GPT-5.6 Luna (Global)
amazon-bedrock	global.openai.gpt-5.6-sol	GPT-5.6 Sol (Global)
amazon-bedrock	global.openai.gpt-5.6-terra	GPT-5.6 Terra (Global)
amazon-bedrock	global.openai.gpt-6-astra	GPT-6 Astra (Global)
amazon-bedrock	global.openai.gpt-6-luna	GPT-6 Luna (Global)
amazon-bedrock	global.openai.gpt-6-sol	GPT-6 Sol (Global)
amazon-bedrock	global.openai.gpt-6.1-sol	GPT-6.1 Sol (Global)
amazon-bedrock	global.openai.gpt-6.1-terra	GPT-6.1 Terra (Global)
amazon-bedrock	global.openai.gpt-6.2-astra	GPT-6.2 Astra (Global)
amazon-bedrock	global.openai.gpt-6.2-sol	GPT-6.2 Sol (Global)
amazon-bedrock	global.xai.grok-4.6	Grok 4.6 (Global)
amazon-bedrock	global.xai.grok-4.7	Grok 4.7 (Global)
amazon-bedrock	global.zai.glm-5.3	GLM-5.3 (Global)
amazon-bedrock	global.zai.glm-5.4	GLM-5.4 (Global)
amazon-bedrock	google.gemma-4-26b-a4b	Gemma 4 26B A4B IT
amazon-bedrock	google.gemma-4-31b	Gemma 4 31B IT
amazon-bedrock	google.gemma-4-e2b	Gemma 4 E2B IT
amazon-bedrock	in.anthropic.claude-haiku-4-5-20251001-v1:0	Claude Haiku 4.5 (India)
amazon-bedrock	in.anthropic.claude-opus-5	Claude Opus 5 (India)
amazon-bedrock	in.anthropic.claude-sonnet-5	Claude Sonnet 5 (India)
amazon-bedrock	in.moonshotai.kimi-k3	Kimi K3 (India)
amazon-bedrock	in.moonshotai.kimi-k3.1	Kimi K3.1 Pro Highspeed (India)
amazon-bedrock	in.openai.gpt-5.6-luna	GPT-5.6 Luna (India)
amazon-bedrock	in.openai.gpt-5.6-terra	GPT-5.6 Terra (India)
amazon-bedrock	jp.amazon.nova-2-lite-v1:0	Nova 2 Lite (JP)
amazon-bedrock	jp.anthropic.claude-haiku-4-5-20251001-v1:0	Claude Haiku 4.5 (JP)
amazon-bedrock	jp.anthropic.claude-haiku-5-5	Claude Haiku 5.5 (JP)
amazon-bedrock	jp.anthropic.claude-opus-4-7	Claude Opus 4.7 (JP)
amazon-bedrock	jp.anthropic.claude-opus-4-8	Claude Opus 4.8 (JP)
amazon-bedrock	jp.anthropic.claude-opus-5-5	Claude Opus 5.5 (JP)
amazon-bedrock	jp.anthropic.claude-sonnet-4-5-20250929-v1:0	Claude Sonnet 4.5 (JP)
amazon-bedrock	jp.anthropic.claude-sonnet-4-6	Claude Sonnet 4.6 (JP)
amazon-bedrock	jp.anthropic.claude-sonnet-5-5	Claude Sonnet 5.5 (JP)
amazon-bedrock	meta.llama3-1-70b-instruct-v1:0	Llama 3.1 70B Instruct
amazon-bedrock	meta.llama3-1-8b-instruct-v1:0	Llama 3.1 8B Instruct
amazon-bedrock	meta.llama3-3-70b-instruct-v1:0	Llama 3.3 70B Instruct
amazon-bedrock	meta.llama4-maverick-17b-instruct-v1:0	Llama 4 Maverick 17B Instruct
amazon-bedrock	meta.llama4-scout-17b-instruct-v1:0	Llama 4 Scout 17B Instruct
amazon-bedrock	minimax.minimax-m2	MiniMax-M2
amazon-bedrock	minimax.minimax-m2.1	MiniMax-M2.1
amazon-bedrock	minimax.minimax-m2.5	MiniMax-M2.5
amazon-bedrock	mistral.devstral-2-123b	Devstral 2 123B
amazon-bedrock	mistral.magistral-small-2509	Magistral Small 1.2
amazon-bedrock	mistral.ministral-3-14b-instruct	Ministral 14B 3.0
amazon-bedrock	mistral.ministral-3-3b-instruct	Ministral 3 3B
amazon-bedrock	mistral.ministral-3-8b-instruct	Ministral 3 8B
amazon-bedrock	mistral.mistral-large-3-675b-instruct	Mistral Large 3
amazon-bedrock	mistral.pixtral-large-2502-v1:0	Pixtral Large (25.02)
amazon-bedrock	mistral.voxtral-mini-3b-2507	Voxtral Mini 3B 2507
amazon-bedrock	mistral.voxtral-small-24b-2507	Voxtral Small 24B 2507
amazon-bedrock	moonshot.kimi-k2-thinking	Kimi K2 Thinking
amazon-bedrock	moonshotai.kimi-k2.5	Kimi K2.5
amazon-bedrock	nvidia.nemotron-nano-12b-v2	NVIDIA Nemotron Nano 12B v2 VL BF16
amazon-bedrock	nvidia.nemotron-nano-3-30b	NVIDIA Nemotron Nano 3 30B
amazon-bedrock	nvidia.nemotron-nano-9b-v2	NVIDIA Nemotron Nano 9B v2
amazon-bedrock	nvidia.nemotron-super-3-120b	NVIDIA Nemotron 3 Super 120B A12B
amazon-bedrock	openai.gpt-5.4	GPT-5.4
amazon-bedrock	openai.gpt-5.5	GPT-5.5
amazon-bedrock	openai.gpt-5.6-luna	GPT-5.6 Luna
amazon-bedrock	openai.gpt-5.6-sol	GPT-5.6 Sol
amazon-bedrock	openai.gpt-5.6-terra	GPT-5.6 Terra
amazon-bedrock	openai.gpt-6-astra	GPT-6 Astra
amazon-bedrock	openai.gpt-6-luna	GPT-6 Luna
amazon-bedrock	openai.gpt-6-sol	GPT-6 Sol
amazon-bedrock	openai.gpt-6.1-sol	GPT-6.1 Sol
amazon-bedrock	openai.gpt-6.1-terra	GPT-6.1 Terra
amazon-bedrock	openai.gpt-6.2-astra	GPT-6.2 Astra
amazon-bedrock	openai.gpt-6.2-sol	GPT-6.2 Sol
amazon-bedrock	openai.gpt-oss-120b	gpt-oss-120b
amazon-bedrock	openai.gpt-oss-120b-1:0	gpt-oss-120b
amazon-bedrock	openai.gpt-oss-20b	gpt-oss-20b
amazon-bedrock	openai.gpt-oss-20b-1:0	gpt-oss-20b
amazon-bedrock	openai.gpt-oss-safeguard-120b	GPT OSS Safeguard 120B
amazon-bedrock	openai.gpt-oss-safeguard-20b	GPT OSS Safeguard 20B
amazon-bedrock	qwen.qwen3-235b-a22b-2507-v1:0	Qwen3 235B-A22B Instruct 2507
amazon-bedrock	qwen.qwen3-32b-v1:0	Qwen3 32B
amazon-bedrock	qwen.qwen3-coder-30b-a3b-v1:0	Qwen3-Coder 30B-A3B Instruct
amazon-bedrock	qwen.qwen3-coder-480b-a35b-v1:0	Qwen3-Coder 480B-A35B Instruct
amazon-bedrock	qwen.qwen3-coder-next	Qwen3 Coder Next
amazon-bedrock	qwen.qwen3-next-80b-a3b	Qwen3-Next 80B-A3B Instruct
amazon-bedrock	qwen.qwen3-vl-235b-a22b	Qwen3 VL 235B A22B Instruct
amazon-bedrock	us-gov.openai.gpt-oss-120b-1:0	gpt-oss-120b (GovCloud)
amazon-bedrock	us-gov.openai.gpt-oss-20b-1:0	gpt-oss-20b (GovCloud)
amazon-bedrock	us.amazon.ergo-1.0	Ergo 1.0 (US)
amazon-bedrock	us.amazon.nova-2-lite-v1:0	Nova 2 Lite (US)
amazon-bedrock	us.amazon.nova-lite-v1:0	Nova Lite (US)
amazon-bedrock	us.amazon.nova-micro-v1:0	Nova Micro (US)
amazon-bedrock	us.amazon.nova-pro-v1:0	Nova Pro (US)
amazon-bedrock	us.anthropic.claude-fable-5	Claude Fable 5 (US)
amazon-bedrock	us.anthropic.claude-fable-5-1	Claude Fable 5.1 (US)
amazon-bedrock	us.anthropic.claude-fable-5-2	Claude Fable 5.2 (US)
amazon-bedrock	us.anthropic.claude-haiku-4-5-20251001-v1:0	Claude Haiku 4.5 (US)
amazon-bedrock	us.anthropic.claude-haiku-5-5	Claude Haiku 5.5 (US)
amazon-bedrock	us.anthropic.claude-opus-4-1-20250805-v1:0	Claude Opus 4.1 (US)
amazon-bedrock	us.anthropic.claude-opus-4-5-20251101-v1:0	Claude Opus 4.5 (US)
amazon-bedrock	us.anthropic.claude-opus-4-6-v1	Claude Opus 4.6 (US)
amazon-bedrock	us.anthropic.claude-opus-4-7	Claude Opus 4.7 (US)
amazon-bedrock	us.anthropic.claude-opus-4-8	Claude Opus 4.8 (US)
amazon-bedrock	us.anthropic.claude-opus-5	Claude Opus 5 (US)
amazon-bedrock	us.anthropic.claude-opus-5-5	Claude Opus 5.5 (US)
amazon-bedrock	us.anthropic.claude-sonnet-4-5-20250929-v1:0	Claude Sonnet 4.5 (US)
amazon-bedrock	us.anthropic.claude-sonnet-4-6	Claude Sonnet 4.6 (US)
amazon-bedrock	us.anthropic.claude-sonnet-5	Claude Sonnet 5 (US)
amazon-bedrock	us.anthropic.claude-sonnet-5-5	Claude Sonnet 5.5 (US)
amazon-bedrock	us.meta.llama3-1-70b-instruct-v1:0	Llama 3.1 70B Instruct (US)
amazon-bedrock	us.meta.llama3-1-8b-instruct-v1:0	Llama 3.1 8B Instruct (US)
amazon-bedrock	us.meta.llama3-3-70b-instruct-v1:0	Llama 3.3 70B Instruct (US)
amazon-bedrock	us.meta.llama4-maverick-17b-instruct-v1:0	Llama 4 Maverick 17B Instruct (US)
amazon-bedrock	us.meta.llama4-scout-17b-instruct-v1:0	Llama 4 Scout 17B Instruct (US)
amazon-bedrock	us.mistral.pixtral-large-2502-v1:0	Pixtral Large (25.02) (US)
amazon-bedrock	us.moonshotai.kimi-k3	Kimi K3 (US)
amazon-bedrock	us.moonshotai.kimi-k3.1	Kimi K3.1 Pro Highspeed (US)
amazon-bedrock	us.openai.gpt-5.4	GPT-5.4 (US)
amazon-bedrock	us.openai.gpt-5.5	GPT-5.5 (US)
amazon-bedrock	us.openai.gpt-5.6-luna	GPT-5.6 Luna (US)
amazon-bedrock	us.openai.gpt-5.6-sol	GPT-5.6 Sol (US)
amazon-bedrock	us.openai.gpt-5.6-terra	GPT-5.6 Terra (US)
amazon-bedrock	us.openai.gpt-6-astra	GPT-6 Astra (US)
amazon-bedrock	us.openai.gpt-6-luna	GPT-6 Luna (US)
amazon-bedrock	us.openai.gpt-6-sol	GPT-6 Sol (US)
amazon-bedrock	us.openai.gpt-6.1-sol	GPT-6.1 Sol (US)
amazon-bedrock	us.openai.gpt-6.1-terra	GPT-6.1 Terra (US)
amazon-bedrock	us.openai.gpt-6.2-astra	GPT-6.2 Astra (US)
amazon-bedrock	us.openai.gpt-6.2-sol	GPT-6.2 Sol (US)
amazon-bedrock	us.writer.palmyra-x4-v1:0	Palmyra X4 (US)
amazon-bedrock	us.writer.palmyra-x5-v1:0	Palmyra X5 (US)
amazon-bedrock	us.xai.grok-4.6	Grok 4.6 (US)
amazon-bedrock	us.xai.grok-4.7	Grok 4.7 (US)
amazon-bedrock	us.zai.glm-5.3	GLM-5.3 (US)
amazon-bedrock	us.zai.glm-5.4	GLM-5.4 (US)
amazon-bedrock	writer.palmyra-x4-v1:0	Palmyra X4
amazon-bedrock	writer.palmyra-x5-v1:0	Palmyra X5
amazon-bedrock	xai.grok-4.3	Grok 4.3
amazon-bedrock	xai.grok-4.6	Grok 4.6
amazon-bedrock	zai.glm-4.7	GLM-4.7
amazon-bedrock	zai.glm-4.7-flash	GLM-4.7-Flash
amazon-bedrock	zai.glm-5	GLM-5
ant-ling	Ling-3.0-flash	Ling 3.0 Flash
ant-ling	Ling-3.0-flash-VL	Ling 3.0 Flash VL
ant-ling	Ling-3.0-tiny	Ling 3.0 Tiny
ant-ling	Ling-3.1-flash	Ling 3.1 Flash
ant-ling	Ling-3.2-flash	Ling 3.2 Flash
anthropic	claude-fable-5	Claude Fable 5
anthropic	claude-fable-5-1	Claude Fable 5.1
anthropic	claude-fable-5-2	Claude Fable 5.2
anthropic	claude-haiku-4-5	Claude Haiku 4.5 (latest)
anthropic	claude-haiku-4-5-20251001	Claude Haiku 4.5
anthropic	claude-haiku-5-5	Claude Haiku 5.5
anthropic	claude-opus-4-5	Claude Opus 4.5 (latest)
anthropic	claude-opus-4-5-20251101	Claude Opus 4.5
anthropic	claude-opus-4-6	Claude Opus 4.6
anthropic	claude-opus-4-7	Claude Opus 4.7
anthropic	claude-opus-4-8	Claude Opus 4.8
anthropic	claude-opus-5	Claude Opus 5
anthropic	claude-opus-5-5	Claude Opus 5.5
anthropic	claude-sonnet-4-6	Claude Sonnet 4.6
anthropic	claude-sonnet-5	Claude Sonnet 5
anthropic	claude-sonnet-5-5	Claude Sonnet 5.5
azure	chat-latest	Chat Latest
azure	gpt-4.1	GPT-4.1
azure	gpt-4.1-mini	GPT-4.1 mini
azure	gpt-4o	GPT-4o
azure	gpt-4o-2024-08-06	GPT-4o (2024-08-06)
azure	gpt-4o-2024-11-20	GPT-4o (2024-11-20)
azure	gpt-4o-mini	GPT-4o mini
azure	gpt-5	GPT-5
azure	gpt-5-mini	GPT-5 Mini
azure	gpt-5-nano	GPT-5 Nano
azure	gpt-5-pro	GPT-5 Pro
azure	gpt-5.1	GPT-5.1
azure	gpt-5.2	GPT-5.2
azure	gpt-5.2-pro	GPT-5.2 Pro
azure	gpt-5.3-codex	GPT-5.3 Codex
azure	gpt-5.4	GPT-5.4
azure	gpt-5.4-mini	GPT-5.4 mini
azure	gpt-5.4-nano	GPT-5.4 nano
azure	gpt-5.4-pro	GPT-5.4 Pro
azure	gpt-5.5	GPT-5.5
azure	gpt-5.5-pro	GPT-5.5 Pro
azure	gpt-5.6-cyber	GPT-5.6 Cyber
azure	gpt-5.6-luna	GPT-5.6 Luna
azure	gpt-5.6-sol	GPT-5.6 Sol
azure	gpt-5.6-terra	GPT-5.6 Terra
azure	gpt-6-astra	GPT-6 Astra
azure	gpt-6-astra-healthcare	GPT-6 Astra Healthcare
azure	gpt-6-cyber	GPT-6 Cyber
azure	gpt-6-luna	GPT-6 Luna
azure	gpt-6-sol	GPT-6 Sol
azure	gpt-6.1-sol	GPT-6.1 Sol
azure	gpt-6.1-sol-healthcare	GPT-6.1 Sol Healthcare
azure	gpt-6.1-terra	GPT-6.1 Terra
azure	gpt-6.2-astra	GPT-6.2 Astra
azure	gpt-6.2-astra-healthcare	GPT-6.2 Astra Healthcare
azure	gpt-6.2-sol	GPT-6.2 Sol
azure	gpt-6.2-sol-healthcare	GPT-6.2 Sol Healthcare
azure	gpt-6.3-astra	GPT-6.3 Astra
azure	gpt-daybreak-blue-latest	Daybreak Blue
azure	gpt-daybreak-red-latest	Daybreak Red
azure	o3	o3
azure	o3-pro	o3-pro
azure	deepseek-v4-pro	DeepSeek V4 Pro
baseten	deepseek-ai/DeepSeek-V4-Pro-0813	DeepSeek V4 Pro 0813
baseten	deepseek-ai/DeepSeek-V4.1-Flash-1017	DeepSeek V4.1 Flash 1017
baseten	deepseek-ai/DeepSeek-V4.1-Flash-1017-Fast	DeepSeek V4.1 Flash 1017 Fast
baseten	meta-models/muse-spark-open	Muse Spark Open
baseten	moonshotai/Kimi-K3	Kimi K3
baseten	moonshotai/Kimi-K3.1-Pro	Kimi K3.1 Pro
baseten	nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B	Nemotron 3.5 Super VL
baseten	openai/gpt-oss-120b	OpenAI GPT 120B
baseten	reflection/Beam-1.0	Beam
baseten	zai-org/GLM-5.2	GLM 5.2
baseten	zai-org/GLM-5.3	GLM 5.3
baseten	zai-org/GLM-5.3-Fast	GLM 5.3 Fast
baseten	zai-org/GLM-5.3-Flash	GLM 5.3 Flash
baseten	zai-org/GLM-5.4	GLM 5.4
cerebras	gpt-oss-120b	GPT OSS 120B
cerebras	qwen-3.8-27b	Qwen3.8 27B
cloudflare-ai-gateway	claude-fable-5	Claude Fable 5
cloudflare-ai-gateway	claude-fable-5-1	Claude Fable 5.1
cloudflare-ai-gateway	claude-fable-5-2	Claude Fable 5.2
cloudflare-ai-gateway	claude-haiku-4-5	Claude Haiku 4.5 (latest)
cloudflare-ai-gateway	claude-haiku-5-5	Claude Haiku 5.5
cloudflare-ai-gateway	claude-opus-4-5	Claude Opus 4.5 (latest)
cloudflare-ai-gateway	claude-opus-4-6	Claude Opus 4.6
cloudflare-ai-gateway	claude-opus-4-7	Claude Opus 4.7
cloudflare-ai-gateway	claude-opus-4-8	Claude Opus 4.8
cloudflare-ai-gateway	claude-opus-5	Claude Opus 5
cloudflare-ai-gateway	claude-opus-5-5	Claude Opus 5.5
cloudflare-ai-gateway	claude-sonnet-4-5	Claude Sonnet 4.5 (latest)
cloudflare-ai-gateway	claude-sonnet-4-6	Claude Sonnet 4.6
cloudflare-ai-gateway	claude-sonnet-5	Claude Sonnet 5
cloudflare-ai-gateway	claude-sonnet-5-5	Claude Sonnet 5.5
cloudflare-ai-gateway	workers-ai/@cf/daily-co/phonellm-mini-alpha-2	PhoneLLM Mini Alpha 2
cloudflare-ai-gateway	workers-ai/@cf/deepseek-ai/deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017
cloudflare-ai-gateway	workers-ai/@cf/google/gemma-4-26b-a4b-it	Gemma 4 26B A4B IT
cloudflare-ai-gateway	workers-ai/@cf/ibm-granite/granite-4.0-h-micro	Granite 4.0 H Micro
cloudflare-ai-gateway	workers-ai/@cf/meta/llama-3.3-70b-instruct-fp8-fast	Llama 3.3 70B Instruct fp8 Fast
cloudflare-ai-gateway	workers-ai/@cf/meta/llama-4-scout-17b-16e-instruct	Llama 4 Scout 17B 16E Instruct
cloudflare-ai-gateway	workers-ai/@cf/mistralai/mistral-small-3.1-24b-instruct	Mistral Small 3.1 24B Instruct
cloudflare-ai-gateway	workers-ai/@cf/openai/gpt-oss-120b	GPT OSS 120B
cloudflare-ai-gateway	workers-ai/@cf/openai/gpt-oss-20b	GPT OSS 20B
cloudflare-ai-gateway	workers-ai/@cf/qwen/qwen3.8-27b	Qwen3.8 27B
cloudflare-ai-gateway	workers-ai/@cf/thinkingmachines/inkling-2-small	Inkling 2 Small
cloudflare-ai-gateway	workers-ai/@cf/zai-org/glm-4.7-flash	GLM-4.7-Flash
cloudflare-ai-gateway	workers-ai/@cf/zai-org/glm-5.3	Glm 5.3
cloudflare-ai-gateway	gpt-4.1	GPT-4.1
cloudflare-ai-gateway	gpt-4.1-mini	GPT-4.1 mini
cloudflare-ai-gateway	gpt-4.1-nano	GPT-4.1 nano
cloudflare-ai-gateway	gpt-4o	GPT-4o
cloudflare-ai-gateway	gpt-4o-mini	GPT-4o mini
cloudflare-ai-gateway	gpt-5	GPT-5
cloudflare-ai-gateway	gpt-5-mini	GPT-5 Mini
cloudflare-ai-gateway	gpt-5-nano	GPT-5 Nano
cloudflare-ai-gateway	gpt-5.1	GPT-5.1
cloudflare-ai-gateway	gpt-5.4	GPT-5.4
cloudflare-ai-gateway	gpt-5.4-mini	GPT-5.4 mini
cloudflare-ai-gateway	gpt-5.4-nano	GPT-5.4 nano
cloudflare-ai-gateway	gpt-5.4-pro	GPT-5.4 Pro
cloudflare-ai-gateway	gpt-5.5	GPT-5.5
cloudflare-ai-gateway	gpt-5.5-pro	GPT-5.5 Pro
cloudflare-ai-gateway	gpt-5.6-luna	GPT-5.6 Luna
cloudflare-ai-gateway	gpt-5.6-sol	GPT-5.6 Sol
cloudflare-ai-gateway	gpt-5.6-terra	GPT-5.6 Terra
cloudflare-ai-gateway	gpt-6-astra	GPT-6 Astra
cloudflare-ai-gateway	gpt-6-luna	GPT-6 Luna
cloudflare-ai-gateway	gpt-6-sol	GPT-6 Sol
cloudflare-ai-gateway	gpt-6.1-sol	GPT-6.1 Sol
cloudflare-ai-gateway	gpt-6.1-terra	GPT-6.1 Terra
cloudflare-ai-gateway	gpt-6.2-astra	GPT-6.2 Astra
cloudflare-ai-gateway	gpt-6.2-sol	GPT-6.2 Sol
cloudflare-ai-gateway	o3	o3
cloudflare-ai-gateway	o3-mini	o3-mini
cloudflare-ai-gateway	o4-mini	o4-mini
cloudflare-workers-ai	@cf/daily-co/phonellm-mini-alpha-2	PhoneLLM Mini Alpha 2
cloudflare-workers-ai	@cf/deepseek-ai/deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017
cloudflare-workers-ai	@cf/google/gemma-4-26b-a4b-it	Gemma 4 26B A4B IT
cloudflare-workers-ai	@cf/ibm-granite/granite-4.0-h-micro	Granite 4.0 H Micro
cloudflare-workers-ai	@cf/meta/llama-3.3-70b-instruct-fp8-fast	Llama 3.3 70B Instruct fp8 Fast
cloudflare-workers-ai	@cf/meta/llama-4-scout-17b-16e-instruct	Llama 4 Scout 17B 16E Instruct
cloudflare-workers-ai	@cf/mistralai/mistral-small-3.1-24b-instruct	Mistral Small 3.1 24B Instruct
cloudflare-workers-ai	@cf/openai/gpt-oss-120b	GPT OSS 120B
cloudflare-workers-ai	@cf/openai/gpt-oss-20b	GPT OSS 20B
cloudflare-workers-ai	@cf/qwen/qwen3.8-27b	Qwen3.8 27B
cloudflare-workers-ai	@cf/thinkingmachines/inkling-2-small	Inkling 2 Small
cloudflare-workers-ai	@cf/zai-org/glm-4.7-flash	GLM-4.7-Flash
cloudflare-workers-ai	@cf/zai-org/glm-5.3	Glm 5.3
deepseek	deepseek-flash	DeepSeek V4.1 Flash
deepseek	deepseek-v4-pro	DeepSeek V4 Pro
fireworks	accounts/fireworks/models/deepseek-v4p1-flash	DeepSeek V4.1 Flash
fireworks	accounts/fireworks/models/deepseek-v4p1-flash-1017	DeepSeek V4.1 Flash 1017
fireworks	accounts/fireworks/models/ember-1	Ember-1
fireworks	accounts/fireworks/models/hy4-flash	Hy4 flash
fireworks	accounts/fireworks/models/inkling-2-mini	Inkling 2 Mini
fireworks	accounts/fireworks/models/inkling-2-small	Inkling 2 Small
fireworks	accounts/fireworks/models/minimax-m3	MiniMax-M3
fireworks	accounts/fireworks/models/minimax-m3p1-flash	MiniMax-M3.1-Flash
fireworks	accounts/fireworks/models/muse-spark-open	Muse Spark Open
fireworks	accounts/fireworks/models/nemotron-3-ultra-nvfp4	Nemotron 3 Ultra 550B A55B
fireworks	accounts/fireworks/models/nemotron-lightning-3p5-30b-a3b	Nemotron 3.5 Lightning 30B A3B
fireworks	accounts/fireworks/models/qwen3p8-2p4t-a95b	Qwen3.8 2.4T A95B
fireworks	accounts/fireworks/models/qwen3p8-max	Qwen3.8 Max
fireworks	accounts/fireworks/models/qwen4-max	Qwen4 Max
fireworks	accounts/fireworks/models/ultramarine-1-flash-us	Ultramarine 1 Flash
fireworks	accounts/fireworks/routers/deepseek-flash-latest	DeepSeek Flash Latest
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-1017-flex	DeepSeek V4.1 Flash 1017 Flex
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-1017-flex-spot	DeepSeek V4.1 Flash 1017 Flex Spot
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-1017-spot	DeepSeek V4.1 Flash 1017 Spot
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-1017-ultrafast	DeepSeek V4.1 Flash 1017 Ultra-fast
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-1017-us	DeepSeek V4.1 Flash 1017 (US)
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-1017-us-spot	DeepSeek V4.1 Flash 1017 Spot (US)
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-spot	DeepSeek V4.1 Flash Spot
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-us	DeepSeek V4.1 Flash (US)
fireworks	accounts/fireworks/routers/deepseek-v4p1-flash-us-spot	DeepSeek V4.1 Flash Spot (US)
fireworks	accounts/fireworks/routers/ember-1-spot	Ember-1 Spot
fireworks	accounts/fireworks/routers/hy4-flash-spot	Hy4 flash Spot
fireworks	accounts/fireworks/routers/inkling-2-mini-spot	Inkling 2 Mini Spot
fireworks	accounts/fireworks/routers/kimi-fast-latest	Kimi Fast Latest
fireworks	accounts/fireworks/routers/kimi-latest	Kimi Latest (Kimi K3.1 Pro)
fireworks	accounts/fireworks/routers/minimax-latest	MiniMax Latest
fireworks	accounts/fireworks/routers/muse-spark-open-spot	Muse Spark Open Spot
fireworks	accounts/fireworks/routers/nemotron-3-ultra-nvfp4-spot	Nemotron 3 Ultra 550B A55B Spot
fireworks	accounts/fireworks/routers/nemotron-lightning-3p5-30b-a3b-spot	Nemotron 3.5 Lightning 30B A3B Spot
fireworks	accounts/fireworks/routers/qwen-max-latest	Qwen Max Latest (Qwen3.8 Max)
fireworks	accounts/fireworks/routers/qwen4-max-spot	Qwen4 Max Spot
fireworks	accounts/fireworks/models/glm-5p3	GLM 5.3
fireworks	accounts/fireworks/models/glm-5p3-flash	GLM 5.3 Flash
fireworks	accounts/fireworks/models/kimi-k3	Kimi K3
fireworks	accounts/fireworks/models/kimi-k3p1-pro	Kimi K3.1 Pro
fireworks	accounts/fireworks/routers/glm-5p3-fast	GLM 5.3 Fast
fireworks	accounts/fireworks/routers/glm-5p3-flash-flex	GLM 5.3 Flash Flex
fireworks	accounts/fireworks/routers/glm-5p3-flash-flex-spot	GLM 5.3 Flash Flex Spot
fireworks	accounts/fireworks/routers/glm-5p3-flash-spot	GLM 5.3 Flash Spot
fireworks	accounts/fireworks/routers/glm-5p3-flash-us	GLM 5.3 Flash (US)
fireworks	accounts/fireworks/routers/glm-5p3-flash-us-spot	GLM 5.3 Flash Spot (US)
fireworks	accounts/fireworks/routers/glm-5p3-flex	GLM 5.3 Flex
fireworks	accounts/fireworks/routers/glm-5p3-flex-spot	GLM 5.3 Flex Spot
fireworks	accounts/fireworks/routers/glm-5p3-spot	GLM 5.3 Spot
fireworks	accounts/fireworks/routers/glm-5p3-us	GLM 5.3 (US)
fireworks	accounts/fireworks/routers/glm-5p3-us-spot	GLM 5.3 Spot (US)
fireworks	accounts/fireworks/routers/glm-fast-latest	GLM 5.3 Fast (Latest)
fireworks	accounts/fireworks/routers/glm-flash-latest	GLM Flash Latest (GLM 5.3 Flash)
fireworks	accounts/fireworks/routers/glm-latest	GLM Latest
fireworks	accounts/fireworks/routers/kimi-k3-fast	Kimi K3 Fast
fireworks	accounts/fireworks/routers/kimi-k3-spot	Kimi K3 Spot
fireworks	accounts/fireworks/routers/kimi-k3-us	Kimi K3 (US)
fireworks	accounts/fireworks/routers/kimi-k3-us-spot	Kimi K3 Spot (US)
fireworks	accounts/fireworks/routers/kimi-k3p1-pro-spot	Kimi K3.1 Pro Spot
fireworks	accounts/fireworks/routers/kimi-k3p1-pro-ultrafast	Kimi K3.1 Pro Ultra-fast
fireworks	accounts/fireworks/routers/kimi-k3p1-pro-us	Kimi K3.1 Pro (US)
fireworks	accounts/fireworks/routers/kimi-k3p1-pro-us-spot	Kimi K3.1 Pro Spot (US)
github-copilot	claude-fable-5.1	Claude Fable 5.1
github-copilot	claude-fable-5.2	Claude Fable 5.2
github-copilot	claude-haiku-4.5	Claude Haiku 4.5 (latest)
github-copilot	claude-haiku-5.5	Claude Haiku 5.5
github-copilot	claude-opus-4.8	Claude Opus 4.8
github-copilot	claude-opus-5.5	Claude Opus 5.5
github-copilot	claude-sonnet-4.6	Claude Sonnet 4.6
github-copilot	claude-sonnet-5	Claude Sonnet 5
github-copilot	claude-sonnet-5.5	Claude Sonnet 5.5
github-copilot	gemini-4-carbon	Gemini 4 Carbon
github-copilot	gemini-4-hydrogen	Gemini 4 Hydrogen
github-copilot	gemini-4-neon	Gemini 4 Neon
github-copilot	gpt-5.3-codex	GPT-5.3 Codex
github-copilot	gpt-5.4-nano	GPT-5.4 nano
github-copilot	gpt-5.6-luna	GPT-5.6 Luna
github-copilot	gpt-5.6-sol	GPT-5.6 Sol
github-copilot	gpt-6-astra	GPT-6 Astra
github-copilot	gpt-6-luna	GPT-6 Luna
github-copilot	gpt-6-sol	GPT-6 Sol
github-copilot	gpt-6.1-sol	GPT-6.1 Sol
github-copilot	gpt-6.1-terra	GPT-6.1 Terra
github-copilot	gpt-6.2-astra	GPT-6.2 Astra
github-copilot	gpt-6.2-sol	GPT-6.2 Sol
github-copilot	grok-4.5	Grok 4.5
github-copilot	grok-4.7	Grok 4.7
github-copilot	mai-code-1.1-flash	MAI-Code-1.1-Flash
github-copilot	mai-code-2	MAI Code 2
github-copilot	mai-code-2-flash	MAI Code 2 Flash
google	deep-research-max-preview-04-2026	Deep Research Max Preview (Apr-21-2026)
google	deep-research-preview-04-2026	Deep Research Preview (Apr-21-2026)
google	gemini-2.5-flash	Gemini 2.5 Flash
google	gemini-2.5-flash-lite	Gemini 2.5 Flash-Lite
google	gemini-2.5-pro	Gemini 2.5 Pro
google	gemini-3-flash-preview	Gemini 3 Flash Preview
google	gemini-3.1-flash-lite	Gemini 3.1 Flash Lite
google	gemini-3.1-pro-preview	Gemini 3.1 Pro Preview
google	gemini-3.1-pro-preview-customtools	Gemini 3.1 Pro Preview Custom Tools
google	gemini-3.5-flash	Gemini 3.5 Flash
google	gemini-3.5-flash-lite	Gemini 3.5 Flash Lite
google	gemini-3.6-flash	Gemini 3.6 Flash
google	gemini-3.7-flash	Gemini 3.7 Flash
google	gemini-3.8-flash	Gemini 3.8 Flash
google	gemini-4-argon	Gemini 4 Argon
google	gemini-4-carbon	Gemini 4 Carbon
google	gemini-4-hydrogen	Gemini 4 Hydrogen
google	gemini-4-neon	Gemini 4 Neon
google	gemini-flash-latest	Gemini Flash Latest
google	gemini-flash-lite-latest	Gemini Flash-Lite Latest
google	gemini-pro-latest	Gemini Pro Latest
google	gemini-robotics-er-2-preview	Gemini Robotics-ER 2 Preview
google	gemma-4-26b-a4b-it	Gemma 4 26B A4B IT
google	gemma-4-31b-it	Gemma 4 31B IT
google-vertex	gemini-3-flash-preview	Gemini 3 Flash Preview
google-vertex	gemini-3.1-flash-lite	Gemini 3.1 Flash Lite
google-vertex	gemini-3.1-pro-preview	Gemini 3.1 Pro Preview
google-vertex	gemini-3.1-pro-preview-customtools	Gemini 3.1 Pro Preview Custom Tools
google-vertex	gemini-3.5-flash	Gemini 3.5 Flash
google-vertex	gemini-3.5-flash-lite	Gemini 3.5 Flash Lite
google-vertex	gemini-3.6-flash	Gemini 3.6 Flash
google-vertex	gemini-3.7-flash	Gemini 3.7 Flash
google-vertex	gemini-3.8-flash	Gemini 3.8 Flash
google-vertex	gemini-4-argon	Gemini 4 Argon
google-vertex	gemini-4-carbon	Gemini 4 Carbon
google-vertex	gemini-4-hydrogen	Gemini 4 Hydrogen
google-vertex	gemini-4-neon	Gemini 4 Neon
google-vertex	gemini-robotics-er-2-preview	Gemini Robotics-ER 2 Preview
groq	openai/gpt-oss-120b	GPT OSS 120B
groq	openai/gpt-oss-20b	GPT OSS 20B
groq	openai/gpt-oss-safeguard-20b	Safety GPT OSS 20B
groq	qwen/qwen3.8-27b	Qwen3.8 27B
huggingface	Amazon-FMR/Ergo	Ergo 1.0
huggingface	CohereLabs/command-a-plus-05-2026-bf16	Command A Plus
huggingface	deepseek-ai/DeepSeek-V3	DeepSeek-V3
huggingface	deepseek-ai/DeepSeek-V3.1	DeepSeek-V3.1
huggingface	deepseek-ai/DeepSeek-V3.2	DeepSeek-V3.2
huggingface	deepseek-ai/DeepSeek-V4-Flash	DeepSeek V4 Flash
huggingface	deepseek-ai/DeepSeek-V4-Flash-0731	DeepSeek V4 Flash 0731
huggingface	deepseek-ai/DeepSeek-V4-Flash-Vision-Exp	DeepSeek V4 Flash Vision Exp
huggingface	deepseek-ai/DeepSeek-V4-Pro	DeepSeek V4 Pro
huggingface	deepseek-ai/DeepSeek-V4-Pro-0813	DeepSeek V4 Pro 0813
huggingface	deepseek-ai/DeepSeek-V4.1-Flash	DeepSeek V4.1 Flash
huggingface	deepseek-ai/DeepSeek-V4.1-Flash-1017	DeepSeek V4.1 Flash 1017
huggingface	google/gemma-3-12b-it	Gemma 3 12B IT
huggingface	google/gemma-3-27b-it	Gemma 3 27B IT
huggingface	google/gemma-4-26B-A4B-it	Gemma 4 26B A4B IT
huggingface	google/gemma-4-31B-it	Gemma 4 31B IT
huggingface	ibm-granite/granite-4.2-8b	Granite 4.2 8B
huggingface	inclusionAI/Ling-3.0-flash	Ling 3.0 Flash
huggingface	inclusionAI/Ling-3.0-flash-VL	Ling 3.0 Flash VL
huggingface	inclusionAI/LingSante-3.1-air-VL	LingSante 3.1 Air VL
huggingface	LiquidAI/LFM2.5-24B-A2B	LFM2.5-24B-A2B
huggingface	LiquidAI/LFM3-1.7B	LFM3-1.7B
huggingface	meta-llama/Llama-3.1-70B-Instruct	Llama-3.1-70B-Instruct
huggingface	meta-llama/Llama-3.1-8B-Instruct	Llama-3.1-8B-Instruct
huggingface	meta-llama/Llama-3.3-70B-Instruct	Llama-3.3-70B-Instruct
huggingface	meta-llama/Llama-4-Maverick-17B-128E-Instruct	Llama 4 Maverick 17B Instruct
huggingface	meta-models/Muse-Glimmer-30B	Muse Glimmer 30B
huggingface	meta-models/Muse-Spark-Open-816B-A42B	Muse Spark Open
huggingface	MiniMaxAI/MiniMax-M2.5	MiniMax-M2.5
huggingface	MiniMaxAI/MiniMax-M2.7	MiniMax-M2.7
huggingface	MiniMaxAI/MiniMax-M3	MiniMax-M3
huggingface	MiniMaxAI/MiniMax-M3.1-Flash	MiniMax-M3.1-Flash
huggingface	mistralai/Mistral-Large-4-1T-A52B	Mistral Large 4
huggingface	moonshotai/Kimi-K2.5	Kimi-K2.5
huggingface	moonshotai/Kimi-K2.6	Kimi-K2.6
huggingface	moonshotai/Kimi-K2.7-Code	Kimi K2.7 Code
huggingface	moonshotai/Kimi-K3	Kimi K3
huggingface	moonshotai/Kimi-K3.1-Pro	Kimi K3.1 Pro
huggingface	nvidia/NVIDIA-Nemotron-3-Nano-30B-A3B-BF16	Nemotron 3 Nano 30B A3B
huggingface	nvidia/NVIDIA-Nemotron-3-Super-120B-A12B-FP8	Nemotron 3 Super 120B A12B
huggingface	nvidia/NVIDIA-Nemotron-3-Ultra-550B-A55B-BF16	Nemotron 3 Ultra 550B A55B
huggingface	nvidia/NVIDIA-Nemotron-3.5-Lightning-30B-A3B-BF16	Nemotron 3.5 Lightning 30B A3B
huggingface	nvidia/NVIDIA-Nemotron-3.5-Super-VL-120B-A12B-BF16	Nemotron 3.5 Super VL 120B A12B
huggingface	openai/gpt-oss-120b	GPT OSS 120B
huggingface	openai/gpt-oss-20b	GPT OSS 20B
huggingface	openai/gpt-oss-safeguard-20b	GPT OSS Safeguard 20B
huggingface	Qwen/Qwen2.5-72B-Instruct	Qwen2.5 72B Instruct
huggingface	Qwen/Qwen3-14B	Qwen3 14B
huggingface	Qwen/Qwen3-235B-A22B-Instruct-2507	Qwen3 235B-A22B Instruct 2507
huggingface	Qwen/Qwen3-30B-A3B	Qwen3 30B A3B
huggingface	Qwen/Qwen3-30B-A3B-Instruct-2507	Qwen3 30B-A3B Instruct 2507
huggingface	Qwen/Qwen3-32B	Qwen3 32B
huggingface	Qwen/Qwen3-Coder-30B-A3B-Instruct	Qwen3-Coder 30B-A3B Instruct
huggingface	Qwen/Qwen3-Coder-480B-A35B-Instruct	Qwen3-Coder 480B-A35B Instruct
huggingface	Qwen/Qwen3-Coder-Next	Qwen3-Coder-Next
huggingface	Qwen/Qwen3-Next-80B-A3B-Instruct	Qwen3-Next-80B-A3B-Instruct
huggingface	Qwen/Qwen3-VL-235B-A22B-Instruct	Qwen3 VL 235B A22B Instruct
huggingface	Qwen/Qwen3-VL-30B-A3B-Instruct	Qwen3 VL 30B A3B Instruct
huggingface	Qwen/Qwen3-VL-8B-Instruct	Qwen3 VL 8B Instruct
huggingface	Qwen/Qwen3.5-27B	Qwen3.5 27B
huggingface	Qwen/Qwen3.5-35B-A3B	Qwen3.5 35B-A3B
huggingface	Qwen/Qwen3.5-397B-A17B	Qwen3.5-397B-A17B
huggingface	Qwen/Qwen3.5-9B	Qwen3.5 9B
huggingface	Qwen/Qwen3.6-27B	Qwen3.6 27B
huggingface	Qwen/Qwen3.6-35B-A3B	Qwen3.6 35B-A3B
huggingface	Qwen/Qwen3.8-2.4T-A95B	Qwen3.8 2.4T A95B
huggingface	Qwen/Qwen3.8-27B	Qwen3.8 27B
huggingface	Qwen/Qwen3.8-Flash-Next	Qwen3.8 Flash Next
huggingface	Qwen/Qwen4-35B-A3B	Qwen4 35B-A3B
huggingface	RadixArk/DaisyRose-27B	DaisyRose-27B
huggingface	reflection/Beam-1.0-501B-A23B	Beam 1.0 501B A23B
huggingface	RekaAI/reka-edge-2603	Reka Edge
huggingface	tencent/Hy4	Hy4
huggingface	tencent/Hy4-flash	Hy4 flash
huggingface	thinkingmachines/Inkling	Inkling
huggingface	thinkingmachines/Inkling-2-Mini	Inkling 2 Mini
huggingface	thinkingmachines/Inkling-2-Small	Inkling 2 Small
huggingface	thinkingmachines/Inkling-Small	Inkling Small
huggingface	XiaomiMiMo/MiMo-V2.6-Flash-MOPD	MiMo-V2.6-Flash-MOPD
huggingface	XiaomiMiMo/MiMo-V2.6-Flash-RL	MiMo-V2.6-Flash
huggingface	XiaomiMiMo/MiMo-V2.6-Pro-RL	MiMo-V2.6-Pro
huggingface	zai-org/GLM-4.6	GLM-4.6
huggingface	zai-org/GLM-4.7	GLM-4.7
huggingface	zai-org/GLM-4.7-Flash	GLM-4.7-Flash
huggingface	zai-org/GLM-5	GLM-5
huggingface	zai-org/GLM-5.2	GLM-5.2
huggingface	zai-org/GLM-5.3	GLM-5.3
huggingface	zai-org/GLM-5.3-Flash	GLM-5.3-Flash
kimi-coding	k3	Kimi K3
kimi-coding	k3-256k	Kimi K3-256K
kimi-coding	k3.1-pro	Kimi K3.1 Pro
kimi-coding	k3.1-pro-highspeed	Kimi K3.1 Pro Highspeed
kimi-coding	kimi-for-coding	Kimi K2.8 Preview
kimi-coding	kimi-for-coding-highspeed	Kimi For Coding HighSpeed
meta	muse-ember-1.0	Muse Ember
meta	muse-ember-1.1	Muse Ember 1.1
meta	muse-spark-1.1	Muse Spark 1.1
meta	muse-spark-1.2	Muse Spark 1.2
meta	muse-spark-1.2-contributor	Muse Spark 1.2 Contributor
meta	muse-spark-1.3	Muse Spark 1.3
meta	muse-spark-1.3-contributor	Muse Spark 1.3 Contributor
meta	muse-wonder-1.0	Muse Wonder
minimax	MiniMax-M2.7	MiniMax-M2.7
minimax	MiniMax-M2.7-highspeed	MiniMax-M2.7-highspeed
minimax	MiniMax-M3	MiniMax-M3
minimax	MiniMax-M3.1-Flash	MiniMax-M3.1-Flash
minimax	MiniMax-M4	MiniMax-M4
minimax-cn	MiniMax-M2.7	MiniMax-M2.7
minimax-cn	MiniMax-M2.7-highspeed	MiniMax-M2.7-highspeed
minimax-cn	MiniMax-M3	MiniMax-M3
minimax-cn	MiniMax-M3.1-Flash	MiniMax-M3.1-Flash
minimax-cn	MiniMax-M4	MiniMax-M4
mistral	codestral-2508	Codestral 25.08
mistral	codestral-latest	Codestral (latest)
mistral	deepseek-v4-1-flash-1017	DeepSeek V4.1 Flash 1017
mistral	magistral-medium-latest	Magistral Medium (latest)
mistral	ministral-14b-2512	Ministral 3 14B
mistral	ministral-14b-latest	Ministral 3 14B (latest)
mistral	ministral-3b-2512	Ministral 3 3B
mistral	ministral-3b-latest	Ministral 3 3B (latest)
mistral	ministral-8b-2512	Ministral 3 8B
mistral	ministral-8b-latest	Ministral 3 8B (latest)
mistral	mistral-large-2512	Mistral Large 3
mistral	mistral-large-4	Mistral Large 4
mistral	mistral-large-latest	Mistral Large (latest)
mistral	mistral-medium-2604	Mistral Medium 3.5
mistral	mistral-medium-latest	Mistral Medium (latest)
mistral	mistral-small-2603	Mistral Small 4
mistral	mistral-small-latest	Mistral Small (latest)
mistral	voxtral-small-2507	Voxtral Small
mistral	voxtral-small-latest	Voxtral Small (latest)
mistral	zai-glm-5-3	GLM-5.3
mistral	zai-glm-5-3-flash	GLM-5.3-Flash
mistral	zai-glm-5-4	GLM-5.4
moonshotai	kimi-k2.6	Kimi K2.6
moonshotai	kimi-k2.7-code	Kimi K2.7 Code
moonshotai	kimi-k2.7-code-highspeed	Kimi K2.7 Code HighSpeed
moonshotai	kimi-k3	Kimi K3
moonshotai	kimi-k3.1-pro	Kimi K3.1 Pro
moonshotai	kimi-k3.1-pro-highspeed	Kimi K3.1 Pro Highspeed
moonshotai-cn	kimi-k2.6	Kimi K2.6
moonshotai-cn	kimi-k2.7-code	Kimi K2.7 Code
moonshotai-cn	kimi-k2.7-code-highspeed	Kimi K2.7 Code HighSpeed
moonshotai-cn	kimi-k3	Kimi K3
moonshotai-cn	kimi-k3.1-pro	Kimi K3.1 Pro
moonshotai-cn	kimi-k3.1-pro-highspeed	Kimi K3.1 Pro Highspeed
nvidia	minimaxai/minimax-m3.1-flash	MiniMax-M3.1-Flash
nvidia	mistralai/mistral-large-4-1t-a52b	Mistral Large 4
nvidia	moonshotai/kimi-k3.1-pro	Kimi K3.1 Pro
nvidia	nvidia/nemotron-3-nano-omni-30b-a3b-reasoning	Nemotron 3 Nano Omni
nvidia	nvidia/nemotron-3-ultra-550b-a55b	Nemotron 3 Ultra 550B A55B
nvidia	nvidia/nemotron-3.5-bolt-e4b	Nemotron 3.5 Bolt E4B
nvidia	nvidia/nemotron-3.5-lightning-30b-a3b	Nemotron 3.5 Lightning 30B A3B
nvidia	nvidia/nemotron-3.5-super-vl-120b-a12b	Nemotron 3.5 Super VL 120B A12B
nvidia	poolside/laguna-xs-2.1	Laguna XS 2.1
nvidia	stepfun-ai/step-5-preview	Step 5 Preview
nvidia	thinkingmachines/inkling-2-mini	Inkling 2 Mini
nvidia	thinkingmachines/inkling-2-small	Inkling 2 Small
nvidia	z-ai/glm-5.3-flash	GLM-5.3-Flash
openai	chat-latest	Chat Latest
openai	gpt-4.1	GPT-4.1
openai	gpt-4.1-mini	GPT-4.1 mini
openai	gpt-4o	GPT-4o
openai	gpt-4o-2024-08-06	GPT-4o (2024-08-06)
openai	gpt-4o-2024-11-20	GPT-4o (2024-11-20)
openai	gpt-4o-mini	GPT-4o mini
openai	gpt-5	GPT-5
openai	gpt-5-mini	GPT-5 Mini
openai	gpt-5-nano	GPT-5 Nano
openai	gpt-5-pro	GPT-5 Pro
openai	gpt-5.1	GPT-5.1
openai	gpt-5.2	GPT-5.2
openai	gpt-5.2-pro	GPT-5.2 Pro
openai	gpt-5.3-codex	GPT-5.3 Codex
openai	gpt-5.4	GPT-5.4
openai	gpt-5.4-mini	GPT-5.4 mini
openai	gpt-5.4-nano	GPT-5.4 nano
openai	gpt-5.4-pro	GPT-5.4 Pro
openai	gpt-5.5	GPT-5.5
openai	gpt-5.5-pro	GPT-5.5 Pro
openai	gpt-5.6-cyber	GPT-5.6 Cyber
openai	gpt-5.6-luna	GPT-5.6 Luna
openai	gpt-5.6-sol	GPT-5.6 Sol
openai	gpt-5.6-terra	GPT-5.6 Terra
openai	gpt-6-astra	GPT-6 Astra
openai	gpt-6-astra-healthcare	GPT-6 Astra Healthcare
openai	gpt-6-cyber	GPT-6 Cyber
openai	gpt-6-luna	GPT-6 Luna
openai	gpt-6-sol	GPT-6 Sol
openai	gpt-6.1-sol	GPT-6.1 Sol
openai	gpt-6.1-sol-healthcare	GPT-6.1 Sol Healthcare
openai	gpt-6.1-terra	GPT-6.1 Terra
openai	gpt-6.2-astra	GPT-6.2 Astra
openai	gpt-6.2-astra-healthcare	GPT-6.2 Astra Healthcare
openai	gpt-6.2-sol	GPT-6.2 Sol
openai	gpt-6.2-sol-healthcare	GPT-6.2 Sol Healthcare
openai	gpt-6.3-astra	GPT-6.3 Astra
openai	gpt-daybreak-blue-latest	Daybreak Blue
openai	gpt-daybreak-red-latest	Daybreak Red
openai	o3	o3
openai	o3-pro	o3-pro
openai-codex	gpt-5.6-luna	GPT-5.6 Luna
openai-codex	gpt-5.6-sol	GPT-5.6 Sol
openai-codex	gpt-5.6-terra	GPT-5.6 Terra
openai-codex	gpt-6-astra	GPT-6 Astra
openai-codex	gpt-6-luna	GPT-6 Luna
openai-codex	gpt-6-sol	GPT-6 Sol
openai-codex	gpt-6.1-sol	GPT-6.1 Sol
openai-codex	gpt-6.1-terra	GPT-6.1 Terra
openai-codex	gpt-6.2-astra	GPT-6.2 Astra
openai-codex	gpt-6.2-sol	GPT-6.2 Sol
openai-codex	gpt-6.3-astra	GPT-6.3 Astra
opencode	claude-fable-5	Claude Fable 5
opencode	claude-fable-5-1	Claude Fable 5.1
opencode	claude-fable-5-2	Claude Fable 5.2
opencode	claude-haiku-4-5	Claude Haiku 4.5
opencode	claude-haiku-5-5	Claude Haiku 5.5
opencode	claude-opus-4-5	Claude Opus 4.5
opencode	claude-opus-4-6	Claude Opus 4.6
opencode	claude-opus-4-7	Claude Opus 4.7
opencode	claude-opus-4-8	Claude Opus 4.8
opencode	claude-opus-5	Claude Opus 5
opencode	claude-opus-5-5	Claude Opus 5.5
opencode	claude-sonnet-4-6	Claude Sonnet 4.6
opencode	claude-sonnet-5	Claude Sonnet 5
opencode	claude-sonnet-5-5	Claude Sonnet 5.5
opencode	qwen3.5-plus	Qwen3.5 Plus
opencode	qwen3.6-plus	Qwen3.6 Plus
opencode	qwen3.8-flash	Qwen3.8 Flash
opencode	gemini-3.5-flash	Gemini 3.5 Flash
opencode	gemini-3.5-flash-lite	Gemini 3.5 Flash Lite
opencode	gemini-3.6-flash	Gemini 3.6 Flash
opencode	gemini-3.7-flash	Gemini 3.7 Flash
opencode	gemini-3.8-flash	Gemini 3.8 Flash
opencode	gemini-4-argon	Gemini 4 Argon
opencode	gemini-4-carbon	Gemini 4 Carbon
opencode	gemini-4-hydrogen	Gemini 4 Hydrogen
opencode	gemini-4-neon	Gemini 4 Neon
opencode	amazon-ergo-1.0	Amazon Ergo 1.0
opencode	big-pickle	Big Pickle
opencode	deepseek-v4-pro	DeepSeek V4 Pro
opencode	deepseek-v4.1-flash	DeepSeek V4.1 Flash 1017
opencode	deepseek-v4.1-flash-free	DeepSeek V4.1 Flash Free
opencode	deepseek-v4.1-flash-ultra-fast	DeepSeek V4.1 Flash Ultra Fast
opencode	flint-v1.1-free	Flint 1.1 Free
opencode	glm-5.3	GLM-5.3
opencode	glm-5.3-flash	GLM-5.3-Flash
opencode	hy4-flash-free	Hy4 flash Free
opencode	iceman-free	Iceman Free
opencode	kimi-k3	Kimi K3
opencode	kimi-k3.1-pro	Kimi K3.1 Pro
opencode	mimo-v2.6-flash-free	MiMo-V2.6-Flash Free
opencode	minimax-m2.5	MiniMax-M2.5
opencode	minimax-m2.7	MiniMax-M2.7
opencode	minimax-m3	MiniMax-M3
opencode	mistral-large-4	Mistral Large 4
opencode	nemotron-3.5-lightning-free	Nemotron 3.5 Lightning Free
opencode	nemotron-3.5-super-vl-free	Nemotron 3.5 Super VL Free
opencode	qwen3.8-max	Qwen3.8 Max
opencode	qwen3.8-omni-flash	Qwen3.8 Omni Flash
opencode	seaglass-alpha-free	Seaglass Alpha Free
opencode	tidepool-alpha-free	Tidepool Alpha Free
opencode	gpt-5	GPT-5
opencode	gpt-5-codex	GPT-5 Codex
opencode	gpt-5-nano	GPT-5 Nano
opencode	gpt-5.1	GPT-5.1
opencode	gpt-5.1-codex	GPT-5.1 Codex
opencode	gpt-5.1-codex-max	GPT-5.1 Codex Max
opencode	gpt-5.1-codex-mini	GPT-5.1 Codex Mini
opencode	gpt-5.2	GPT-5.2
opencode	gpt-5.2-codex	GPT-5.2 Codex
opencode	gpt-5.3-codex	GPT-5.3 Codex
opencode	gpt-5.4	GPT-5.4
opencode	gpt-5.4-mini	GPT-5.4 Mini
opencode	gpt-5.4-nano	GPT-5.4 Nano
opencode	gpt-5.4-pro	GPT-5.4 Pro
opencode	gpt-5.5	GPT-5.5
opencode	gpt-5.5-pro	GPT-5.5 Pro
opencode	gpt-5.6-luna	GPT-5.6 Luna
opencode	gpt-5.6-sol	GPT-5.6 Sol
opencode	gpt-5.6-terra	GPT-5.6 Terra
opencode	gpt-6-astra	GPT-6 Astra
opencode	gpt-6-luna	GPT-6 Luna
opencode	gpt-6-sol	GPT-6 Sol
opencode	gpt-6.1-sol	GPT-6.1 Sol
opencode	gpt-6.2-astra	GPT-6.2 Astra
opencode	gpt-6.2-sol	GPT-6.2 Sol
opencode	gpt-6.3-astra	GPT-6.3 Astra
opencode	grok-4.5	Grok 4.5
opencode	grok-4.6	Grok 4.6
opencode	grok-4.7	Grok 4.7
opencode	grok-build-0.1	Grok Build 0.1
opencode	muse-ember-1.0	Muse Ember 1.0
opencode	muse-ember-1.1-free	Muse Ember 1.1 Free
opencode	muse-spark-1.2	Muse Spark 1.2
opencode	muse-spark-1.3	Muse Spark 1.3
opencode	muse-wonder-1.0	Muse Wonder
opencode	subq-savant-1.4-free	SubQ Savant 1.4 Free
opencode-go	claude-haiku-5-5	Claude Haiku 5.5
opencode-go	minimax-m3	MiniMax-M3
opencode-go	minimax-m4	MiniMax M4
opencode-go	qwen3.7-plus	Qwen3.7 Plus
opencode-go	qwen3.8-flash	Qwen3.8 Flash
opencode-go	qwen3.8-max	Qwen3.8 Max
opencode-go	qwen4-max	Qwen4 Max
opencode-go	gemini-4-argon	Gemini 4 Argon
opencode-go	beam-contributor	Beam Contributor
opencode-go	deepseek-v4-pro	DeepSeek V4 Pro
opencode-go	deepseek-v4.1-flash	DeepSeek V4.1 Flash 1017
opencode-go	glm-5.3	GLM-5.3
opencode-go	glm-5.3-flash	GLM-5.3-Flash
opencode-go	glm-5.4	GLM-5.4
opencode-go	hy4	Hy4
opencode-go	hy4-flash	Hy4 flash
opencode-go	iceman-contributor-free	Iceman Contributor Free
opencode-go	kimi-k3	Kimi K3
opencode-go	kimi-k3.1-pro	Kimi K3.1 Pro
opencode-go	longcat-2.5	LongCat-2.5
opencode-go	mimo-v2.6-flash	MiMo-V2.6-Flash
opencode-go	mimo-v2.6-pro	MiMo-V2.6-Pro
opencode-go	minimax-m3.1-flash	MiniMax M3.1 Flash
opencode-go	step-5	Step 5
opencode-go	gpt-5.6-luna	GPT-5.6 Luna
opencode-go	gpt-6-luna	GPT-6 Luna
opencode-go	grok-4.7	Grok 4.7
opencode-go	muse-ember-1.1-free	Muse Ember 1.1 Free
opencode-go	muse-spark-1.2-contributor	Muse Spark 1.2 Contributor
opencode-go	muse-spark-1.3-contributor	Muse Spark 1.3 Contributor
opencode-go	subq-savant-1.4-free	SubQ Savant 1.4 Free
openrouter	~anthropic/claude-fable-latest	Anthropic: Claude Fable Latest
openrouter	~anthropic/claude-haiku-latest	Anthropic: Claude Haiku Latest
openrouter	~anthropic/claude-opus-latest	Anthropic: Claude Opus Latest
openrouter	~anthropic/claude-sonnet-latest	Anthropic: Claude Sonnet Latest
openrouter	anthropic/claude-fable-5	Anthropic: Claude Fable 5
openrouter	anthropic/claude-fable-5.1	Anthropic: Claude Fable 5.1
openrouter	anthropic/claude-fable-5.2	Anthropic: Claude Fable 5.2
openrouter	anthropic/claude-haiku-4.5	Anthropic: Claude Haiku 4.5
openrouter	anthropic/claude-haiku-5.5	Anthropic: Claude Haiku 5.5
openrouter	anthropic/claude-mythos-5	Anthropic: Claude Mythos 5
openrouter	anthropic/claude-mythos-5.1	Anthropic: Claude Mythos 5.1
openrouter	anthropic/claude-mythos-5.2	Anthropic: Claude Mythos 5.2
openrouter	anthropic/claude-opus-4.1	Anthropic: Claude Opus 4.1
openrouter	anthropic/claude-opus-4.5	Anthropic: Claude Opus 4.5
openrouter	anthropic/claude-opus-4.6	Anthropic: Claude Opus 4.6
openrouter	anthropic/claude-opus-4.7	Anthropic: Claude Opus 4.7
openrouter	anthropic/claude-opus-4.8	Anthropic: Claude Opus 4.8
openrouter	anthropic/claude-opus-5	Anthropic: Claude Opus 5
openrouter	anthropic/claude-opus-5.5	Anthropic: Claude Opus 5.5
openrouter	anthropic/claude-sonnet-4.5	Anthropic: Claude Sonnet 4.5
openrouter	anthropic/claude-sonnet-4.6	Anthropic: Claude Sonnet 4.6
openrouter	anthropic/claude-sonnet-5	Anthropic: Claude Sonnet 5
openrouter	anthropic/claude-sonnet-5.5	Anthropic: Claude Sonnet 5.5
openrouter	~deepseek/deepseek-flash-latest	DeepSeek: DeepSeek Flash Latest
openrouter	~deepseek/deepseek-flash-latest:tee	DeepSeek: DeepSeek Flash Latest (TEE)
openrouter	~deepseek/deepseek-pro-latest	DeepSeek: DeepSeek Pro Latest
openrouter	~deepseek/deepseek-v4-flash-latest	DeepSeek: DeepSeek V4 Flash Latest
openrouter	~google/gemini-carbon-latest	Google: Gemini Carbon Latest
openrouter	~google/gemini-flash-latest	Google: Gemini Flash Latest
openrouter	~google/gemini-hydrogen-latest	Google: Gemini Hydrogen Latest
openrouter	~google/gemini-neon-latest	Google: Gemini Neon Latest
openrouter	~google/gemini-pro-latest	Google: Gemini Pro Latest
openrouter	~moonshotai/kimi-latest	MoonshotAI: Kimi Latest
openrouter	~moonshotai/kimi-pro-latest	MoonshotAI: Kimi Pro Latest
openrouter	~openai/gpt-astra-latest	OpenAI: GPT Astra Latest
openrouter	~openai/gpt-luna-latest	OpenAI: GPT Luna Latest
openrouter	~openai/gpt-mini-latest	OpenAI: GPT Mini Latest
openrouter	~openai/gpt-sol-latest	OpenAI: GPT Sol Latest
openrouter	~openai/gpt-terra-latest	OpenAI: GPT Terra Latest
openrouter	~recursive/flint-latest:free	Recursive: Flint Latest (free)
openrouter	~x-ai/grok-latest	xAI: Grok Latest
openrouter	~z-ai/glm-flash-latest	Z.ai: GLM Flash Latest
openrouter	~z-ai/glm-flash-latest:tee	Z.ai: GLM Flash Latest (TEE)
openrouter	~z-ai/glm-latest	Z.ai: GLM Latest
openrouter	aion-labs/aion-2.0	AionLabs: Aion-2.0
openrouter	aion-labs/aion-3.0	AionLabs: Aion-3.0
openrouter	aion-labs/aion-3.0-mini	AionLabs: Aion-3.0-Mini
openrouter	aion-labs/aion-3.5	AionLabs: Aion 3.5
openrouter	aion-labs/aion-3.5-mini	AionLabs: Aion 3.5 Mini
openrouter	amazon/ergo-1.0	Amazon Ergo
openrouter	amazon/ergo-1.0:tee	Amazon Ergo (TEE)
openrouter	amazon/nova-2-lite-v1	Amazon: Nova 2 Lite
openrouter	amazon/nova-lite-v1	Amazon: Nova Lite 1.0
openrouter	amazon/nova-micro-v1	Amazon: Nova Micro 1.0
openrouter	amazon/nova-pro-v1	Amazon: Nova Pro 1.0
openrouter	anthropic/claude-fable-5:batch	Anthropic: Claude Fable 5 (batch)
openrouter	anthropic/claude-fable-5.1:batch	Anthropic: Claude Fable 5.1 (batch)
openrouter	anthropic/claude-fable-5.2:batch	Anthropic: Claude Fable 5.2 (batch)
openrouter	anthropic/claude-haiku-4.5:batch	Anthropic: Claude Haiku 4.5 (batch)
openrouter	anthropic/claude-haiku-5.5:batch	Anthropic: Claude Haiku 5.5 (batch)
openrouter	anthropic/claude-opus-4.1:batch	Anthropic: Claude Opus 4.1 (batch)
openrouter	anthropic/claude-opus-4.5:batch	Anthropic: Claude Opus 4.5 (batch)
openrouter	anthropic/claude-opus-4.6:batch	Anthropic: Claude Opus 4.6 (batch)
openrouter	anthropic/claude-opus-4.7:batch	Anthropic: Claude Opus 4.7 (batch)
openrouter	anthropic/claude-opus-4.8:batch	Anthropic: Claude Opus 4.8 (batch)
openrouter	anthropic/claude-opus-5:batch	Anthropic: Claude Opus 5 (batch)
openrouter	anthropic/claude-opus-5.5:batch	Anthropic: Claude Opus 5.5 (batch)
openrouter	anthropic/claude-sonnet-4.6:batch	Anthropic: Claude Sonnet 4.6 (batch)
openrouter	anthropic/claude-sonnet-5:batch	Anthropic: Claude Sonnet 5 (batch)
openrouter	anthropic/claude-sonnet-5.5:batch	Anthropic: Claude Sonnet 5.5 (batch)
openrouter	auto	Auto
openrouter	baidu/ernie-5.5-flash-preview	Baidu: ERNIE-5.5-Flash-Preview
openrouter	baidu/ernie-light-dt-1.0-intl	Baidu: ERNIE-Light-DT-1.0
openrouter	bytedance-seed/seed-2-1-turbo	ByteDance Seed: Seed 2.1 Turbo
openrouter	bytedance-seed/seed-2.0-lite	ByteDance Seed: Seed-2.0-Lite
openrouter	bytedance-seed/seed-2.0-mini	ByteDance Seed: Seed-2.0-Mini
openrouter	cohere/command-a	Cohere: Command A
openrouter	cohere/command-a-plus	Cohere: Command A+
openrouter	cohere/command-r-08-2024	Cohere: Command R (08-2024)
openrouter	cohere/command-r-plus-08-2024	Cohere: Command R+ (08-2024)
openrouter	cohere/command-r7b-12-2024	Cohere: Command R7B (12-2024)
openrouter	deepseek/deepseek-chat	DeepSeek: DeepSeek V3
openrouter	deepseek/deepseek-chat-v3-0324	DeepSeek: DeepSeek V3 0324
openrouter	deepseek/deepseek-chat-v3.1	DeepSeek: DeepSeek V3.1
openrouter	deepseek/deepseek-r1-0528	DeepSeek: R1 0528
openrouter	deepseek/deepseek-v3.1-terminus	DeepSeek: DeepSeek V3.1 Terminus
openrouter	deepseek/deepseek-v3.2	DeepSeek: DeepSeek V3.2
openrouter	deepseek/deepseek-v3.2-exp	DeepSeek: DeepSeek V3.2 Exp
openrouter	deepseek/deepseek-v4-flash	DeepSeek: DeepSeek V4 Flash 0423
openrouter	deepseek/deepseek-v4-flash-0731	DeepSeek: DeepSeek V4 Flash 0731
openrouter	deepseek/deepseek-v4-flash-0731:batch	DeepSeek: DeepSeek V4 Flash 0731 (batch)
openrouter	deepseek/deepseek-v4-flash-vision-exp	DeepSeek: DeepSeek V4 Flash Vision Exp
openrouter	deepseek/deepseek-v4-pro	DeepSeek: DeepSeek V4 Pro 0423
openrouter	deepseek/deepseek-v4-pro-0813	DeepSeek: DeepSeek V4 Pro 0813
openrouter	deepseek/deepseek-v4.1-flash	DeepSeek: DeepSeek V4.1 Flash
openrouter	deepseek/deepseek-v4.1-flash-1017	DeepSeek: DeepSeek V4.1 Flash 1017
openrouter	deepseek/deepseek-v4.1-flash-1017:batch	DeepSeek: DeepSeek V4.1 Flash 1017 (batch)
openrouter	deepseek/deepseek-v4.1-flash-1017:tee	DeepSeek: DeepSeek V4.1 Flash 1017 (TEE)
openrouter	deepseek/deepseek-v4.1-flash:batch	DeepSeek: DeepSeek V4.1 Flash (batch)
openrouter	elorian/glimpse	Elorian: Glimpse
openrouter	fireworks/ember-1	Fireworks: Ember-1
openrouter	google/gemini-2.5-flash-lite	Google: Gemini 2.5 Flash Lite
openrouter	google/gemini-2.5-pro-preview	Google: Gemini 2.5 Pro Preview 06-05
openrouter	google/gemini-3-flash-preview	Google: Gemini 3 Flash Preview
openrouter	google/gemini-3-flash-preview:batch	Google: Gemini 3 Flash Preview (batch)
openrouter	google/gemini-3-pro-image	Google: Nano Banana Pro (Gemini 3 Pro Image)
openrouter	google/gemini-3.1-flash-lite	Google: Gemini 3.1 Flash Lite
openrouter	google/gemini-3.1-flash-lite-preview	Google: Gemini 3.1 Flash Lite Preview
openrouter	google/gemini-3.1-flash-lite:batch	Google: Gemini 3.1 Flash Lite (batch)
openrouter	google/gemini-3.1-pro-preview	Google: Gemini 3.1 Pro Preview
openrouter	google/gemini-3.1-pro-preview-customtools	Google: Gemini 3.1 Pro Preview Custom Tools
openrouter	google/gemini-3.1-pro-preview:batch	Google: Gemini 3.1 Pro Preview (batch)
openrouter	google/gemini-3.5-flash	Google: Gemini 3.5 Flash
openrouter	google/gemini-3.5-flash-lite	Google: Gemini 3.5 Flash Lite
openrouter	google/gemini-3.5-flash-lite:batch	Google: Gemini 3.5 Flash Lite (batch)
openrouter	google/gemini-3.5-flash:batch	Google: Gemini 3.5 Flash (batch)
openrouter	google/gemini-3.6-flash	Google: Gemini 3.6 Flash
openrouter	google/gemini-3.6-flash:batch	Google: Gemini 3.6 Flash (batch)
openrouter	google/gemini-3.7-flash	Google: Gemini 3.7 Flash
openrouter	google/gemini-3.7-flash:batch	Google: Gemini 3.7 Flash (batch)
openrouter	google/gemini-3.8-flash	Google: Gemini 3.8 Flash
openrouter	google/gemini-3.8-flash:batch	Google: Gemini 3.8 Flash (batch)
openrouter	google/gemini-4-argon	Google: Gemini 4 Argon
openrouter	google/gemini-4-argon:batch	Google: Gemini 4 Argon (batch)
openrouter	google/gemini-4-carbon	Google: Gemini 4 Carbon
openrouter	google/gemini-4-carbon:batch	Google: Gemini 4 Carbon (batch)
openrouter	google/gemini-4-hydrogen	Google: Gemini 4 Hydrogen
openrouter	google/gemini-4-hydrogen:batch	Google: Gemini 4 Hydrogen (batch)
openrouter	google/gemini-4-neon	Google: Gemini 4 Neon
openrouter	google/gemini-4-neon:batch	Google: Gemini 4 Neon (batch)
openrouter	google/gemini-nano-banana-2.1	Google: Nano Banana 2.1
openrouter	google/gemini-nano-banana-2.1:batch	Google: Nano Banana 2.1 (batch)
openrouter	google/gemini-nano-banana-3	Google: Nano Banana 3
openrouter	google/gemma-3-12b-it	Google: Gemma 3 12B
openrouter	google/gemma-3-27b-it	Google: Gemma 3 27B
openrouter	google/gemma-4-26b-a4b-it	Google: Gemma 4 26B A4B 
openrouter	google/gemma-4-26b-a4b-it:free	Google: Gemma 4 26B A4B  (free)
openrouter	google/gemma-4-26b-a4b-it:tee	Google: Gemma 4 26B A4B  (TEE)
openrouter	google/gemma-4-31b-it	Google: Gemma 4 31B
openrouter	google/gemma-4-31b-it:free	Google: Gemma 4 31B (free)
openrouter	google/gemma-4-31b-it:tee	Google: Gemma 4 31B (TEE)
openrouter	ibm-granite/granite-4.2-8b	IBM: Granite 4.2 8B
openrouter	inclusionai/ling-3.0-flash	inclusionAI: Ling 3.0 Flash
openrouter	inclusionai/ling-3.0-flash-vl	inclusionAI: Ling 3.0 Flash VL
openrouter	inclusionai/ling-3.1-flash	inclusionAI: Ling 3.1 Flash
openrouter	inclusionai/ling-3.2-air	inclusionAI: Ling 3.2 Air
openrouter	inclusionai/ling-3.2-flash	inclusionAI: Ling 3.2 Flash
openrouter	inclusionai/lingsante-3.1-air-vl	inclusionAI: LingSante 3.1 Air VL
openrouter	kt/midm-k-3.0-pro	KT: Mi:dm K 3.0 Pro
openrouter	liquid/lfm-2.5-24b-a2b	LiquidAI: LFM2.5-24B-A2B
openrouter	liquid/lfm-3-1.7b	LiquidAI: LFM3-1.7B
openrouter	liquid/lfm-3-1.7b:free	LiquidAI: LFM3-1.7B (free)
openrouter	meta-llama/llama-3.1-70b-instruct	Meta: Llama 3.1 70B Instruct
openrouter	meta-llama/llama-3.1-8b-instruct	Meta: Llama 3.1 8B Instruct
openrouter	meta-llama/llama-3.3-70b-instruct	Meta: Llama 3.3 70B Instruct
openrouter	meta-llama/llama-4-maverick	Meta: Llama 4 Maverick
openrouter	meta-llama/llama-4-scout	Meta: Llama 4 Scout
openrouter	meta/muse-ember	Meta: Muse Ember
openrouter	meta/muse-ember-1.1:free	Meta: Muse Ember 1.1 (free)
openrouter	meta/muse-glimmer-30b	Meta: Muse Glimmer 30B
openrouter	meta/muse-glimmer-30b:batch	Meta: Muse Glimmer 30B (batch)
openrouter	meta/muse-spark-1.1	Meta: Muse Spark 1.1
openrouter	meta/muse-spark-1.2	Meta: Muse Spark 1.2
openrouter	meta/muse-spark-1.2-contributor	Meta: Muse Spark 1.2 Contributor
openrouter	meta/muse-spark-1.3	Meta: Muse Spark 1.3
openrouter	meta/muse-spark-1.3-contributor	Meta: Muse Spark 1.3 Contributor
openrouter	meta/muse-spark-open	Meta: Muse Spark Open
openrouter	meta/muse-wonder	Meta: Muse Wonder
openrouter	minimax/minimax-m2.5	MiniMax: MiniMax M2.5
openrouter	minimax/minimax-m2.7	MiniMax: MiniMax M2.7
openrouter	minimax/minimax-m3	MiniMax: MiniMax M3
openrouter	minimax/minimax-m3:batch	MiniMax: MiniMax M3 (batch)
openrouter	minimax/minimax-m3.1-flash	MiniMax: MiniMax M3.1 Flash
openrouter	minimax/minimax-m4	MiniMax: MiniMax M4
openrouter	mistralai/codestral-2508	Mistral: Codestral 2508
openrouter	mistralai/codestral-2508:batch	Mistral: Codestral 2508 (batch)
openrouter	mistralai/ministral-14b-2512	Mistral: Ministral 3 14B 2512
openrouter	mistralai/ministral-3b-2512	Mistral: Ministral 3 3B 2512
openrouter	mistralai/ministral-8b-2512	Mistral: Ministral 3 8B 2512
openrouter	mistralai/ministral-8b-2512:batch	Mistral: Ministral 3 8B 2512 (batch)
openrouter	mistralai/mistral-large-2512	Mistral: Mistral Large 3 2512
openrouter	mistralai/mistral-large-2512:batch	Mistral: Mistral Large 3 2512 (batch)
openrouter	mistralai/mistral-large-4-0	Mistral: Mistral Large 4
openrouter	mistralai/mistral-medium-3-5	Mistral: Mistral Medium 3.5
openrouter	mistralai/mistral-medium-3-5:batch	Mistral: Mistral Medium 3.5 (batch)
openrouter	mistralai/mistral-nemo	Mistral: Mistral Nemo
openrouter	mistralai/mistral-small-2603	Mistral: Mistral Small 4
openrouter	mistralai/mistral-small-2603:batch	Mistral: Mistral Small 4 (batch)
openrouter	mistralai/mistral-small-3.1-24b-instruct	Mistral: Mistral Small 3.1 24B
openrouter	mistralai/mistral-small-3.2-24b-instruct	Mistral: Mistral Small 3.2 24B
openrouter	mistralai/voxtral-small-24b-2507	Mistral: Voxtral Small 24B 2507
openrouter	moonshotai/kimi-k2.5	MoonshotAI: Kimi K2.5
openrouter	moonshotai/kimi-k2.6	MoonshotAI: Kimi K2.6
openrouter	moonshotai/kimi-k2.7-code	MoonshotAI: Kimi K2.7 Code
openrouter	moonshotai/kimi-k3	MoonshotAI: Kimi K3
openrouter	moonshotai/kimi-k3:batch	MoonshotAI: Kimi K3 (batch)
openrouter	moonshotai/kimi-k3.1-pro	MoonshotAI: Kimi K3.1 Pro
openrouter	moonshotai/kimi-k3.1-pro:batch	MoonshotAI: Kimi K3.1 Pro (batch)
openrouter	motif-technologies/motif-3	Motif Technologies: Motif 3
openrouter	nvidia/nemotron-3-nano-30b-a3b	NVIDIA: Nemotron 3 Nano 30B A3B
openrouter	nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free	NVIDIA: Nemotron 3 Nano Omni (free)
openrouter	nvidia/nemotron-3-super-120b-a12b	NVIDIA: Nemotron 3 Super
openrouter	nvidia/nemotron-3-ultra-550b-a55b	NVIDIA: Nemotron 3 Ultra
openrouter	nvidia/nemotron-3-ultra-550b-a55b:free	NVIDIA: Nemotron 3 Ultra (free)
openrouter	nvidia/nemotron-3.5-lightning	NVIDIA: Nemotron 3.5 Lightning
openrouter	nvidia/nemotron-3.5-lightning:free	NVIDIA: Nemotron 3.5 Lightning (free)
openrouter	nvidia/nemotron-3.5-super-vl	NVIDIA: Nemotron 3.5 Super VL
openrouter	nvidia/nemotron-3.5-super-vl:free	NVIDIA: Nemotron 3.5 Super VL (free)
openrouter	openai/gpt-4.1	OpenAI: GPT-4.1
openrouter	openai/gpt-4.1-mini	OpenAI: GPT-4.1 Mini
openrouter	openai/gpt-4.1-mini:batch	OpenAI: GPT-4.1 Mini (batch)
openrouter	openai/gpt-4.1-nano	OpenAI: GPT-4.1 Nano
openrouter	openai/gpt-4.1:batch	OpenAI: GPT-4.1 (batch)
openrouter	openai/gpt-4o	OpenAI: GPT-4o
openrouter	openai/gpt-4o-2024-05-13	OpenAI: GPT-4o (2024-05-13)
openrouter	openai/gpt-4o-2024-08-06	OpenAI: GPT-4o (2024-08-06)
openrouter	openai/gpt-4o-2024-11-20	OpenAI: GPT-4o (2024-11-20)
openrouter	openai/gpt-4o-mini	OpenAI: GPT-4o-mini
openrouter	openai/gpt-4o-mini-2024-07-18	OpenAI: GPT-4o-mini (2024-07-18)
openrouter	openai/gpt-4o-mini:batch	OpenAI: GPT-4o-mini (batch)
openrouter	openai/gpt-4o:batch	OpenAI: GPT-4o (batch)
openrouter	openai/gpt-5	OpenAI: GPT-5
openrouter	openai/gpt-5-mini	OpenAI: GPT-5 Mini
openrouter	openai/gpt-5-nano	OpenAI: GPT-5 Nano
openrouter	openai/gpt-5.1	OpenAI: GPT-5.1
openrouter	openai/gpt-5.1-codex	OpenAI: GPT-5.1-Codex
openrouter	openai/gpt-5.1-codex-max	OpenAI: GPT-5.1-Codex-Max
openrouter	openai/gpt-5.1-codex-mini	OpenAI: GPT-5.1-Codex-Mini
openrouter	openai/gpt-5.1:batch	OpenAI: GPT-5.1 (batch)
openrouter	openai/gpt-5.2	OpenAI: GPT-5.2
openrouter	openai/gpt-5.2-chat	OpenAI: GPT-5.2 Chat
openrouter	openai/gpt-5.2-codex	OpenAI: GPT-5.2-Codex
openrouter	openai/gpt-5.2-pro	OpenAI: GPT-5.2 Pro
openrouter	openai/gpt-5.2-pro:batch	OpenAI: GPT-5.2 Pro (batch)
openrouter	openai/gpt-5.2:batch	OpenAI: GPT-5.2 (batch)
openrouter	openai/gpt-5.3-codex	OpenAI: GPT-5.3-Codex
openrouter	openai/gpt-5.4	OpenAI: GPT-5.4
openrouter	openai/gpt-5.4-mini	OpenAI: GPT-5.4 Mini
openrouter	openai/gpt-5.4-mini:batch	OpenAI: GPT-5.4 Mini (batch)
openrouter	openai/gpt-5.4-nano	OpenAI: GPT-5.4 Nano
openrouter	openai/gpt-5.4-nano:batch	OpenAI: GPT-5.4 Nano (batch)
openrouter	openai/gpt-5.4-pro	OpenAI: GPT-5.4 Pro
openrouter	openai/gpt-5.4-pro:batch	OpenAI: GPT-5.4 Pro (batch)
openrouter	openai/gpt-5.4:batch	OpenAI: GPT-5.4 (batch)
openrouter	openai/gpt-5.5	OpenAI: GPT-5.5
openrouter	openai/gpt-5.5-pro	OpenAI: GPT-5.5 Pro
openrouter	openai/gpt-5.5-pro:batch	OpenAI: GPT-5.5 Pro (batch)
openrouter	openai/gpt-5.5:batch	OpenAI: GPT-5.5 (batch)
openrouter	openai/gpt-5.6-cyber	OpenAI: GPT-5.6 Cyber
openrouter	openai/gpt-5.6-luna	OpenAI: GPT-5.6 Luna
openrouter	openai/gpt-5.6-luna-pro	OpenAI: GPT-5.6 Luna Pro
openrouter	openai/gpt-5.6-luna-pro:batch	OpenAI: GPT-5.6 Luna Pro (batch)
openrouter	openai/gpt-5.6-luna:batch	OpenAI: GPT-5.6 Luna (batch)
openrouter	openai/gpt-5.6-sol	OpenAI: GPT-5.6 Sol
openrouter	openai/gpt-5.6-sol-pro	OpenAI: GPT-5.6 Sol Pro
openrouter	openai/gpt-5.6-sol-pro:batch	OpenAI: GPT-5.6 Sol Pro (batch)
openrouter	openai/gpt-5.6-sol:batch	OpenAI: GPT-5.6 Sol (batch)
openrouter	openai/gpt-5.6-terra	OpenAI: GPT-5.6 Terra
openrouter	openai/gpt-5.6-terra-pro	OpenAI: GPT-5.6 Terra Pro
openrouter	openai/gpt-5.6-terra-pro:batch	OpenAI: GPT-5.6 Terra Pro (batch)
openrouter	openai/gpt-5.6-terra:batch	OpenAI: GPT-5.6 Terra (batch)
openrouter	openai/gpt-6-astra	OpenAI: GPT-6 Astra
openrouter	openai/gpt-6-astra-pro	OpenAI: GPT-6 Astra Pro
openrouter	openai/gpt-6-astra-pro:batch	OpenAI: GPT-6 Astra Pro (batch)
openrouter	openai/gpt-6-astra:batch	OpenAI: GPT-6 Astra (batch)
openrouter	openai/gpt-6-luna	OpenAI: GPT-6 Luna
openrouter	openai/gpt-6-luna-pro	OpenAI: GPT-6 Luna Pro
openrouter	openai/gpt-6-luna-pro:batch	OpenAI: GPT-6 Luna Pro (batch)
openrouter	openai/gpt-6-luna:batch	OpenAI: GPT-6 Luna (batch)
openrouter	openai/gpt-6-sol	OpenAI: GPT-6 Sol
openrouter	openai/gpt-6-sol-pro	OpenAI: GPT-6 Sol Pro
openrouter	openai/gpt-6-sol-pro:batch	OpenAI: GPT-6 Sol Pro (batch)
openrouter	openai/gpt-6-sol:batch	OpenAI: GPT-6 Sol (batch)
openrouter	openai/gpt-6.1-sol	OpenAI: GPT-6.1 Sol
openrouter	openai/gpt-6.1-sol-pro	OpenAI: GPT-6.1 Sol Pro
openrouter	openai/gpt-6.1-sol-pro:batch	OpenAI: GPT-6.1 Sol Pro (batch)
openrouter	openai/gpt-6.1-sol:batch	OpenAI: GPT-6.1 Sol (batch)
openrouter	openai/gpt-6.1-terra	OpenAI: GPT-6.1 Terra
openrouter	openai/gpt-6.1-terra-pro	OpenAI: GPT-6.1 Terra Pro
openrouter	openai/gpt-6.1-terra-pro:batch	OpenAI: GPT-6.1 Terra Pro (batch)
openrouter	openai/gpt-6.1-terra:batch	OpenAI: GPT-6.1 Terra (batch)
openrouter	openai/gpt-6.2-astra	OpenAI: GPT-6.2 Astra
openrouter	openai/gpt-6.2-astra-pro	OpenAI: GPT-6.2 Astra Pro
openrouter	openai/gpt-6.2-astra-pro:batch	OpenAI: GPT-6.2 Astra Pro (batch)
openrouter	openai/gpt-6.2-astra:batch	OpenAI: GPT-6.2 Astra (batch)
openrouter	openai/gpt-6.2-sol	OpenAI: GPT-6.2 Sol
openrouter	openai/gpt-6.2-sol-pro	OpenAI: GPT-6.2 Sol Pro
openrouter	openai/gpt-6.2-sol-pro:batch	OpenAI: GPT-6.2 Sol Pro (batch)
openrouter	openai/gpt-6.2-sol:batch	OpenAI: GPT-6.2 Sol (batch)
openrouter	openai/gpt-6.3-astra	OpenAI: GPT-6.3 Astra
openrouter	openai/gpt-6.3-astra:batch	OpenAI: GPT-6.3 Astra (batch)
openrouter	openai/gpt-audio	OpenAI: GPT Audio
openrouter	openai/gpt-audio-mini	OpenAI: GPT Audio Mini
openrouter	openai/gpt-chat-latest	OpenAI: GPT Chat Latest
openrouter	openai/gpt-oss-120b	OpenAI: gpt-oss-120b
openrouter	openai/gpt-oss-120b:batch	OpenAI: gpt-oss-120b (batch)
openrouter	openai/gpt-oss-20b	OpenAI: gpt-oss-20b
openrouter	openai/gpt-oss-20b:batch	OpenAI: gpt-oss-20b (batch)
openrouter	openai/gpt-oss-safeguard-20b	OpenAI: gpt-oss-safeguard-20b
openrouter	openrouter/auto	Auto Router
openrouter	openrouter/auto-beta	Auto Router (Beta)
openrouter	openrouter/auto-code	Auto Code
openrouter	openrouter/free	Free Models Router
openrouter	openrouter/fusion	OpenRouter: Fusion
openrouter	openrouter/pareto-code	Pareto Code Router
openrouter	particle-ai/particle-1	Particle AI: Particle-1
openrouter	perceptron/perceptron-mk1.5	Perceptron: Perceptron Mk1.5
openrouter	prism-ml/ternary-bonsai-2-27b	PrismML: Ternary Bonsai 2 27B
openrouter	prism-ml/ternary-bonsai-2-9b	PrismML: Ternary Bonsai 2 9B
openrouter	qwen/qwen-2.5-72b-instruct	Qwen2.5 72B Instruct
openrouter	qwen/qwen-plus	Qwen: Qwen-Plus
openrouter	qwen/qwen3-14b	Qwen: Qwen3 14B
openrouter	qwen/qwen3-235b-a22b-2507	Qwen: Qwen3 235B A22B Instruct 2507
openrouter	qwen/qwen3-30b-a3b	Qwen: Qwen3 30B A3B
openrouter	qwen/qwen3-30b-a3b-instruct-2507	Qwen: Qwen3 30B A3B Instruct 2507
openrouter	qwen/qwen3-32b	Qwen: Qwen3 32B
openrouter	qwen/qwen3-coder	Qwen: Qwen3 Coder 480B A35B
openrouter	qwen/qwen3-coder-30b-a3b-instruct	Qwen: Qwen3 Coder 30B A3B Instruct
openrouter	qwen/qwen3-coder-flash	Qwen: Qwen3 Coder Flash
openrouter	qwen/qwen3-coder-next	Qwen: Qwen3 Coder Next
openrouter	qwen/qwen3-next-80b-a3b-instruct	Qwen: Qwen3 Next 80B A3B Instruct
openrouter	qwen/qwen3-vl-235b-a22b-instruct	Qwen: Qwen3 VL 235B A22B Instruct
openrouter	qwen/qwen3-vl-30b-a3b-instruct	Qwen: Qwen3 VL 30B A3B Instruct
openrouter	qwen/qwen3-vl-8b-instruct	Qwen: Qwen3 VL 8B Instruct
openrouter	qwen/qwen3.5-122b-a10b	Qwen: Qwen3.5-122B-A10B
openrouter	qwen/qwen3.5-27b	Qwen: Qwen3.5-27B
openrouter	qwen/qwen3.5-27b:tee	Qwen: Qwen3.5-27B (TEE)
openrouter	qwen/qwen3.5-35b-a3b	Qwen: Qwen3.5-35B-A3B
openrouter	qwen/qwen3.5-397b-a17b	Qwen: Qwen3.5 397B A17B
openrouter	qwen/qwen3.5-9b	Qwen: Qwen3.5-9B
openrouter	qwen/qwen3.5-flash-02-23	Qwen: Qwen3.5-Flash
openrouter	qwen/qwen3.5-plus-02-15	Qwen: Qwen3.5 Plus 2026-02-15
openrouter	qwen/qwen3.5-plus-20260420	Qwen: Qwen3.5 Plus 2026-04-20
openrouter	qwen/qwen3.6-27b	Qwen: Qwen3.6 27B
openrouter	qwen/qwen3.6-27b:tee	Qwen: Qwen3.6 27B (TEE)
openrouter	qwen/qwen3.6-35b-a3b	Qwen: Qwen3.6 35B A3B
openrouter	qwen/qwen3.6-flash	Qwen: Qwen3.6 Flash
openrouter	qwen/qwen3.6-plus	Qwen: Qwen3.6 Plus
openrouter	qwen/qwen3.7-flash	Qwen: Qwen3.7 Flash
openrouter	qwen/qwen3.7-max	Qwen: Qwen3.7 Max
openrouter	qwen/qwen3.7-plus	Qwen: Qwen3.7 Plus
openrouter	qwen/qwen3.7-plus:batch	Qwen: Qwen3.7 Plus (batch)
openrouter	qwen/qwen3.8-2.4t-a95b	Qwen: Qwen3.8 2.4T A95B
openrouter	qwen/qwen3.8-27b	Qwen: Qwen3.8 27B
openrouter	qwen/qwen3.8-27b:batch	Qwen: Qwen3.8 27B (batch)
openrouter	qwen/qwen3.8-27b:tee	Qwen: Qwen3.8 27B (TEE)
openrouter	qwen/qwen3.8-flash	Qwen: Qwen3.8 Flash
openrouter	qwen/qwen3.8-max-0902	Qwen: Qwen3.8 Max (0902)
openrouter	qwen/qwen3.8-max-0902:batch	Qwen: Qwen3.8 Max (0902) (batch)
openrouter	qwen/qwen3.8-max-prime	Qwen: Qwen3.8 Max Prime
openrouter	qwen/qwen3.8-omni-flash	Qwen: Qwen3.8 Omni Flash
openrouter	qwen/qwen4-35b-a3b	Qwen: Qwen4 35B A3B
openrouter	qwen/qwen4-35b-a3b:tee	Qwen: Qwen4 35B A3B (TEE)
openrouter	qwen/qwen4-max	Qwen: Qwen4 Max
openrouter	radixark/daisyrose-27b	RadixArk: DaisyRose 27B
openrouter	recursive/flint-v1.1:free	Recursive: Flint 1.1 (free)
openrouter	reflection/beam-1.0-501b-a23b	Reflection: Beam 1.0 501B A23B
openrouter	rekaai/reka-edge	Reka Edge
openrouter	relace/relace-search	Relace: Relace Search
openrouter	sakana/fugu-max	Sakana: Fugu Max
openrouter	sakana/fugu-ultra	Sakana: Fugu Ultra
openrouter	sakana/fugu-ultra-v2	Sakana: Fugu Ultra v2
openrouter	sakana/sakana-namazu	Sakana: Sakana Namazu
openrouter	scaledown/toolcall:free	ScaleDown: Toolcall (free)
openrouter	stepfun/step-3.7-flash	StepFun: Step 3.7 Flash
openrouter	stepfun/step-5	StepFun: Step 5
openrouter	tencent/hy4	Tencent: Hy4
openrouter	tencent/hy4-flash	Tencent: Hy4 flash
openrouter	thinkingmachines/inkling	Thinking Machines: Inkling
openrouter	thinkingmachines/inkling-2-mini	Thinking Machines: Inkling 2 Mini
openrouter	thinkingmachines/inkling-2-mini:tee	Thinking Machines: Inkling 2 Mini (TEE)
openrouter	thinkingmachines/inkling-2-small	Thinking Machines: Inkling 2 Small
openrouter	thinkingmachines/inkling-small	Thinking Machines: Inkling Small
openrouter	thinkingmachines/inkling-small:batch	Thinking Machines: Inkling Small (batch)
openrouter	typesafe/jev-router	TypeSafe: Jev Router
openrouter	upstage/solar-mini-4-5	Upstage: Solar Mini 4.5
openrouter	upstage/solar-pro-4-contributor	Upstage: Solar Pro 4 Contributor
openrouter	upstage/solar-pro4	Upstage: Solar Pro 4
openrouter	x-ai/grok-4.20	SpaceXSI: Grok 4.20
openrouter	x-ai/grok-4.3	SpaceXSI: Grok 4.3
openrouter	x-ai/grok-4.3:batch	SpaceXSI: Grok 4.3 (batch)
openrouter	x-ai/grok-4.5	SpaceXSI: Grok 4.5
openrouter	x-ai/grok-4.6	SpaceXSI: Grok 4.6
openrouter	x-ai/grok-4.6:batch	SpaceXSI: Grok 4.6 (batch)
openrouter	x-ai/grok-4.7	SpaceXSI: Grok 4.7
openrouter	x-ai/grok-4.7:batch	SpaceXSI: Grok 4.7 (batch)
openrouter	xiaomi/mimo-v2.6-flash	Xiaomi: MiMo-V2.6-Flash
openrouter	xiaomi/mimo-v2.6-flash-mopd	Xiaomi: MiMo-V2.6-Flash-MOPD
openrouter	xiaomi/mimo-v2.6-pro	Xiaomi: MiMo-V2.6-Pro
openrouter	xiaomi/mimo-v2.6-pro-ultraspeed	Xiaomi: MiMo-V2.6-Pro-UltraSpeed
openrouter	z-ai/glm-4.5	Z.ai: GLM 4.5
openrouter	z-ai/glm-4.5-air	Z.ai: GLM 4.5 Air
openrouter	z-ai/glm-4.5v	Z.ai: GLM 4.5V
openrouter	z-ai/glm-4.6	Z.ai: GLM 4.6
openrouter	z-ai/glm-4.6v	Z.ai: GLM 4.6V
openrouter	z-ai/glm-4.7	Z.ai: GLM 4.7
openrouter	z-ai/glm-4.7-flash	Z.ai: GLM 4.7 Flash
openrouter	z-ai/glm-5	Z.ai: GLM 5
openrouter	z-ai/glm-5-turbo	Z.ai: GLM 5 Turbo
openrouter	z-ai/glm-5.1	Z.ai: GLM 5.1
openrouter	z-ai/glm-5.1:tee	Z.ai: GLM 5.1 (TEE)
openrouter	z-ai/glm-5.2	Z.ai: GLM 5.2
openrouter	z-ai/glm-5.3	Z.ai: GLM 5.3
openrouter	z-ai/glm-5.3-flash	Z.ai: GLM 5.3 Flash
openrouter	z-ai/glm-5.3-flash:batch	Z.ai: GLM 5.3 Flash (batch)
openrouter	z-ai/glm-5.3-flash:tee	Z.ai: GLM 5.3 Flash (TEE)
openrouter	z-ai/glm-5.3-flashx	Z.ai: GLM 5.3 FlashX
openrouter	z-ai/glm-5.3-flashx-legal	Z.ai: GLM 5.3 FlashX Legal
openrouter	z-ai/glm-5.3-prime	Z.ai: GLM 5.3 Prime
openrouter	z-ai/glm-5.3:batch	Z.ai: GLM 5.3 (batch)
openrouter	z-ai/glm-5.4	Z.ai: GLM 5.4
openrouter	z-ai/glm-5v-turbo	Z.ai: GLM 5V Turbo
qwen-token-plan	deepseek-v4-flash-0731	DeepSeek V4 Flash 0731
qwen-token-plan	deepseek-v4-pro	DeepSeek V4 Pro
qwen-token-plan	deepseek-v4-pro-0813	DeepSeek V4 Pro 0813
qwen-token-plan	deepseek-v4.1-flash	DeepSeek V4.1 Flash
qwen-token-plan	deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017
qwen-token-plan	glm-5.1	GLM-5.1
qwen-token-plan	glm-5.2	GLM-5.2
qwen-token-plan	glm-5.3	GLM-5.3
qwen-token-plan	glm-5.4	GLM-5.4
qwen-token-plan	kimi-k2.6	Kimi K2.6
qwen-token-plan	kimi-k2.7-code	Kimi K2.7 Code
qwen-token-plan	kimi-k3.1-pro	Kimi K3.1 Pro
qwen-token-plan	qwen3.6-flash	Qwen3.6 Flash
qwen-token-plan	qwen3.6-plus	Qwen3.6 Plus
qwen-token-plan	qwen3.7-max	Qwen3.7 Max
qwen-token-plan	qwen3.7-plus	Qwen3.7 Plus
qwen-token-plan	qwen3.8-flash	Qwen3.8 Flash
qwen-token-plan	qwen3.8-max	Qwen3.8 Max
qwen-token-plan	qwen4-max	Qwen4 Max
qwen-token-plan-cn	deepseek-v4-flash-0731	DeepSeek V4 Flash 0731
qwen-token-plan-cn	deepseek-v4-pro	DeepSeek V4 Pro
qwen-token-plan-cn	deepseek-v4-pro-0813	DeepSeek V4 Pro 0813
qwen-token-plan-cn	deepseek-v4.1-flash	DeepSeek V4.1 Flash
qwen-token-plan-cn	deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017
qwen-token-plan-cn	glm-5.1	GLM-5.1
qwen-token-plan-cn	glm-5.2	GLM-5.2
qwen-token-plan-cn	glm-5.3	GLM-5.3
qwen-token-plan-cn	glm-5.4	GLM-5.4
qwen-token-plan-cn	kimi-k2.6	Kimi K2.6
qwen-token-plan-cn	kimi-k2.7-code	Kimi K2.7 Code
qwen-token-plan-cn	kimi-k3.1-pro	Kimi K3.1 Pro
qwen-token-plan-cn	qwen3.6-flash	Qwen3.6 Flash
qwen-token-plan-cn	qwen3.6-plus	Qwen3.6 Plus
qwen-token-plan-cn	qwen3.7-max	Qwen3.7 Max
qwen-token-plan-cn	qwen3.7-plus	Qwen3.7 Plus
qwen-token-plan-cn	qwen3.8-flash	Qwen3.8 Flash
qwen-token-plan-cn	qwen3.8-max	Qwen3.8 Max
qwen-token-plan-cn	qwen4-max	Qwen4 Max
qwen-token-plan-individual	deepseek-v4-flash-0731	DeepSeek V4 Flash 0731
qwen-token-plan-individual	deepseek-v4-pro	DeepSeek V4 Pro
qwen-token-plan-individual	deepseek-v4-pro-0813	DeepSeek V4 Pro 0813
qwen-token-plan-individual	deepseek-v4.1-flash	DeepSeek V4.1 Flash
qwen-token-plan-individual	deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017
qwen-token-plan-individual	glm-5.2	GLM-5.2
qwen-token-plan-individual	glm-5.3	GLM-5.3
qwen-token-plan-individual	qwen3.6-flash	Qwen3.6 Flash
qwen-token-plan-individual	qwen3.7-max	Qwen3.7 Max
qwen-token-plan-individual	qwen3.7-plus	Qwen3.7 Plus
qwen-token-plan-individual	qwen3.8-flash	Qwen3.8 Flash
qwen-token-plan-individual	qwen3.8-max	Qwen3.8 Max
qwen-token-plan-individual	qwen4-max	Qwen4 Max
qwen-token-plan-individual-cn	deepseek-v4-flash-0731	DeepSeek V4 Flash 0731
qwen-token-plan-individual-cn	deepseek-v4-pro	DeepSeek V4 Pro
qwen-token-plan-individual-cn	deepseek-v4-pro-0813	DeepSeek V4 Pro 0813
qwen-token-plan-individual-cn	deepseek-v4.1-flash	DeepSeek V4.1 Flash
qwen-token-plan-individual-cn	deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017
qwen-token-plan-individual-cn	glm-5.2	GLM-5.2
qwen-token-plan-individual-cn	glm-5.3	GLM-5.3
qwen-token-plan-individual-cn	qwen3.6-flash	Qwen3.6 Flash
qwen-token-plan-individual-cn	qwen3.7-max	Qwen3.7 Max
qwen-token-plan-individual-cn	qwen3.7-plus	Qwen3.7 Plus
qwen-token-plan-individual-cn	qwen3.8-flash	Qwen3.8 Flash
qwen-token-plan-individual-cn	qwen3.8-max	Qwen3.8 Max
qwen-token-plan-individual-cn	qwen4-max	Qwen4 Max
radius	claude-fable-5	Claude Fable 5
radius	claude-fable-5-1	Claude Fable 5.1
radius	claude-fable-5-2	Claude Fable 5.2
radius	claude-haiku-4-5	Claude Haiku 4.5
radius	claude-haiku-5-5	Claude Haiku 5.5
radius	claude-opus-4-8	Claude Opus 4.8
radius	claude-opus-5	Claude Opus 5
radius	claude-opus-5-5	Claude Opus 5.5
radius	claude-sonnet-5	Claude Sonnet 5
radius	claude-sonnet-5-5	Claude Sonnet 5.5
radius	deepseek-v4.1-flash	DeepSeek V4.1 Flash
radius	gemini-3.8-flash	Gemini 3.8 Flash
radius	gemini-4-carbon	Gemini 4 Carbon
radius	gemini-4-hydrogen	Gemini 4 Hydrogen
radius	gemini-4-neon	Gemini 4 Neon
radius	gemini-4-neon-fast	Gemini 4 Neon Fast
radius	glm-5.3	GLM-5.3
radius	glm-5.3-flash	GLM-5.3 Flash
radius	glm-5.4	GLM-5.4
radius	gpt-5.6-luna	GPT 5.6 Luna
radius	gpt-5.6-sol	GPT 5.6 Sol
radius	gpt-5.6-terra	GPT 5.6 Terra
radius	gpt-6-astra	GPT 6 Astra
radius	gpt-6-luna	GPT 6 Luna
radius	gpt-6-sol	GPT 6 Sol
radius	gpt-6.1-sol	GPT 6.1 Sol
radius	gpt-6.1-terra	GPT 6.1 Terra
radius	gpt-6.2-astra	GPT 6.2 Astra
radius	gpt-6.2-sol	GPT 6.2 Sol
radius	grok-4.7	Grok 4.7
radius	kimi-k3	Kimi K3
radius	kimi-k3.1-pro	Kimi K3.1 Pro
radius	minimax-m3	MiniMax M3
radius	minimax-m3.1-flash	MiniMax M3.1 Flash
radius	mistral-large-4	Mistral Large 4
radius	recursive/flint	Flint (free, trains on data)
together	deepseek-ai/DeepSeek-V4.1-Flash	DeepSeek V4.1 Flash
together	deepseek-ai/DeepSeek-V4.1-Flash-1017	DeepSeek V4.1 Flash 1017
together	deepseek-ai/DeepSeek-V4.1-Flash-1017-fast	DeepSeek V4.1 Flash 1017 Fast
together	deepseek-ai/DeepSeek-V4.1-Flash-1017-spot	DeepSeek V4.1 Flash 1017 Spot
together	elorian-labs/glimpse-1.0	Glimpse 1.0
together	meta-models/Muse-Glimmer-30B	Muse Glimmer 30B
together	meta-models/Muse-Spark-Open-816B-A42B	Muse Spark Open
together	MiniMaxAI/MiniMax-M3.1-Flash	MiniMax-M3.1-Flash
together	moonshotai/Kimi-K3	Kimi K3
together	moonshotai/Kimi-K3.1-Pro	Kimi K3.1 Pro
together	nvidia/NVIDIA-Nemotron-3.5-Super-VL	Nemotron 3.5 Super VL 120B A12B
together	Qwen/Qwen3.5-9B	Qwen3.5 9B
together	Qwen/Qwen3.6-Plus	Qwen3.6 Plus
together	Qwen/Qwen3.7-Max	Qwen3.7 Max
together	Qwen/Qwen3.7-Plus	Qwen3.7 Plus
together	Qwen/Qwen3.8-Flash	Qwen3.8 Flash
together	Qwen/Qwen4-Max	Qwen4 Max
together	ricursive-ai/Ripple-65B-Preview	Ripple 65B Preview
together	stepfun-ai/Step-5	Step 5
together	tencent/Hy4	Hy4
together	thinkingmachines/Inkling-2-Small	Inkling 2 Small
together	zai-org/GLM-5.2	GLM-5.2
together	zai-org/GLM-5.3	GLM-5.3
together	zai-org/GLM-5.3-Flash	GLM-5.3-Flash
vercel-ai-gateway	alibaba/qwen-3-14b	Qwen3-14B
vercel-ai-gateway	alibaba/qwen-3-30b	Qwen3-30B-A3B
vercel-ai-gateway	alibaba/qwen-3-32b	Qwen 3 32B
vercel-ai-gateway	alibaba/qwen3-coder-30b-a3b	Qwen 3 Coder 30B A3B Instruct
vercel-ai-gateway	alibaba/qwen3-coder-next	Qwen3 Coder Next
vercel-ai-gateway	alibaba/qwen3-next-80b-a3b-instruct	Qwen3 Next 80B A3B Instruct
vercel-ai-gateway	alibaba/qwen3-vl-instruct	Qwen3 VL 235B A22B Instruct
vercel-ai-gateway	alibaba/qwen3.5-flash	Qwen 3.5 Flash
vercel-ai-gateway	alibaba/qwen3.5-plus	Qwen 3.5 Plus
vercel-ai-gateway	alibaba/qwen3.6-27b	Qwen 3.6 27B
vercel-ai-gateway	alibaba/qwen3.6-35b-a3b	Qwen 3.6 35B A3B
vercel-ai-gateway	alibaba/qwen3.6-plus	Qwen 3.6 Plus
vercel-ai-gateway	alibaba/qwen3.7-flash	Qwen 3.7 Flash
vercel-ai-gateway	alibaba/qwen3.7-max	Qwen 3.7 Max
vercel-ai-gateway	alibaba/qwen3.7-plus	Qwen 3.7 Plus
vercel-ai-gateway	alibaba/qwen3.8-2.4t-a95b	Qwen3.8 2.4T A95B
vercel-ai-gateway	alibaba/qwen3.8-27b	Qwen3.8 27B
vercel-ai-gateway	alibaba/qwen3.8-flash	Qwen 3.8 Flash
vercel-ai-gateway	alibaba/qwen3.8-max	Qwen 3.8 Max
vercel-ai-gateway	alibaba/qwen3.8-max-0902	Qwen3.8 Max 0902
vercel-ai-gateway	alibaba/qwen3.8-max-prime	Qwen 3.8 Max Prime
vercel-ai-gateway	alibaba/qwen3.8-omni-flash	Qwen 3.8 Omni Flash
vercel-ai-gateway	alibaba/qwen4-35b-a3b	Qwen 4 35B A3B
vercel-ai-gateway	alibaba/qwen4-max	Qwen 4 Max
vercel-ai-gateway	amazon/ergo-1.0	Ergo 1.0
vercel-ai-gateway	amazon/nova-2-lite	Nova 2 Lite
vercel-ai-gateway	amazon/nova-lite	Nova Lite
vercel-ai-gateway	amazon/nova-micro	Nova Micro
vercel-ai-gateway	amazon/nova-pro	Nova Pro
vercel-ai-gateway	anthropic/claude-fable-5	Claude Fable 5
vercel-ai-gateway	anthropic/claude-fable-5-batch	Claude Fable 5 (Batch)
vercel-ai-gateway	anthropic/claude-fable-5.1	Claude Fable 5.1
vercel-ai-gateway	anthropic/claude-fable-5.1-batch	Claude Fable 5.1 (Batch)
vercel-ai-gateway	anthropic/claude-fable-5.2	Claude Fable 5.2
vercel-ai-gateway	anthropic/claude-fable-5.2-batch	Claude Fable 5.2 (Batch)
vercel-ai-gateway	anthropic/claude-fable-5.2-fast	Claude Fable 5.2 (Fast)
vercel-ai-gateway	anthropic/claude-haiku-4.5	Claude Haiku 4.5
vercel-ai-gateway	anthropic/claude-haiku-4.5-batch	Claude Haiku 4.5 (Batch)
vercel-ai-gateway	anthropic/claude-haiku-5.5	Claude Haiku 5.5
vercel-ai-gateway	anthropic/claude-haiku-5.5-batch	Claude Haiku 5.5 (Batch)
vercel-ai-gateway	anthropic/claude-opus-4.5	Claude Opus 4.5
vercel-ai-gateway	anthropic/claude-opus-4.5-batch	Claude Opus 4.5 (Batch)
vercel-ai-gateway	anthropic/claude-opus-4.6	Claude Opus 4.6
vercel-ai-gateway	anthropic/claude-opus-4.6-batch	Claude Opus 4.6 (Batch)
vercel-ai-gateway	anthropic/claude-opus-4.7	Claude Opus 4.7
vercel-ai-gateway	anthropic/claude-opus-4.7-batch	Claude Opus 4.7 (Batch)
vercel-ai-gateway	anthropic/claude-opus-4.8	Claude Opus 4.8
vercel-ai-gateway	anthropic/claude-opus-4.8-batch	Claude Opus 4.8 (Batch)
vercel-ai-gateway	anthropic/claude-opus-4.8-fast	Claude Opus 4.8 (Fast)
vercel-ai-gateway	anthropic/claude-opus-5	Claude Opus 5
vercel-ai-gateway	anthropic/claude-opus-5-batch	Claude Opus 5 (Batch)
vercel-ai-gateway	anthropic/claude-opus-5-fast	Claude Opus 5 (Fast)
vercel-ai-gateway	anthropic/claude-opus-5.5	Claude Opus 5.5
vercel-ai-gateway	anthropic/claude-opus-5.5-batch	Claude Opus 5.5 (Batch)
vercel-ai-gateway	anthropic/claude-opus-5.5-fast	Claude Opus 5.5 (Fast)
vercel-ai-gateway	anthropic/claude-sonnet-4.5	Claude Sonnet 4.5
vercel-ai-gateway	anthropic/claude-sonnet-4.6	Claude Sonnet 4.6
vercel-ai-gateway	anthropic/claude-sonnet-4.6-batch	Claude Sonnet 4.6 (Batch)
vercel-ai-gateway	anthropic/claude-sonnet-5	Claude Sonnet 5
vercel-ai-gateway	anthropic/claude-sonnet-5-batch	Claude Sonnet 5 (Batch)
vercel-ai-gateway	anthropic/claude-sonnet-5.5	Claude Sonnet 5.5
vercel-ai-gateway	anthropic/claude-sonnet-5.5-batch	Claude Sonnet 5.5 (Batch)
vercel-ai-gateway	bytedance/seed-2.1-turbo	Seed 2.1 Turbo
vercel-ai-gateway	callstack/apex	Apex
vercel-ai-gateway	cohere/command-a	Command A
vercel-ai-gateway	deepseek/deepseek-r1	DeepSeek-R1
vercel-ai-gateway	deepseek/deepseek-v3.1	DeepSeek V3.1
vercel-ai-gateway	deepseek/deepseek-v3.2	DeepSeek V3.2
vercel-ai-gateway	deepseek/deepseek-v3.2-thinking	DeepSeek V3.2 Thinking
vercel-ai-gateway	deepseek/deepseek-v4-flash	DeepSeek V4 Flash
vercel-ai-gateway	deepseek/deepseek-v4-flash-0731	DeepSeek V4 Flash 0731
vercel-ai-gateway	deepseek/deepseek-v4-flash-vision-exp	DeepSeek V4 Flash Vision Exp
vercel-ai-gateway	deepseek/deepseek-v4-pro	DeepSeek V4 Pro
vercel-ai-gateway	deepseek/deepseek-v4-pro-0813	DeepSeek V4 Pro 0813
vercel-ai-gateway	deepseek/deepseek-v4.1-flash	DeepSeek V4.1 Flash
vercel-ai-gateway	deepseek/deepseek-v4.1-flash-1017	DeepSeek V4.1 Flash 1017
vercel-ai-gateway	deepseek/deepseek-v4.1-flash-1017-fast	DeepSeek V4.1 Flash 1017 Fast
vercel-ai-gateway	deepseek/deepseek-v4.1-flash-1017-ultrafast	DeepSeek V4.1 Flash 1017 Ultrafast
vercel-ai-gateway	deepseek/deepseek-v4.1-flash-fast	DeepSeek V4.1 Flash Fast
vercel-ai-gateway	fireworks/ember-1	Ember-1
vercel-ai-gateway	google/gemini-2.5-flash	Gemini 2.5 Flash
vercel-ai-gateway	google/gemini-2.5-flash-lite	Gemini 2.5 Flash Lite
vercel-ai-gateway	google/gemini-2.5-flash-lite-batch	Gemini 2.5 Flash Lite (Batch)
vercel-ai-gateway	google/gemini-2.5-pro	Gemini 2.5 Pro
vercel-ai-gateway	google/gemini-3-flash	Gemini 3 Flash
vercel-ai-gateway	google/gemini-3-flash-batch	Gemini 3 Flash (Batch)
vercel-ai-gateway	google/gemini-3.1-flash-lite	Gemini 3.1 Flash Lite
vercel-ai-gateway	google/gemini-3.1-flash-lite-batch	Gemini 3.1 Flash Lite (Batch)
vercel-ai-gateway	google/gemini-3.1-pro-preview	Gemini 3.1 Pro Preview
vercel-ai-gateway	google/gemini-3.1-pro-preview-batch	Gemini 3.1 Pro Preview (Batch)
vercel-ai-gateway	google/gemini-3.5-flash	Gemini 3.5 Flash
vercel-ai-gateway	google/gemini-3.5-flash-lite	Gemini 3.5 Flash Lite
vercel-ai-gateway	google/gemini-3.5-flash-lite-batch	Gemini 3.5 Flash Lite (Batch)
vercel-ai-gateway	google/gemini-3.6-flash	Gemini 3.6 Flash
vercel-ai-gateway	google/gemini-3.6-flash-batch	Gemini 3.6 Flash (Batch)
vercel-ai-gateway	google/gemini-3.7-flash	Gemini 3.7 Flash
vercel-ai-gateway	google/gemini-3.8-flash	Gemini 3.8 Flash
vercel-ai-gateway	google/gemini-4-argon	Gemini 4 Argon
vercel-ai-gateway	google/gemini-4-carbon	Gemini 4 Carbon
vercel-ai-gateway	google/gemini-4-hydrogen	Gemini 4 Hydrogen
vercel-ai-gateway	google/gemini-4-neon	Gemini 4 Neon
vercel-ai-gateway	google/gemini-4-neon-fast	Gemini 4 Neon (Fast)
vercel-ai-gateway	google/gemma-4-26b-a4b-it	Gemma 4 26B A4B IT
vercel-ai-gateway	google/gemma-4-31b-it	Gemma 4 31B IT
vercel-ai-gateway	humansand/ampersand-v0.1	Ampersand v0.1
vercel-ai-gateway	inception/mercury-3	Mercury 3
vercel-ai-gateway	inclusionai/ling-3.0-flash	Ling 3.0 Flash
vercel-ai-gateway	inclusionai/ling-3.0-flash-fin	Ling 3.0 Flash Fin
vercel-ai-gateway	inclusionai/ling-3.0-flash-sante	Ling 3.0 Flash Sante
vercel-ai-gateway	inclusionai/ling-3.0-flash-vl	Ling 3.0 Flash VL
vercel-ai-gateway	inclusionai/ling-3.1-flash	Ling 3.1 Flash
vercel-ai-gateway	inclusionai/ling-3.1-flash-1019	Ling 3.1 Flash 1019
vercel-ai-gateway	interfaze/interfaze-beta	Interfaze Beta
vercel-ai-gateway	liquid/lfm2.5-24b-a2b	LFM2.5-24B-A2B
vercel-ai-gateway	meituan/longcat-2.5	LongCat 2.5
vercel-ai-gateway	meta/llama-3.1-70b	Llama 3.1 70B Instruct
vercel-ai-gateway	meta/llama-3.1-8b	Llama 3.1 8B Instruct
vercel-ai-gateway	meta/llama-3.3-70b	Llama 3.3 70B Instruct
vercel-ai-gateway	meta/llama-4-maverick	Llama 4 Maverick 17B Instruct
vercel-ai-gateway	meta/llama-4-scout	Llama 4 Scout 17B Instruct
vercel-ai-gateway	meta/muse-ember	Muse Ember
vercel-ai-gateway	meta/muse-ember-1.1	Muse Ember 1.1
vercel-ai-gateway	meta/muse-glimmer-30b	Muse Glimmer 30B
vercel-ai-gateway	meta/muse-spark-1.1	Muse Spark 1.1
vercel-ai-gateway	meta/muse-spark-1.2	Muse Spark 1.2
vercel-ai-gateway	meta/muse-spark-1.2-contributor	Muse Spark 1.2 Contributor
vercel-ai-gateway	meta/muse-spark-1.3	Muse Spark 1.3
vercel-ai-gateway	meta/muse-spark-1.3-contributor	Muse Spark 1.3 Contributor
vercel-ai-gateway	meta/muse-spark-open	Muse Spark Open
vercel-ai-gateway	meta/muse-wonder-1.0	Muse Wonder
vercel-ai-gateway	minimax/minimax-m2.1	MiniMax M2.1
vercel-ai-gateway	minimax/minimax-m2.5	MiniMax M2.5
vercel-ai-gateway	minimax/minimax-m2.7	MiniMax M2.7
vercel-ai-gateway	minimax/minimax-m3	MiniMax M3
vercel-ai-gateway	minimax/minimax-m3.1-flash	MiniMax-M3.1-Flash
vercel-ai-gateway	minimax/minimax-m4	MiniMax M4
vercel-ai-gateway	mistral/codestral	Mistral Codestral
vercel-ai-gateway	mistral/ministral-14b	Ministral 14B
vercel-ai-gateway	mistral/ministral-3b	Ministral 3B
vercel-ai-gateway	mistral/ministral-8b	Ministral 8B
vercel-ai-gateway	mistral/mistral-large-3	Mistral Large 3
vercel-ai-gateway	mistral/mistral-large-4	Mistral Large 4
vercel-ai-gateway	mistral/mistral-medium-3.5	Mistral Medium Latest
vercel-ai-gateway	mistral/mistral-nemo	Mistral Nemo 12B
vercel-ai-gateway	mistral/mistral-small	Mistral Small
vercel-ai-gateway	mixedbread/toast-1	Toast 1
vercel-ai-gateway	moonshotai/kimi-k2	Kimi K2 Instruct
vercel-ai-gateway	moonshotai/kimi-k2.5	Kimi K2.5
vercel-ai-gateway	moonshotai/kimi-k2.6	Kimi K2.6
vercel-ai-gateway	moonshotai/kimi-k2.7-code	Kimi K2.7 Code
vercel-ai-gateway	moonshotai/kimi-k2.7-code-highspeed	Kimi K2.7 Code High Speed
vercel-ai-gateway	moonshotai/kimi-k3	Kimi K3
vercel-ai-gateway	moonshotai/kimi-k3-fast	Kimi K3 Fast
vercel-ai-gateway	moonshotai/kimi-k3.1-pro	Kimi K3.1 Pro
vercel-ai-gateway	moonshotai/kimi-k3.1-pro-highspeed	Kimi K3.1 Pro Highspeed
vercel-ai-gateway	nvidia/nemotron-3-super-120b-a12b	NVIDIA Nemotron 3 Super 120B A12B
vercel-ai-gateway	nvidia/nemotron-3-ultra-550b-a55b	Nemotron 3 Ultra
vercel-ai-gateway	nvidia/nemotron-3.5-lightning	Nemotron 3.5 Lightning 30B
vercel-ai-gateway	nvidia/nemotron-3.5-lightning-free	Nemotron 3.5 Lightning Free
vercel-ai-gateway	nvidia/nemotron-3.5-super-vl	NVIDIA Nemotron 3.5 Super VL
vercel-ai-gateway	nvidia/nemotron-nano-12b-v2-vl	Nvidia Nemotron Nano 12B V2 VL
vercel-ai-gateway	nvidia/nemotron-nano-9b-v2	Nvidia Nemotron Nano 9B V2
vercel-ai-gateway	openai/gpt-4.1	GPT-4.1
vercel-ai-gateway	openai/gpt-4.1-batch	GPT-4.1 (Batch)
vercel-ai-gateway	openai/gpt-4.1-fast	GPT-4.1 (Fast)
vercel-ai-gateway	openai/gpt-4.1-mini	GPT-4.1 mini
vercel-ai-gateway	openai/gpt-4.1-mini-batch	GPT-4.1 mini (Batch)
vercel-ai-gateway	openai/gpt-4.1-mini-fast	GPT-4.1 mini (Fast)
vercel-ai-gateway	openai/gpt-4.1-nano	GPT-4.1 nano
vercel-ai-gateway	openai/gpt-4o	GPT-4o
vercel-ai-gateway	openai/gpt-4o-batch	GPT-4o (Batch)
vercel-ai-gateway	openai/gpt-4o-fast	GPT-4o (Fast)
vercel-ai-gateway	openai/gpt-4o-mini	GPT-4o mini
vercel-ai-gateway	openai/gpt-4o-mini-batch	GPT-4o mini (Batch)
vercel-ai-gateway	openai/gpt-4o-mini-fast	GPT-4o mini (Fast)
vercel-ai-gateway	openai/gpt-5	GPT-5
vercel-ai-gateway	openai/gpt-5-codex	GPT-5-Codex
vercel-ai-gateway	openai/gpt-5-mini	GPT-5 mini
vercel-ai-gateway	openai/gpt-5-nano	GPT-5 nano
vercel-ai-gateway	openai/gpt-5.1-codex	GPT-5.1-Codex
vercel-ai-gateway	openai/gpt-5.1-codex-max	GPT 5.1 Codex Max
vercel-ai-gateway	openai/gpt-5.1-codex-mini	GPT 5.1 Codex Mini
vercel-ai-gateway	openai/gpt-5.1-thinking	GPT 5.1 Thinking
vercel-ai-gateway	openai/gpt-5.1-thinking-fast	GPT 5.1 Thinking (Fast)
vercel-ai-gateway	openai/gpt-5.2	GPT 5.2
vercel-ai-gateway	openai/gpt-5.2-batch	GPT 5.2 (Batch)
vercel-ai-gateway	openai/gpt-5.2-codex	GPT 5.2 Codex
vercel-ai-gateway	openai/gpt-5.2-fast	GPT 5.2 (Fast)
vercel-ai-gateway	openai/gpt-5.2-pro	GPT 5.2 
vercel-ai-gateway	openai/gpt-5.3-codex	GPT 5.3 Codex
vercel-ai-gateway	openai/gpt-5.3-codex-fast	GPT 5.3 Codex (Fast)
vercel-ai-gateway	openai/gpt-5.4	GPT 5.4
vercel-ai-gateway	openai/gpt-5.4-batch	GPT 5.4 (Batch)
vercel-ai-gateway	openai/gpt-5.4-fast	GPT 5.4 (Fast)
vercel-ai-gateway	openai/gpt-5.4-mini	GPT 5.4 Mini
vercel-ai-gateway	openai/gpt-5.4-mini-batch	GPT 5.4 Mini (Batch)
vercel-ai-gateway	openai/gpt-5.4-mini-fast	GPT 5.4 Mini (Fast)
vercel-ai-gateway	openai/gpt-5.4-nano	GPT 5.4 Nano
vercel-ai-gateway	openai/gpt-5.4-nano-batch	GPT 5.4 Nano (Batch)
vercel-ai-gateway	openai/gpt-5.4-pro	GPT 5.4 Pro
vercel-ai-gateway	openai/gpt-5.5	GPT 5.5
vercel-ai-gateway	openai/gpt-5.5-batch	GPT 5.5 (Batch)
vercel-ai-gateway	openai/gpt-5.5-fast	GPT 5.5 (Fast)
vercel-ai-gateway	openai/gpt-5.5-pro	GPT 5.5 Pro
vercel-ai-gateway	openai/gpt-5.5-pro-batch	GPT 5.5 Pro (Batch)
vercel-ai-gateway	openai/gpt-5.6-luna	GPT 5.6 Luna
vercel-ai-gateway	openai/gpt-5.6-luna-batch	GPT 5.6 Luna (Batch)
vercel-ai-gateway	openai/gpt-5.6-luna-fast	GPT 5.6 Luna (Fast)
vercel-ai-gateway	openai/gpt-5.6-sol	GPT 5.6 Sol
vercel-ai-gateway	openai/gpt-5.6-sol-batch	GPT 5.6 Sol (Batch)
vercel-ai-gateway	openai/gpt-5.6-sol-fast	GPT 5.6 Sol (Fast)
vercel-ai-gateway	openai/gpt-5.6-terra	GPT 5.6 Terra
vercel-ai-gateway	openai/gpt-5.6-terra-batch	GPT 5.6 Terra (Batch)
vercel-ai-gateway	openai/gpt-5.6-terra-fast	GPT 5.6 Terra (Fast)
vercel-ai-gateway	openai/gpt-6-astra	GPT-6 Astra
vercel-ai-gateway	openai/gpt-6-astra-batch	GPT-6 Astra (Batch)
vercel-ai-gateway	openai/gpt-6-astra-fast	GPT-6 Astra (Fast)
vercel-ai-gateway	openai/gpt-6-luna	GPT-6 Luna
vercel-ai-gateway	openai/gpt-6-luna-batch	GPT-6 Luna (Batch)
vercel-ai-gateway	openai/gpt-6-luna-fast	GPT-6 Luna (Fast)
vercel-ai-gateway	openai/gpt-6-sol	GPT-6 Sol
vercel-ai-gateway	openai/gpt-6-sol-batch	GPT-6 Sol (Batch)
vercel-ai-gateway	openai/gpt-6-sol-fast	GPT-6 Sol (Fast)
vercel-ai-gateway	openai/gpt-6.1-sol	GPT-6.1 Sol
vercel-ai-gateway	openai/gpt-6.1-sol-batch	GPT-6.1 Sol (Batch)
vercel-ai-gateway	openai/gpt-6.1-sol-fast	GPT-6.1 Sol (Fast)
vercel-ai-gateway	openai/gpt-6.1-terra	GPT-6.1 Terra
vercel-ai-gateway	openai/gpt-6.1-terra-fast	GPT-6.1 Terra (Fast)
vercel-ai-gateway	openai/gpt-6.2-astra	GPT-6.2 Astra
vercel-ai-gateway	openai/gpt-6.2-astra-fast	GPT-6.2 Astra (Fast)
vercel-ai-gateway	openai/gpt-6.2-sol	GPT-6.2 Sol
vercel-ai-gateway	openai/gpt-6.2-sol-fast	GPT-6.2 Sol (Fast)
vercel-ai-gateway	openai/gpt-6.3-astra	GPT-6.3 Astra
vercel-ai-gateway	openai/gpt-6.3-astra-fast	GPT-6.3 Astra (Fast)
vercel-ai-gateway	openai/gpt-oss-120b	GPT OSS 120B
vercel-ai-gateway	openai/gpt-oss-20b	GPT OSS 20B
vercel-ai-gateway	openai/gpt-oss-safeguard-120b	GPT OSS Safeguard 120B
vercel-ai-gateway	openai/gpt-oss-safeguard-20b	GPT OSS Safeguard 20B
vercel-ai-gateway	openai/o1	o1
vercel-ai-gateway	openai/o3-mini	o3-mini
vercel-ai-gateway	openai/o4-mini	o4-mini
vercel-ai-gateway	paperinstruments/ultramarine-1-flash	Ultramarine 1 Flash
vercel-ai-gateway	particle/particle-1	Particle-1
vercel-ai-gateway	quiverai/arrow-2	Arrow 2
vercel-ai-gateway	quiverai/arrow-2-telos	Arrow 2 Telos
vercel-ai-gateway	recursive/flint-v1.1	Flint v1.1
vercel-ai-gateway	reflection/beam	Beam 1.0
vercel-ai-gateway	reflection/beam-contributor	Beam 1.0 Contributor
vercel-ai-gateway	sakana/fugu-max	Fugu Max
vercel-ai-gateway	sakana/fugu-ultra	Fugu Ultra
vercel-ai-gateway	sakana/fugu-ultra-v2	Fugu Ultra v2
vercel-ai-gateway	sakana/namazu	Sakana Namazu
vercel-ai-gateway	scaledown/toolcall	Toolcall
vercel-ai-gateway	spacexai/grok-4.20-multi-agent	Grok 4.20 Multi-Agent
vercel-ai-gateway	spacexai/grok-4.20-multi-agent-batch	Grok 4.20 Multi-Agent (Batch)
vercel-ai-gateway	spacexai/grok-4.20-multi-agent-beta	Grok 4.20 Multi Agent Beta
vercel-ai-gateway	spacexai/grok-4.20-non-reasoning	Grok 4.20 Non-Reasoning
vercel-ai-gateway	spacexai/grok-4.20-non-reasoning-batch	Grok 4.20 Non-Reasoning (Batch)
vercel-ai-gateway	spacexai/grok-4.20-non-reasoning-beta	Grok 4.20 Beta Non-Reasoning
vercel-ai-gateway	spacexai/grok-4.20-reasoning	Grok 4.20 Reasoning
vercel-ai-gateway	spacexai/grok-4.20-reasoning-batch	Grok 4.20 Reasoning (Batch)
vercel-ai-gateway	spacexai/grok-4.20-reasoning-beta	Grok 4.20 Beta Reasoning
vercel-ai-gateway	spacexai/grok-4.3	Grok 4.3
vercel-ai-gateway	spacexai/grok-4.3-batch	Grok 4.3 (Batch)
vercel-ai-gateway	spacexai/grok-4.5	Grok 4.5
vercel-ai-gateway	spacexai/grok-4.6	Grok 4.6
vercel-ai-gateway	spacexai/grok-4.7	Grok 4.7
vercel-ai-gateway	spacexai/grok-voice-3.0	Grok Voice 3.0
vercel-ai-gateway	stealth/glyph-cluster	Glyph Cluster
vercel-ai-gateway	stepfun/step-3.7-flash	Step 3.7 Flash
vercel-ai-gateway	stepfun/step-5	Step 5
vercel-ai-gateway	stepfun/step-5-preview	Step 5 Preview
vercel-ai-gateway	subquadratic/subq-savant-1.4	SubQ Savant 1.4
vercel-ai-gateway	tencent/hy3	Tencent Hy3
vercel-ai-gateway	tencent/hy4	Tencent Hy4
vercel-ai-gateway	tencent/hy4-flash	Hy4 Flash
vercel-ai-gateway	tencent/hy4-preview	Tencent Hy4 Preview
vercel-ai-gateway	thinkingmachines/inkling	Inkling
vercel-ai-gateway	thinkingmachines/inkling-2-mini	Inkling 2 Mini
vercel-ai-gateway	thinkingmachines/inkling-2-small	Inkling 2 Small
vercel-ai-gateway	thinkingmachines/inkling-small	Inkling Small
vercel-ai-gateway	xiaomi/mimo-v2.6-flash	MiMo V2.6 Flash
vercel-ai-gateway	xiaomi/mimo-v2.6-pro	MiMo V2.6 Pro
vercel-ai-gateway	xiaomi/mimo-v2.6-pro-ultraspeed	MiMo V2.6 Pro UltraSpeed
vercel-ai-gateway	zai/glm-4.5	GLM 4.5
vercel-ai-gateway	zai/glm-4.5-air	GLM 4.5 Air
vercel-ai-gateway	zai/glm-4.5v	GLM 4.5V
vercel-ai-gateway	zai/glm-4.6	GLM 4.6
vercel-ai-gateway	zai/glm-4.7	GLM 4.7
vercel-ai-gateway	zai/glm-4.7-flash	GLM 4.7 Flash
vercel-ai-gateway	zai/glm-4.7-flashx	GLM 4.7 FlashX
vercel-ai-gateway	zai/glm-5	GLM 5
vercel-ai-gateway	zai/glm-5-turbo	GLM 5 Turbo
vercel-ai-gateway	zai/glm-5.1	GLM 5.1
vercel-ai-gateway	zai/glm-5.2	GLM 5.2
vercel-ai-gateway	zai/glm-5.2-fast	GLM 5.2 Fast
vercel-ai-gateway	zai/glm-5.3	GLM 5.3
vercel-ai-gateway	zai/glm-5.3-fast	GLM 5.3 Fast
vercel-ai-gateway	zai/glm-5.3-flash	GLM 5.3 Flash
vercel-ai-gateway	zai/glm-5.3-flashx	GLM 5.3 FlashX
vercel-ai-gateway	zai/glm-5.3-flashx-legal	GLM 5.3 FlashX Legal
vercel-ai-gateway	zai/glm-5.4	GLM 5.4
vercel-ai-gateway	zai/glm-5v-turbo	GLM 5V Turbo
xai	grok-4.3	Grok 4.3
xai	grok-4.5	Grok 4.5
xai	grok-4.6	Grok 4.6
xai	grok-4.7	Grok 4.7
xiaomi	mimo-v2.6-flash	MiMo-V2.6-Flash
xiaomi	mimo-v2.6-pro	MiMo-V2.6-Pro
xiaomi	mimo-v2.6-pro-ultraspeed	MiMo-V2.6-Pro-UltraSpeed
xiaomi-token-plan-ams	mimo-v2.6-flash	MiMo-V2.6-Flash
xiaomi-token-plan-ams	mimo-v2.6-pro	MiMo-V2.6-Pro
xiaomi-token-plan-ams	mimo-v2.6-pro-ultraspeed	MiMo-V2.6-Pro-UltraSpeed
xiaomi-token-plan-cn	mimo-v2.6-flash	MiMo-V2.6-Flash
xiaomi-token-plan-cn	mimo-v2.6-pro	MiMo-V2.6-Pro
xiaomi-token-plan-cn	mimo-v2.6-pro-ultraspeed	MiMo-V2.6-Pro-UltraSpeed
xiaomi-token-plan-sgp	mimo-v2.6-flash	MiMo-V2.6-Flash
xiaomi-token-plan-sgp	mimo-v2.6-pro	MiMo-V2.6-Pro
xiaomi-token-plan-sgp	mimo-v2.6-pro-ultraspeed	MiMo-V2.6-Pro-UltraSpeed
zai	glm-4.7	GLM-4.7
zai	glm-5-turbo	GLM-5-Turbo
zai	glm-5.2	GLM-5.2
zai	glm-5.2-highspeed	GLM-5.2 Highspeed
zai	glm-5.3	GLM-5.3
zai	glm-5.3-flash	GLM-5.3-Flash
zai	glm-5.3-highspeed	GLM-5.3 Highspeed
zai	glm-5.4	GLM-5.4
zai-coding-cn	glm-5.3	GLM-5.3
zai-coding-cn	glm-5.3-flash	GLM-5.3-Flash
zai-coding-cn	glm-5.4	GLM-5.4`
  .split("\n")
  .map((line) => {
    const [provider, id, name] = line.split("\t");
    return { id: provider + "/" + id, name, provider };
  });
