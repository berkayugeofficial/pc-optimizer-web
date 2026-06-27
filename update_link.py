import os

filepath = r"C:\Users\berka\.gemini\antigravity\scratch\pc-optimizer-web\src\app\page.tsx"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

old_link = "https://www.mediafire.com/file/l8osfmqbpo6hpa5/PC_Optimizer_Pro.zip/file"
new_link = "https://www.mediafire.com/file/bgj3orwb3rxy3er/PC_Optimizer_Pro.zip/file"

if old_link in content:
    content = content.replace(old_link, new_link)
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)
    print("Link updated successfully!")
else:
    print("Old link not found in page.tsx. It might have been updated already.")
