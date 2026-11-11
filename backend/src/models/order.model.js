import { query } from "../db/index.js";

export async function insertOrder(
  client,
  userId,
  pickupAddress,
  pickupNotes,
  totalPrice,
  trackingSuffix,
) {
  const { rows } = await client.query(
    "INSERT INTO orders (user_id, pickup_address, pickup_notes, total_price, tracking_code) VALUES ($1, $2, $3, $4, 'WSH-'|| to_char(now() AT TIME ZONE 'Asia/Jakarta', 'YYYYMMDD') || '-' || $5) RETURNING id, tracking_code, status, total_price, created_at",
    [userId, pickupAddress, pickupNotes, totalPrice, trackingSuffix],
  );
  return rows[0];
}

export async function insertItem(
  client,
  orderId,
  serviceId,
  itemDesc,
  price,
  addonServiceId,
  addonPrice,
) {
  await client.query(
    "INSERT INTO order_items (order_id, service_id, item_desc, price, addon_service_id, addon_price) VALUES ($1, $2, $3, $4, $5, $6)",
    [orderId, serviceId, itemDesc, price, addonServiceId, addonPrice],
  );
}

export async function insertHistory(client, orderId, status, note, changedBy) {
  await client.query(
    "INSERT INTO order_status_history (order_id, status, note, changed_by) VALUES ($1, $2, $3, $4)",
    [orderId, status, note, changedBy],
  );
}

export async function findByTrackingCode(trackingCode) {
  const { rows } = await query(
    "SELECT id, tracking_code, status, total_price, created_at FROM orders WHERE tracking_code = $1",
    [trackingCode],
  );

  if (!rows[0]) return null;

  return rows.map((r) => ({
    id: Number(r.id),
    trackingCode: r.tracking_code,
    status: r.status,
    totalPrice: Number(r.total_price),
    createdAt: r.created_at,
  }))[0];
}

export async function findItemsByOrderId(orderId) {
  const { rows } = await query(
    "SELECT s1.name as service, oi.item_desc, oi.price, s2.name as addon_service, oi.addon_price FROM order_items oi JOIN services s1 ON s1.id = oi.service_id LEFT JOIN services s2 ON s2.id = oi.addon_service_id WHERE oi.order_id = $1 ORDER BY oi.id",
    [orderId],
  );

  return rows.map((r) => ({
    service: r.service,
    itemDesc: r.item_desc,
    price: Number(r.price),
    addonService: r.addon_service,
    addonPrice: r.addon_price === null ? null : Number(r.addon_price),
  }));
}

export async function findHistoryByOrderId(orderId) {
  const { rows } = await query(
    "SELECT id, status, note, changed_at FROM order_status_history WHERE order_id = $1 ORDER BY changed_at ASC, id ASC",
    [orderId],
  );

  return rows.map((r) => ({
    id: Number(r.id),
    status: r.status,
    note: r.note,
    changedAt: r.changed_at,
  }));
}

export async function findByIdForUpdate(client, orderId) {
  const { rows } = await client.query(
    "SELECT id, status FROM orders WHERE id=$1 FOR UPDATE",
    [orderId],
  );

  const r = rows[0];
  if (!r) return null;

  return { id: Number(r.id), status: r.status };
}

export async function updateStatus(client, orderId, status) {
  await client.query("UPDATE orders SET status = $1 WHERE id = $2", [
    status,
    orderId,
  ]);
}

export async function findOrderByUserId(userId, limit, offset) {
  const { rows } = await query(
    "SELECT o.id, o.tracking_code, o.status, o.total_price, o.created_at, (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) AS item_count FROM orders o WHERE o.user_id = $1 ORDER BY o.created_at DESC, o.id DESC LIMIT $2 OFFSET $3",
    [userId, limit, offset],
  );
  return rows.map((r) => ({
    id: Number(r.id),
    trackingCode: r.tracking_code,
    status: r.status,
    totalPrice: Number(r.total_price),
    createdAt: r.created_at,
    itemCount: Number(r.item_count),
  }));
}

export async function countOrderByUserId(userId) {
  const { rows } = await query(
    "SELECT COUNT(*) AS total FROM orders WHERE user_id = $1",
    [userId],
  );
  const r = rows[0];
  return Number(r.total);
}

function buildStaffFilters(filters) {
  const conditions = [];
  const params = [];

  if (filters.status) {
    params.push(filters.status);
    conditions.push(`o.status = $${params.length}`);
  }
  if (filters.search) {
    const escaped = filters.search.replace(/[\\%_]/g, "\\$&");
    params.push(`%${escaped}%`);
    conditions.push(
      `(o.tracking_code ILIKE $${params.length} OR u.name ILIKE $${params.length} OR u.phone ILIKE $${params.length})`,
    );
  }
  if (filters.dateFrom) {
    params.push(filters.dateFrom);
    conditions.push(
      `o.created_at >= (($${params.length}::date)::timestamp) AT TIME ZONE 'Asia/Jakarta'`,
    );
  }
  if (filters.dateTo) {
    params.push(filters.dateTo);
    conditions.push(
      `o.created_at < (($${params.length}::date + 1)::timestamp) AT TIME ZONE 'Asia/Jakarta'`,
    );
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  return { where, params };
}

export async function findOrdersForStaff(filters, limit, offset) {
  const { where, params } = buildStaffFilters(filters);
  const limitIdx = params.length + 1;
  const offsetIdx = params.length + 2;
  const { rows } = await query(
    `SELECT o.id, o.tracking_code, o.status, o.total_price, o.created_at, (SELECT COUNT(*) FROM order_items oi WHERE oi.order_id = o.id) AS item_count, u.name as customer_name, u.phone as customer_phone FROM orders o JOIN users u ON u.id = o.user_id ${where} ORDER BY o.created_at DESC, o.id DESC LIMIT $${limitIdx} OFFSET $${offsetIdx}`,
    [...params, limit, offset],
  );
  return rows.map((r) => ({
    id: Number(r.id),
    trackingCode: r.tracking_code,
    status: r.status,
    totalPrice: Number(r.total_price),
    createdAt: r.created_at,
    itemCount: Number(r.item_count),
    customerName: r.customer_name,
    customerPhone: r.customer_phone,
  }));
}

export async function countOrdersForStaff(filters) {
  const { where, params } = buildStaffFilters(filters);
  const { rows } = await query(
    `SELECT COUNT(*) AS total FROM orders o JOIN users u ON u.id = o.user_id ${where}`,
    params,
  );
  const r = rows[0];
  return Number(r.total);
}

export async function findOrderById(orderId) {
  const { rows } = await query(
    "SELECT o.id, o.tracking_code, o.user_id, u.name as customer_name, u.phone as customer_phone, o.pickup_address, o.pickup_notes, o.status, o.total_price, o.created_at FROM orders o JOIN users u ON o.user_id = u.id WHERE o.id = $1",
    [orderId],
  );
  const r = rows[0];
  if (!r) return null;

  return {
    id: Number(r.id),
    trackingCode: r.tracking_code,
    userId: Number(r.user_id),
    customerName: r.customer_name,
    customerPhone: r.customer_phone,
    pickupAddress: r.pickup_address,
    pickupNotes: r.pickup_notes,
    status: r.status,
    totalPrice: Number(r.total_price),
    createdAt: r.created_at,
  };
}
