# Security Summary

**Reviewed Files**: 28
**Issues Resolved**: 13

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Checkout Price Integrity | `firestore.rules` | 318 | Orders and line items accepted browser-submitted prices and AED 0 shipping without checking product or delivery settings. | Critical | Needs Follow-Up | Added database rules verifying each item's unit price against `/products/{productId}`, sums across `/orderItems`, and delivery fees against `/storeSettings/default`; publish updated rules in Firebase Console and sync catalog. |
| Server-Side Input Validation | `firestore.rules` | 335 | Client checkout totals (`subtotalAed`, `deliveryFeeAed`, `totalAed`) and item line totals were unchecked against stored catalog pricing. | Critical | Needs Follow-Up | Enforced exact sum, item cap (1-5 distinct items), size availability, and per-size price lookup validation in `firestore.rules` plus matching UI guards in `CheckoutPage.tsx` and `CartDrawer.tsx`. |
| Inventory Ownership | `firestore.rules` | 464 | Any signed-in customer could update `/inventory` in isolation to set product stock to 0 without placing an order. | High | Needs Follow-Up | Required non-admin `/inventory` updates to reference a newly created order owned by the user in the same atomic batch (`lastOrderId`) with exact stock conservation. |
| Vulnerable Dependency | `package.json` | 29 | Lockfile resolved `@grpc/grpc-js@1.9.16` with two transitive advisories (`bun audit` exit 1). | High | Fixed | Removed unused packages and added a `@grpc/grpc-js` `^1.13.7` override; `bun audit` now passes with 0 vulnerabilities across 344 packages. |
| Admin Access Control | `firestore.rules` | 39 | A legacy email address (`alio••••@gmail.com`) was hardcoded in database rules and exported in `src/lib/storeDb.ts`. | Medium | Needs Follow-Up | Removed `ADMIN_EMAIL` from client JS and legacy email from rules; configured `/admins/{uid}` plus owner email (`raza••••@gmail.com`). Publish `firestore.rules` in Firebase Console. |
| Spreadsheet Export Safety | `src/components/AdminDashboard.tsx` | 349 | Customer names, phone numbers, and tracking IDs were exported directly to CSV without escaping leading formula characters. | Medium | Fixed | Escaped CSV values starting with `=`, `+`, `-`, `@`, `\t`, or `\r` with a leading apostrophe before quoting. |
| Request Rate Limits | `firestore.rules` | 370 | Customers could flood `/orders` and `/customerAddresses` without cooldown limits. | Medium | Needs Follow-Up | Enforced 15-second order and 5-second address cooldowns via `lastOrderAt` and `lastAddressAt` on `/users/{uid}` in atomic checkout/address writes; enable App Check in Firebase Console. |
| Contact Form Protection | `src/components/BrandPages.tsx` | 64 | Public Contact Us form lacked bot filtering and silently discarded submitted inquiries in local component state. | Medium | Fixed | Added hidden honeypot field, 5-second submission cooldown, math human check, and working WhatsApp Concierge / email delivery links. |
| Privacy Policy & Terms | `src/components/BrandPages.tsx` | 81 | Storefront collected customer addresses and emails without linked Privacy Policy or Terms of Service pages. | Medium | Fixed | Added Privacy Policy and Terms of Service pages and linked them from `Footer.tsx`, `AuthModal.tsx`, and `CheckoutPage.tsx`. |
| Account & Data Deletion | `src/components/AccountPage.tsx` | 1184 | Customers had no self-service option to delete their account, profile, saved addresses, or personal order details. | Medium | Needs Follow-Up | Added `deleteCustomerAccountAndData` in `src/lib/storeDb.ts`, a two-step React confirmation panel in Settings, and owner deletion rules in `firestore.rules` (awaiting Console publish). |
| PII in Error Payloads | `src/lib/firebase.ts` | 80 | `handleFirestoreError` included raw user email addresses and provider emails in logged/thrown error JSON. | Low | Fixed | Redacted `email` and `providerInfo[].email` from error payloads while keeping diagnostic error metadata. |
| Exposed Draft & Spec Files | Workspace Root | — | Leftover `DRAFT_firestore.rules`, `security_spec.md`, unused images, and chat uploads shipped or were reachable in dev builds. | Low | Fixed | Deleted `DRAFT_firestore.rules`, `security_spec.md`, unused legacy images, and `/public/assets/aistudio/` attachments; added `AUDIT.md` to `.gitignore`. |
| Duplicate Config & Dead Code | `package.json` | — | Unused server/AI packages (`express`, `dotenv`, `@google/genai`), `GEMINI_API_KEY`, and duplicate rules existed alongside active code. | Low | Fixed | Removed unused dependencies, unused env placeholder, and duplicate files cleanly. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Public Config Separation | `firebase-applet-config.json` | Stores only public Firebase Web SDK configuration; zero private backend keys or service account secrets exist in source files. |
| Google Authentication & Sessions | `src/lib/firebase.ts` | Authenticates users through Firebase Auth Google Sign-In popups with server-verified ID tokens and `email_verified == true` checks in Firestore Rules. |
| Privilege Escalation Guard | `firestore.rules` | Strictly allowlists customer-writable fields on `/users/{userId}` and denies client writes to `/admins/{adminId}`. |
| Parameterized Database Queries | `src/lib/storeDb.ts` | Uses Firebase SDK `doc()`, `where()`, and input length clamping rather than raw string query construction. |
| Atomic Order Writes | `src/lib/storeDb.ts` | Wraps order, order items, tracking events, inventory updates, and cooldown timestamps in a single Firestore `writeBatch`. |
| Restricted Admin Image Uploads | `src/components/AdminProductModal.tsx` | Re-encodes uploaded images client-side via Canvas (`< 280 KB`) and validates image URL/data URI patterns server-side, blocking SVG/HTML. |

## PoC Verification

### Tampered Order Price & Zero-Delivery Bypass

#### Summary
| Field | Value |
|---|---|
| Issue Type | Client-Controlled Order Pricing & Shipping Fee |
| Impact | Critical |
| Affected File | `firestore.rules:318-368` |
| Test Scenario | A signed-in user crafts a direct Firestore `writeBatch` creating an `/orderItems` doc with `unitPriceAed: 0.01` for a AED 289.99 playpen and an `/orders` doc with `deliveryFeeAed: 0` and `totalAed: 0.01`. |

#### How It Was Fixed
Persisted per-size prices (`sizePricesAed`) on Firestore `products` and store delivery thresholds on `storeSettings/default`, then added `hasValidOrderItemPrice`, `hasValidOrderTotals`, and `hasValidOrderDeliveryFee` in `firestore.rules` to verify every submitted price and fee against stored catalog documents.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Direct write creates `/orderItems/{id}` with `unitPriceAed: 0.01` and `/orders/{orderId}` with `deliveryFeeAed: 0`. | Enters Firestore Security Rules evaluation |
| 2 | `hasValidOrderItemPrice` at `firestore.rules:318-333` reads `/products/{productId}` and checks `math.abs(item.unitPriceAed - expectedPrice) <= 0.02`. | `0.01` vs `289.99` fails price equality check |
| 3 | `hasValidOrderDeliveryFee` at `firestore.rules:355-368` checks `/storeSettings/default` threshold (`750`) and rejects `deliveryFeeAed: 0`. | Both writes fail and atomic batch aborts (`PERMISSION_DENIED`) |

#### Conclusion
**Fix Verified** - Tampered order prices or zeroed delivery fees cannot pass `firestore.rules` once the updated rules are published and catalog pricing is synced.

---

### Unlinked Inventory Depletion Without Purchase

#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Ownership & Transaction Binding on Stock Updates |
| Impact | High |
| Affected File | `firestore.rules:464-489` |
| Test Scenario | Any verified signed-in user submits a standalone `updateDoc` on `/inventory/{id}` reducing `stockQty` from `25` to `0` and raising `reservedQty` by `25` without placing an order. |

#### How It Was Fixed
Updated the non-admin `allow update` rule on `/inventory/{inventoryId}` to require a `lastOrderId` pointing to a newly created order owned by the authenticated user in the exact same write batch, with stock conservation (`1 <= delta <= order.itemCount`).

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Standalone `updateDoc` on `/inventory/{id}` arrives without a batched `/orders/{lastOrderId}` creation. | Enters `/inventory/{inventoryId}` update rule |
| 2 | Rule at `firestore.rules:474-478` checks `!exists(/orders/$(lastOrderId)) && existsAfter(/orders/$(lastOrderId))`. | `existsAfter` evaluates false (no order created in batch) |
| 3 | Final result | **Handled Safely (`PERMISSION_DENIED`)** |

#### Conclusion
**Fix Verified** - Customers can no longer mark store inventory out of stock outside an authentic checkout batch.

---

### CSV Formula Injection in Admin Order Exports

#### Summary
| Field | Value |
|---|---|
| Issue Type | Spreadsheet Formula Injection |
| Impact | Medium |
| Affected File | `src/components/AdminDashboard.tsx:349-396` |
| Test Scenario | A buyer sets their checkout full name to `=HYPERLINK("https://example.com","Click")` and an admin clicks **Export CSV** in `AdminDashboard.tsx`. |

#### How It Was Fixed
Updated `handleExportCsv` to sanitize every exported field by checking for leading `=`, `+`, `-`, `@`, `\t`, or `\r` characters and prepending `'` before CSV quoting.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Order record containing `customerName: '=HYPERLINK(...)'` is passed to `csvCell()` inside `handleExportCsv` (`src/components/AdminDashboard.tsx:357`). | Value enters CSV cell formatter |
| 2 | Pattern `/^[=+\-@\t\r]/` matches the leading `=`, producing `"'=HYPERLINK(...)"`. | Prefix neutralizes formula execution in Excel/Sheets |
| 3 | Final result | **Handled Safely** |

#### Conclusion
**Fix Verified** - Exported order spreadsheets render formula-prefixed customer inputs strictly as plain text.

---

### Vulnerable Transitive gRPC Package in Lockfile

#### Summary
| Field | Value |
|---|---|
| Issue Type | Outdated Transitive Dependency Advisories |
| Impact | High |
| Affected File | `package.json:29` |
| Test Scenario | Running `bun audit` against `bun.lock` flagged `@grpc/grpc-js@1.9.16` (`GHSA-m9gg-hp2v-232j` and `GHSA-f596-whhp-79r4`). |

#### How It Was Fixed
Added `"overrides": { "@grpc/grpc-js": "^1.13.7" }` in `package.json`, removed unused packages, and refreshed `bun.lock`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Package manager resolves `@grpc/grpc-js` under `@firebase/firestore` during dependency install. | Override applies `^1.13.7` |
| 2 | `bun audit` inspects all 344 resolved packages in `bun.lock`. | 0 advisories reported (exit code `0`) |
| 3 | Final result | **Handled Safely** |

#### Conclusion
**Fix Verified** - `bun audit` passes cleanly with zero known dependency vulnerabilities.
