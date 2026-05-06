#!/bin/sh
set -e

CONFIG_FILE="$HTML_DIR/static/js/config.js"

if [ -f "$CONFIG_FILE" ]; then
    if [ -n "${BASE_API}" ]; then
        sed -i "s|window\.baseUrl = \".*\"|window.baseUrl = \"${BASE_API}\"|" "$CONFIG_FILE"
        echo "Updated window.baseUrl with BASE_API: ${BASE_API}"
    fi
     
    echo "Configuration updated successfully"
else
    echo "Error: config.js file not found at $CONFIG_FILE"
    exit 1
fi

# 执行原始命令
exec "$@"
