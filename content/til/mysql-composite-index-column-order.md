---
title: "MySQL Composite Index Order: Equality First, Range Last"
summary: "Why placing high-selectivity equality columns before range filters in a MySQL composite index turns full table scans into instant index range lookups."
category: "databases"
tags:
  - MySQL
  - SQL
  - Performance
  - Indexing
difficulty: "intermediate"
date: "2026-01-14T10:30:00.000Z"
featured: false
isPublished: true
codeFilename: "migrations/add_invoices_composite_index.sql"
codeLanguage: "sql"
codeSnippet: |
  -- Query pattern: filter by branch + status, then sort/range by created_at
  CREATE INDEX idx_invoices_branch_status_created
  ON invoices (branch_id, status, created_at DESC);

  -- Verify index usage and rows examined
  EXPLAIN ANALYZE
  SELECT id, total_amount, created_at
  FROM invoices
  WHERE branch_id = 4 AND status = 'unpaid'
    AND created_at >= '2026-01-01'
  ORDER BY created_at DESC
  LIMIT 50;
resources:
  - title: "MySQL 8.4 Multiple-Column Indexes"
    url: "https://dev.mysql.com/doc/refman/8.4/en/multiple-column-indexes.html"
---

### The Leftmost Prefix Rule in Practice

In InnoDB B-Tree indexes, MySQL stops using subsequent index columns as soon as it hits a **range condition** (`>`, `<`, `BETWEEN`, `LIKE 'foo%'`).

If you index `(created_at, branch_id, status)` for a multi-branch ERP ledger, MySQL must scan every row matching the date range before filtering `branch_id` and `status`.

Reordering the composite key to `(branch_id, status, created_at DESC)` narrows the B-Tree slice to a single branch and status first, then reads the newest rows directly in index order, eliminating `Using filesort`.
