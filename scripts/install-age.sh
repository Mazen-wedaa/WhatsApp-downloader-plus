#!/bin/bash

# Exit immediately if a command exits with a non-zero status.
set -e

ARCH=$(uname -m)
AGE_VERSION="1.1.1" # Or latest stable version

if [ "$ARCH" = "aarch64" ]; then
    echo "Detected ARM64 architecture."
    AGE_BINARY="age-v${AGE_VERSION}-linux-arm64"
elif [ "$ARCH" = "x86_64" ]; then
    echo "Detected x86_64 architecture."
    AGE_BINARY="age-v${AGE_VERSION}-linux-amd64"
else
    echo "Unsupported architecture: $ARCH"
    exit 1
fi

DOWNLOAD_URL="https://github.com/FiloSottile/age/releases/download/v${AGE_VERSION}/${AGE_BINARY}.tar.gz"

echo "Downloading age from ${DOWNLOAD_URL}"
wget -O /tmp/age.tar.gz "${DOWNLOAD_URL}"

mkdir -p ~/.local/bin
tar -xzf /tmp/age.tar.gz -C /tmp
mv /tmp/${AGE_BINARY}/age ~/.local/bin/
chmod +x ~/.local/bin/age

rm /tmp/age.tar.gz
rm -r /tmp/${AGE_BINARY}

echo "age installed to ~/.local/bin/age"


