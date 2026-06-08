import os
import re

base_path = r'C:\Users\michael.santos\.gemini\antigravity\skills'
skills_data = []

for root, dirs, files in os.walk(base_path):
    if 'SKILL.md' in files:
        file_path = os.path.join(root, 'SKILL.md')
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
                match = re.search(r'^description:\s*"(.*)"', content, re.MULTILINE)
                if match:
                    skills_data.append({
                        'path': file_path,
                        'description': match.group(1)
                    })
                else:
                    # Try without quotes if not found
                    match = re.search(r'^description:\s*(.*)', content, re.MULTILINE)
                    if match:
                        skills_data.append({
                            'path': file_path,
                            'description': match.group(1).strip()
                        })
        except Exception as e:
            print(f"Error reading {file_path}: {e}")

for item in skills_data:
    print(f"PATH: {item['path']}")
    print(f"DESC: {item['description']}")
    print("-" * 40)
