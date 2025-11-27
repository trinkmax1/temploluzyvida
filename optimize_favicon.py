from PIL import Image
import os

def optimize_favicon(path):
    try:
        img = Image.open(path)
        img = img.convert("RGBA")
        
        # Backup
        backup_path = path.replace(".png", "_backup.png")
        img.save(backup_path)
        print(f"Backup saved to {backup_path}")
        
        # Get bounding box of non-zero alpha pixels
        bbox = img.getbbox()
        if not bbox:
            print("Image is completely transparent!")
            return

        # Crop to content
        cropped = img.crop(bbox)
        
        # Create new square canvas
        w, h = cropped.size
        size = max(w, h)
        # Add a small padding (optional, e.g. 5%) or keep tight (0)
        # For "Google/Github style", tight is usually better or very minimal padding.
        # Let's go with tight fit (0 padding) to maximize size.
        
        new_img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        
        # Center the cropped image
        x = (size - w) // 2
        y = (size - h) // 2
        new_img.paste(cropped, (x, y))
        
        # Save
        new_img.save(path)
        print(f"Optimized favicon saved to {path}. New size: {size}x{size}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    optimize_favicon("public/favicon.png")
