import os
import shutil
from pathlib import Path

PROJECT_ROOT = Path(".").resolve()
DOCS_TASKS = PROJECT_ROOT / "docs" / "Tasks"
ROOT_TASKS = PROJECT_ROOT / "TASKS"

# Mapping for folder names
FOLDER_MAPPING = {
    "completed": "done",
    "backlog": "backlog",
    "in-progress": "in-progress",
    "to-do": "todo",
    "blocked": "blocked",
    "cancelled": "cancelled",
    "planned": "planned",
    "templates": "templates",
}

def renumber_existing_tasks():
    """Renumber existing tasks in TASKS to start from 0060 to avoid conflicts."""
    print("Renumbering existing tasks in TASKS...")

    # Define the mapping of old numbers to new numbers
    # 001 -> 0060, 002 -> 0061, etc.
    renames = []

    # Walk through TASKS directory
    for root, dirs, files in os.walk(ROOT_TASKS):
        for file in files:
            if not file.endswith(".md"):
                continue

            # Check if file starts with 3 digits (our new format)
            # We ignore the 4-digit ones if any exist (none should yet)
            if file[:3].isdigit() and file[3] == "_":
                old_num = int(file[:3])
                new_num = old_num + 59 # 1 -> 60
                new_name = f"{new_num:04d}_{file[4:]}"

                old_path = Path(root) / file
                new_path = Path(root) / new_name
                renames.append((old_path, new_path))

    # Execute renames
    for old_path, new_path in renames:
        print(f"Renaming {old_path.name} -> {new_path.name}")
        # Use git mv if possible, else os.rename
        os.system(f"git mv '{old_path}' '{new_path}'")

def move_old_tasks():
    """Move tasks from docs/Tasks to TASKS."""
    print("\nMoving tasks from docs/Tasks to TASKS...")

    if not DOCS_TASKS.exists():
        print("docs/Tasks does not exist.")
        return

    for folder_name in os.listdir(DOCS_TASKS):
        source_folder = DOCS_TASKS / folder_name
        if not source_folder.is_dir():
            continue

        target_folder_name = FOLDER_MAPPING.get(folder_name, folder_name)
        target_folder = ROOT_TASKS / target_folder_name

        if not target_folder.exists():
            print(f"Creating directory {target_folder}")
            target_folder.mkdir(parents=True, exist_ok=True)

        for file_name in os.listdir(source_folder):
            source_file = source_folder / file_name
            target_file = target_folder / file_name

            if source_file.is_file():
                print(f"Moving {folder_name}/{file_name} -> {target_folder_name}/{file_name}")
                os.system(f"git mv '{source_file}' '{target_file}'")

def cleanup():
    """Remove empty directories in docs/Tasks."""
    print("\nCleaning up docs/Tasks...")
    if DOCS_TASKS.exists():
        # git rm -r docs/Tasks might be needed if git tracks the dirs
        os.system(f"rm -rf '{DOCS_TASKS}'")

if __name__ == "__main__":
    renumber_existing_tasks()
    move_old_tasks()
    cleanup()
