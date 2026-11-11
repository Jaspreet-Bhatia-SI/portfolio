import re

with open('portfolio.html', 'r') as f:
    html = f.read()

# The first Foodzie block has 'hamburger-menu-bold'
html = re.sub(r'<div onclick="event.stopPropagation\(\); window.open\(\'https://foodzie.store\', \'_blank\'\)"[^>]+>\s*<div[^>]+hamburger-menu-bold[^>]+>.*?</iconify-icon>\s*</div>\s*<span[^>]+>Foodzie</span>\s*</div>', '', html, flags=re.DOTALL)

# The first Camera block has 'openCameraApp()'
html = re.sub(r'<div onclick="event.stopPropagation\(\); openCameraApp\(\)"[^>]+>\s*<div[^>]+>\s*<div[^>]+></div>\s*<iconify-icon[^>]+camera-bold[^>]+>.*?</iconify-icon>\s*</div>\s*<span[^>]+>Camera</span>\s*</div>', '', html, flags=re.DOTALL)

with open('portfolio.html', 'w') as f:
    f.write(html)
print("Cleaned up duplicates via regex")
