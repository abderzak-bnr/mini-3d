import os
import urllib.request

os.makedirs('public/models', exist_ok=True)
os.makedirs('public/images', exist_ok=True)

models = {
    'public/models/burger.glb': 'https://raw.githubusercontent.com/xrblocks/assets-genai/main/burger.glb',
    'public/models/pizza.glb': 'https://raw.githubusercontent.com/khalid123dv/pizza/main/pizza.glb',
    'public/models/taco.glb': 'https://raw.githubusercontent.com/khalid123dv/pizza/main/arancini.glb',
    'public/models/drink.glb': 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/WaterBottle/glTF-Binary/WaterBottle.glb'
}

for path, url in models.items():
    if not os.path.exists(path) or os.path.getsize(path) == 0:
        print(f"Downloading {path} from {url}...")
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=30) as resp, open(path, 'wb') as f:
                f.write(resp.read())
            print(f"Saved {path} ({os.path.getsize(path)} bytes)")
        except Exception as e:
            print(f"Error downloading {path}: {e}")
    else:
        print(f"Already exists: {path} ({os.path.getsize(path)} bytes)")
