/**
 * Test: project-structure.test.js
 * Module 1 — Kiểm tra cấu trúc thư mục dự án
 * Đảm bảo skeleton đúng theo thiết kế trước khi build
 */

import { describe, it, expect } from 'vitest'
import { existsSync } from 'fs'
import { resolve } from 'path'

const root = resolve(process.cwd())

const requiredPaths = [
  // Config files
  'package.json',
  'vite.config.js',
  'tailwind.config.js',
  'postcss.config.js',
  'index.html',
  '.env.example',
  '.gitignore',
  // Source files
  'src/main.jsx',
  'src/App.jsx',
  'src/index.css',
  // Lib
  'src/lib/supabase.js',
  // Test setup
  'src/test/setup.js',
  // Folders
  'src/components',
  'src/pages',
  'src/hooks',
  'src/assets',
  // Supabase SQL
  'supabase/migrations/001_create_services_table.sql',
  'supabase/migrations/002_create_orders_table.sql',
  'supabase/migrations/003_create_service_purchases_table.sql',
  'supabase/seed.sql',
]

describe('Cấu trúc thư mục dự án — Module 1', () => {
  requiredPaths.forEach((relativePath) => {
    it(`tồn tại: ${relativePath}`, () => {
      const fullPath = resolve(root, relativePath)
      expect(existsSync(fullPath), `Không tìm thấy: ${fullPath}`).toBe(true)
    })
  })
})
