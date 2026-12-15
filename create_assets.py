from PIL import Image, ImageDraw, ImageFont
import os

# Create favicon.ico (64x64)
img = Image.new('RGBA', (64, 64), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 28)
except:
    font = ImageFont.load_default()
draw.text((8, 8), 'HI', fill='#f97316', font=font)
img.save('public/favicon.ico')

# Create favicon.svg
svg_content = '''<?xml version="1.0" encoding="UTF-8"?>
<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
  <rect width="64" height="64" rx="8" fill="#111827"/>
  <text x="32" y="42" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" fill="#f97316">HI</text>
</svg>'''
with open('public/favicon.svg', 'w') as f:
    f.write(svg_content)

# Create apple-touch-icon sizes
for size in [180, 167, 152, 144, 120, 114, 76, 72]:
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', max(12, size // 4))
    except:
        font = ImageFont.load_default()
    draw.text((size // 8, size // 2), 'HI', fill='#f97316', font=font)
    img.save(f'public/apple-touch-icon-{size}x{size}.png')

# Create og-image 1200x630
img = Image.new('RGBA', (1200, 630), (17, 24, 31))  # charcoal background
draw = ImageDraw.Draw(img)
# Add accent bar at top
draw.rectangle([0, 0, 1200, 10], fill='#f97316')
# Add text
try:
    font = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 48)
    font_small = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 28)
except:
    font = ImageFont.load_default()
    font_small = ImageFont.load_default()
draw.text((60, 80), 'Built with Precision.', fill='white', font=font)
draw.text((60, 140), 'Made to Last.', fill='white', font=font)
draw.text((60, 200), 'Custom Metal Fabrication & Welding | Hetauda, Nepal', fill='#f0d8c0', font=font_small)
img.save('public/og-image.jpg')

# Also create webp version
img.save('public/og-image.webp')

# Create og-image.webp directly too
og_webp = Image.new('RGBA', (1200, 630), (17, 24, 31))
draw_og = ImageDraw.Draw(og_webp)
draw_og.rectangle([0, 0, 1200, 10], fill='#f97316')
draw_og.text((60, 80), 'Built with Precision.', fill='white')
draw_og.text((60, 140), 'Made to Last.', fill='white')
draw_og.text((60, 200), 'Custom Metal Fabrication & Welding | Hetauda, Nepal', fill='#f0d8c0')
og_webp.save('public/og-image.webp')

print('All assets created successfully')