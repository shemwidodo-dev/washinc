import * as orderService from "../services/order.services.js";
import { ORDER_STATUSES } from "../constants/orderStatus.js";

function validateCreateOrder(body) {
  const { pickupAddress, pickupNotes, items } = body;

  if (
    typeof pickupAddress !== "string" ||
    pickupAddress.trim() === "" ||
    pickupAddress.length > 300
  ) {
    return "Pickup address is required (max 300 characters)";
  }

  if (pickupNotes != null) {
    if (
      typeof pickupNotes !== "string" ||
      pickupNotes.trim() === "" ||
      pickupNotes.length > 300
    ) {
      return "pickupNotes must be a non-empty string up to 300 characters";
    }
  }

  if (!Array.isArray(items)) {
    return "Items is not Array";
  }

  if (items.length > 20 || items.length === 0) {
    return "Items is missing";
  }
  for (const item of items) {
    if (typeof item !== "object" || item === null) {
      return "Item is not object";
    }
    if (!Number.isInteger(item.serviceId) || item.serviceId <= 0) {
      return "Service ID is missing";
    }
    if (
      typeof item.itemDesc !== "string" ||
      item.itemDesc.trim() === "" ||
      item.itemDesc.length > 100
    ) {
      return "Item desc is required (max 100 characters)";
    }
    if (item.addonId != null) {
      if (!Number.isInteger(item.addonId) || item.addonId <= 0) {
        return "Addon ID must be a positive integer";
      }
    }
  }
  return null;
}

export async function createOrder(req, res, next) {
  try {
    const body = req.body ?? {};
    const userId = req.user.id;
    const { pickupAddress, pickupNotes, items } = body;

    const error = validateCreateOrder(body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const result = await orderService.createOrder(
      userId,
      pickupAddress.trim(),
      pickupNotes?.trim() ?? null,
      items,
    );

    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getTracking(req, res, next) {
  try {
    const trackingCode = req.params.trackingCode.trim().toUpperCase();
    const regex = /^WSH-\d{8}-[A-Z0-9]{6}$/;
    if (!regex.test(trackingCode))
      return res.status(400).json({ message: "Invalid tracking code format" });

    const result = await orderService.getTracking(trackingCode);

    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function updateOrderStatus(req, res, next) {
  try {
    const body = req.body ?? {};
    const orderId = Number(req.params.id);

    if (!Number.isInteger(orderId) || orderId <= 0)
      return res.status(400).json({ message: "Invalid type of ID" });

    const { newStatus, note } = body;

    if (!ORDER_STATUSES.includes(newStatus)) {
      return res.status(400).json({
        message: `newStatus must be one of: ${ORDER_STATUSES.join(", ")}`,
      });
    }

    if (note != null && (typeof note !== "string" || note.length > 300)) {
      return res.status(400).json({
        message: "note must be a string up to 300 characters",
      });
    }

    const changedBy = req.user.id;

    const result = await orderService.updateOrderStatus(
      orderId,
      newStatus,
      note,
      changedBy,
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getMyOrders(req, res, next) {
  try {
    const query = req.query ?? {};
    const limit = query.limit === undefined ? 10 : Number(query.limit);
    if (limit > 50)
      return res.status(400).json({ message: "Limit must be 50 or less" });
    const page = query.page === undefined ? 1 : Number(query.page);
    if (!Number.isInteger(limit) || limit <= 0)
      return res.status(400).json({ message: "Invalid type of limit" });
    if (!Number.isInteger(page) || page <= 0 || page > 10000)
      return res.status(400).json({ message: "Invalid type of page" });
    const userId = req.user.id;
    const result = await orderService.getUserOrders(userId, limit, page);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

function isValidDate(s) {
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

export async function getStaffOrders(req, res, next) {
  try {
    const query = req.query ?? {};
    const status = query.status === undefined ? "" : query.status;
    if (status && !ORDER_STATUSES.includes(query.status))
      return res.status(400).json({
        message: `Status must be one of: ${ORDER_STATUSES.join(", ")}`,
      });
    const search = query.search === undefined ? "" : query.search;
    if (typeof search !== "string")
      return res.status(400).json({ message: "Search is not string" });
    if (search.length > 100)
      return res
        .status(400)
        .json({ message: "Search must be 100 character or less" });
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    const dateFrom = query.dateFrom === undefined ? "" : query.dateFrom;
    if (dateFrom && !regex.test(dateFrom))
      return res.status(400).json({ message: "Date From format is wrong" });
    if (dateFrom && !isValidDate(dateFrom))
      return res.status(400).json({ message: "Date From is not real" });
    const dateTo = query.dateTo === undefined ? "" : query.dateTo;
    if (dateTo && !regex.test(dateTo))
      return res.status(400).json({ message: "Date To format is wrong" });
    if (dateTo && !isValidDate(dateTo))
      return res.status(400).json({ message: "Date To is not real" });
    if (dateFrom && dateTo && dateFrom > dateTo)
      return res.status(400).json({ message: "Date From pass Date To" });
    const limit = query.limit === undefined ? 10 : Number(query.limit);
    if (limit > 50)
      return res.status(400).json({ message: "Limit must be 50 or less" });
    const page = query.page === undefined ? 1 : Number(query.page);
    if (!Number.isInteger(limit) || limit <= 0)
      return res.status(400).json({ message: "Invalid type of limit" });
    if (!Number.isInteger(page) || page <= 0 || page > 10000)
      return res.status(400).json({ message: "Invalid type of page" });

    const filters = {
      status: status,
      search: search.trim(),
      dateFrom: dateFrom,
      dateTo: dateTo,
    };
    const role = req.user.role;
    const result = await orderService.getStaffOrders(
      filters,
      page,
      limit,
      role,
    );
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getOrderDetail(req, res, next) {
  try {
    const orderId = Number(req.params.id);
    if (!Number.isInteger(orderId) || orderId <= 0) {
      return res.status(400).json({ message: "Invalid order ID" });
    }
    const userId = req.user.id;
    const role = req.user.role;
    const result = await orderService.getOrderDetail(orderId, userId, role);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}

export async function getSalesReport(req, res, next) {
  try {
    const query = req.query ?? {};
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    let dateFrom = query.dateFrom === undefined ? "" : query.dateFrom;
    if (dateFrom && !regex.test(dateFrom))
      return res.status(400).json({ message: "Date From format is wrong" });
    if (dateFrom && !isValidDate(dateFrom))
      return res.status(400).json({ message: "Date From is not real" });
    let dateTo = query.dateTo === undefined ? "" : query.dateTo;
    if (dateTo && !regex.test(dateTo))
      return res.status(400).json({ message: "Date To format is wrong" });
    if (dateTo && !isValidDate(dateTo))
      return res.status(400).json({ message: "Date To is not real" });
    if (dateFrom && dateTo && dateFrom > dateTo)
      return res.status(400).json({ message: "Date From pass Date To" });
    if (!dateFrom && !dateTo) {
      const now = Date.now();
      const thirtyDaysInMs = 30 * 24 * 60 * 60 * 1000;
      const pgDateFormatter = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "Asia/Jakarta",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });

      dateFrom = pgDateFormatter.format(now - thirtyDaysInMs);
      dateTo = pgDateFormatter.format(now);
    } else if (!dateFrom || !dateTo) {
      return res.status(400).json({ message: "Invalid Date" });
    }
    let selisih =
      (new Date(`${dateTo}T00:00:00Z`) - new Date(`${dateFrom}T00:00:00Z`)) /
      86400000;
    if (selisih > 366) {
      return res
        .status(400)
        .json({ message: "Can't generate report over 1 year" });
    }
    const result = await orderService.getSalesReport(dateFrom, dateTo);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
}
