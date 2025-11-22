# tools/scaffolds/get_next_requirement_number.py
import os
from pathlib import Path
import re

# --- CONFIGURATION ---
PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
REQUIREMENTS_DIR = PROJECT_ROOT / "REQUIREMENTS"

def get_next_requirement_number():
    """
    Scans the REQUIREMENTS directory to find the highest existing Requirement number
    and returns the next sequential number as a zero-padded three-digit string.
    """
    highest_num = 0
    req_file_pattern = re.compile(r"^(\d{3})_.*\.md$")

    if not REQUIREMENTS_DIR.exists():
        # If REQUIREMENTS directory doesn't exist yet, start from 001
        return "001"

    for filename in os.listdir(REQUIREMENTS_DIR):
        match = req_file_pattern.match(filename)
        if match:
            num = int(match.group(1))
            if num > highest_num:
                highest_num = num

    next_num = highest_num + 1
    return f"{next_num:03d}"

def main():
    """Main function to print the next available Requirement number."""
    next_req_number = get_next_requirement_number()
    print(next_req_number)

if __name__ == "__main__":
    main()
