import asyncio, json, os, edge_tts
V = {'F': 'zh-CN-XiaoxiaoNeural', 'M': 'zh-CN-YunxiNeural'}
jobs = json.load(open('jobs.json', encoding='utf8'))
os.makedirs('out', exist_ok=True)
sem = asyncio.Semaphore(3); bad = []
async def one(k, t, v):
    f = f'out/{k}.mp3'
    if os.path.exists(f) and os.path.getsize(f) > 1000: return
    async with sem:
        for i in range(5):
            try:
                await edge_tts.Communicate(t, V[v]).save(f)
                if os.path.getsize(f) > 1000: return
            except Exception as e: err = repr(e)
            await asyncio.sleep(3 * (i + 1))
        bad.append((k, err)); os.path.exists(f) and os.remove(f)
async def main(): await asyncio.gather(*(one(*j) for j in jobs))
asyncio.run(main())
json.dump(bad, open('out/errors.json', 'w'), ensure_ascii=False)
print(len(jobs), 'jobs', bad)
