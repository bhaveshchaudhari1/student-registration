#!/usr/bin/env python
"""Test the login endpoint"""

import json
import time

import requests

# Give server a moment to be ready
time.sleep(1)

url = 'http://localhost:8000/auth/login'
data = {
    'email': 'admin@mediacomputer.com',
    'password': 'admin123'
}

print("Testing login endpoint...")
print(f"URL: {url}")
print(f"Data: {data}")
print("-" * 60)

try:
    response = requests.post(url, data=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response Headers: {response.headers}")
    print(f"Response Body:\n{response.text}")
    
    if response.status_code == 200:
        result = response.json()
        print("\n✅ LOGIN SUCCESSFUL!")
        print(f"Access Token: {result.get('access_token')[:50]}...")
        print(f"Token Type: {result.get('token_type')}")
    else:
        print(f"\n❌ LOGIN FAILED!")
        print(f"Error: {response.text}")
        
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
