import subprocess
import os

def encrypt_file(filepath):
    encrypted_filepath = filepath + ".age"
    age_public_key = os.environ.get("AGE_PUBLIC_KEY") # Or from config
    if not age_public_key:
        print("AGE_PUBLIC_KEY not set, skipping encryption.")
        return filepath

    try:
        subprocess.run(
            ["age", "-r", age_public_key, "-o", encrypted_filepath, filepath],
            check=True,
            capture_output=True
        )
        os.remove(filepath) # Remove original file after encryption
        return encrypted_filepath
    except subprocess.CalledProcessError as e:
        print(f"Error encrypting file: {e.stderr.decode()}")
        return filepath


