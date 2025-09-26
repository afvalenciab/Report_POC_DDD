#!/bin/bash

# Update imports in all TypeScript files
find src -type f -name "*.ts" -o -name "*.tsx" | while read -r file; do
  # Replace relative imports with absolute imports
  sed -i '' 's|from "../../domain/value-objects"|from "domains/reports/domain/value-objects"|g' "$file"
  sed -i '' 's|from "../../application/|from "domains/reports/application/|g' "$file"
  sed -i '' 's|from "../../infrastructure/|from "domains/reports/infrastructure/|g' "$file"
  sed -i '' 's|from "../hooks/|from "domains/reports/presentation/hooks/|g' "$file"
  sed -i '' 's|from "../components/|from "domains/reports/presentation/components/|g' "$file"
done
