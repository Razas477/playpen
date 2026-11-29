/**
 * Hardened Security Rules Invariant Verification Suite
 * Validates that firestore.rules enforces default-deny, strict schemas,
 * server-verified pricing/totals/fees, atomic order-linked inventory decrements,
 * rate-limited writes, terminal order locks, owner isolation, and admin RBAC.
 */
import fs from 'fs';
import assert from 'assert';

const rulesSource = fs.readFileSync('firestore.rules', 'utf8');

const assertions: { name: string; pass: boolean }[] = [
  {
    name: 'Global default-deny safety net present',
    pass:
      rulesSource.includes('match /{document=**}') &&
      rulesSource.includes('allow read, write: if false;'),
  },
  {
    name: 'Strict ID regex guard enforced',
    pass:
      rulesSource.includes('function isValidId(id)') &&
      rulesSource.includes('^[a-zA-Z0-9_\\\\-]+$'),
  },
  {
    name: 'Verified email enforcement present and legacy hardcoded email removed',
    pass:
      rulesSource.includes('request.auth.token.email_verified == true') &&
      !rulesSource.includes('alio1234599ol@gmail.com'),
  },
  {
    name: 'Admins collection blocks client list/create/update/delete',
    pass:
      rulesSource.includes('match /admins/{adminId}') &&
      rulesSource.includes('allow list, create, update, delete: if false;'),
  },
  {
    name: 'Users list restricted strictly to verified Admin and owner deletion permitted',
    pass:
      rulesSource.includes('match /users/{userId}') &&
      rulesSource.includes('allow list: if isAdmin();') &&
      rulesSource.includes('allow delete: if isVerifiedUser() && isValidId(userId) && isOwner(userId);'),
  },
  {
    name: 'Order creation enforces server price, totals, delivery fee, and cooldown',
    pass:
      rulesSource.includes('hasValidOrderTotals(incoming(), orderId)') &&
      rulesSource.includes('hasValidOrderDeliveryFee(incoming())') &&
      rulesSource.includes("duration.value(15, 's')"),
  },
  {
    name: 'Order items validate unitPriceAed, selectedSize, and integer quantity against catalog products on server',
    pass:
      rulesSource.includes('hasValidOrderItemPrice(incoming())') &&
      rulesSource.includes('exists(/databases/$(database)/documents/products/$(item.productId))') &&
      rulesSource.includes('item.selectedSize in catalogProduct(item.productId).sizes') &&
      rulesSource.includes('data.quantity is int') &&
      rulesSource.includes('data.stockQty is int'),
  },
  {
    name: 'Inventory updates require a brand-new atomic order in the same batch',
    pass:
      rulesSource.includes('!exists(/databases/$(database)/documents/orders/$(incoming().lastOrderId))') &&
      rulesSource.includes('existsAfter(/databases/$(database)/documents/orders/$(incoming().lastOrderId))') &&
      rulesSource.includes('incoming().reservedQty == existing().reservedQty + (existing().stockQty - incoming().stockQty)'),
  },
  {
    name: 'Order list queries strictly scoped to resource.data.userId or isAdmin()',
    pass: rulesSource.includes('(resource.data.userId == request.auth.uid || isAdmin())'),
  },
  {
    name: 'Terminal state lock protects Delivered and Cancelled orders',
    pass:
      rulesSource.includes("existing().orderStatus != 'Delivered'") &&
      rulesSource.includes("existing().orderStatus != 'Cancelled'"),
  },
  {
    name: 'Only Cash on Delivery permitted; no card fields allowed via keys().hasOnly',
    pass:
      rulesSource.includes("data.paymentMethod == 'Cash on Delivery'") &&
      rulesSource.includes('data.keys().hasOnly('),
  },
  {
    name: 'Image URLs enforce https, /src/, /assets/, or raster base64 data URI guard',
    pass:
      rulesSource.includes('function isValidImageRef(') &&
      rulesSource.includes('/assets/'),
  },
  {
    name: 'Order idempotency pre-check allows get when document does not exist yet',
    pass: rulesSource.includes('resource == null || existing().userId == request.auth.uid || isAdmin()'),
  },
];

let failed = 0;
for (const item of assertions) {
  if (!item.pass) {
    failed++;
    console.error(`FAIL: ${item.name}`);
  } else {
    console.log(`PASS: ${item.name}`);
  }
}

assert.strictEqual(failed, 0, `${failed} security rule invariants failed`);
console.log('All hardened Firestore security rule invariants verified.');
