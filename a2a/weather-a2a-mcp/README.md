# Weather A2A agent with MCP 

### Tools
- Get current weather in city 
- Forecast weather in city 

### Tech
- ADK + A2A + Opeani API



### Set up 

```bash 

 python3 -m venv .venv

source .venv/bin/activate

uv init .
```

### Run ADK Agent

```bash
pwd: weather-a2a-mcp

- adk web # with UI 
- adk run app   # with CLI 
```

### Run A2A Agent

```bash 
uv run -m app --host 0.0.0.0 --port 8080 #default 9999
```


### Docker build 

```bash

docker run --platform linux/amd64 -p 7860:7860 --env-file .env weather-agent:local
```


### Use inspector to test the client.


```
https://github.com/a2aproject/a2a-inspector
```