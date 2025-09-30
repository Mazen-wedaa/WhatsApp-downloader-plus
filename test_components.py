#!/usr/bin/env python3
"""
Test script for individual components of the WhatsApp downloader.
"""

import sys
import os
sys.path.append('src/worker')

def test_quota_system():
    """Test the quota management system."""
    print("Testing quota system...")
    try:
        from quota import check_quota, update_quota, init_db
        
        # Initialize database
        init_db()
        
        # Test quota check for new user
        test_sender = "test@c.us"
        result = check_quota(test_sender)
        print(f"✓ Quota check for new user: {result}")
        
        # Test quota update
        update_quota(test_sender, 1024 * 1024)  # 1MB
        print("✓ Quota update successful")
        
        return True
    except Exception as e:
        print(f"✗ Quota system test failed: {e}")
        return False

def test_downloaders():
    """Test downloader modules."""
    print("Testing downloaders...")
    try:
        from downloaders.github import download_github_repo
        from downloaders.direct import download_direct
        
        # Test GitHub downloader (simulation)
        result = download_github_repo("https://github.com/test/repo")
        print(f"✓ GitHub downloader: {result}")
        
        # Clean up test file
        if result and os.path.exists(result):
            os.remove(result)
        
        return True
    except Exception as e:
        print(f"✗ Downloader test failed: {e}")
        return False

def test_crypto():
    """Test encryption functionality."""
    print("Testing crypto module...")
    try:
        from crypto import encrypt_file
        
        # Create a test file
        test_file = "/tmp/test_crypto.txt"
        with open(test_file, "w") as f:
            f.write("This is a test file for encryption.")
        
        # Test encryption (will skip if AGE_PUBLIC_KEY not set)
        result = encrypt_file(test_file)
        print(f"✓ Crypto test: {result}")
        
        # Clean up
        if os.path.exists(result):
            os.remove(result)
        
        return True
    except Exception as e:
        print(f"✗ Crypto test failed: {e}")
        return False

def main():
    """Run all component tests."""
    print("Running component tests...\n")
    
    tests = [
        test_quota_system,
        test_downloaders,
        test_crypto
    ]
    
    passed = 0
    total = len(tests)
    
    for test in tests:
        if test():
            passed += 1
        print()
    
    print(f"Test Results: {passed}/{total} passed")
    
    if passed == total:
        print("✓ All tests passed!")
        return 0
    else:
        print("✗ Some tests failed!")
        return 1

if __name__ == "__main__":
    sys.exit(main())

