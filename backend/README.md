```
async for chunk in response_stream:
if chunk.text:
    words = re.findall(r"\S+\s*", chunk.text)
    for word in words:
        yield word
        await asyncio.sleep(0.025)
```

<br>

## Visualizing How It Works

![Architecture Diagram](./assets/chunk.svg)

<br>

## How the RAG Layer Fits Into Your Existing System
![Architecture Diagram](./assets/ragLayer.svg)

