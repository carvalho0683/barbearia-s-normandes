#!/usr/bin/env python3
"""Create circular logo with transparent background from the logo-circular.jpg"""
from PIL import Image
import os

input_path = r"G:\OpenCode\NORMANDES\assets\img\logo-circular.jpg"
output_path = r"G:\OpenCode\NORMANDES\assets\img\logo-circular-transparent.png"

# Open the image
img = Image.open(input_path).convert("RGBA")

# Create circular mask
size = min(img.size)
mask = Image.new("L", (size, size), 0)
from PIL import ImageDraw
draw = ImageDraw.Draw(mask)
draw.ellipse((0, 0, size, size), fill=255)

# Resize image to square and apply mask
img = img.resize((size, size), Image.Resampling.LANCZOS)
img.putalpha(mask)

# Save as PNG with transparency
img.save(output_path, "PNG")
print(f"Created: {output_path}")
print(f"Size: {img.size}, Mode: {img.mode}")

# Also create a few sizes for responsive use
for s in [32, 48, 64, 96, 128, 192]:
    resized = img.resize((s, s), Image.Resampling.LANCZOS)
    resized.save(f"G:\\OpenCode\\NORMANDES\\assets\\img\\logo-circular-{s}.png", "PNG")
    print(f"Created: logo-circular-{s}.png")

# Create favicon.ico with multiple sizes
sizes = [(16,16), (32,32), (48,48), (64,64)]
imgs = [img.resize(s, Image.Resampling.LANCZOS) for s in sizes]
imgs[0].save(
    r"G:\OpenCode\NORMANDES\assets\favicon.ico",
    format="ICO",
    sizes=sizes
)
print("Created: favicon.ico")