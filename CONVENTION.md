# 🛠️ Developer Protocol Standard Guide

This document outlines the **branch naming** and **commit message** standards to ensure a clean, consistent, and collaborative development process for the team.

---

## 🔀 Branch Naming Convention

Use the format:
```<type>/<developer_name>/<feature_name>```


### 📌 Components:
- **type**: Describes the purpose of the branch (e.g., feature, bugfix, hotfix)
- **developer_name**: Your lowercase name or initials (e.g., `kurt`, `mj`, `ann`)
- **feature_name**: A kebab-case (hyphen-separated) name that describes the task

### ✅ Examples:
- `feat/kurt/login-screen`
- `bugfix/ann/cart-total-error`
- `hotfix/mj/payment-gateway-timeout`
- `chore/kurt/clean-up-console-logs`
- `docs/kurt/api-documentation-update`

### 🔧 Accepted Types:
| Type       | Use Case                                     |
|------------|----------------------------------------------|
| `feat   `  | Adding a new feature                         |
| `bugfix`   | Fixing a known bug                           |
| `hotfix`   | Critical fix for production                  |
| `refactor` | Code improvements without changing behavior  |
| `chore`    | Routine tasks like maintenance or config     |
| `test`     | Adding or updating tests                     |
| `docs`     | Documentation changes                        |

---

## ✅ Commit Message Convention

Use the format:
```<type>: <short summary> (optional #issueNumber) ```

✅ Examples:
- `feat: implement user login validation`
- `fix: resolve cart crash on empty order`
- `chore: update dependencies to latest version`
- `refactor: simplify checkout flow`
- `docs: update README with setup instructions`
- `test: add unit tests for order processor`

