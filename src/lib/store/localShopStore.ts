import { useEffect, useState } from "react";
import { DEMO_STUDENTS, DemoPublicStudentRecord } from "@/data/demoStudents";
import {
  OfferRow,
  OrderRow,
  OrderStatus,
  PointsTransactionRow,
  ProfileRow,
} from "@/types/database";

const MEMBERS_KEY = "ssx_local_members_v1";
const TRANSACTIONS_KEY = "ssx_local_points_tx_v1";
const OFFERS_KEY = "ssx_local_offers_v1";
const ORDERS_KEY = "ssx_local_orders_v1";
const STORE_EVENT = "ssx-local-store-updated";

export interface LocalMemberRecord extends ProfileRow {
  id: string;
  membership_id: string;
  full_name: string;
  college_name: string;
  village: string;
  mobile: string;
  membership_type: "MEMBERSHIP";
  points: number;
  status: "APPROVED" | "HIDDEN";
  published: boolean;
  created_at: string;
}

export interface LocalOfferRecord extends OfferRow {
  id: string;
  title: string;
  badge: string;
  category: "STUDENT_OFFER" | "REWARD";
  description: string;
  image_url?: string;
  active: boolean;
  created_at: string;
}

export interface LocalOrderRecord extends OrderRow {
  id: string;
  order_code: string;
  student_name: string;
  college_name: string;
  mobile_number: string;
  service_type: string;
  pages_count: number;
  print_color: "bw" | "colour";
  print_side: "single" | "double";
  binding_required: boolean;
  delivery_method: "pickup" | "delivery";
  instructions: string;
  order_status: OrderStatus;
  created_at: string;
}

const DEFAULT_MEMBERS: LocalMemberRecord[] = DEMO_STUDENTS.map((s) => ({
  id: s.studentId,
  membership_id: s.studentId,
  full_name: s.studentName,
  college_name: "Thiruvarur / Tamil Nadu",
  village: "Tamil Nadu",
  mobile: "",
  membership_type: "MEMBERSHIP",
  points: s.points,
  status: s.status,
  published: s.published,
  created_at: new Date().toISOString(),
}));

const DEFAULT_OFFERS: LocalOfferRecord[] = [
  {
    id: "offer-1",
    title: "Xerox & Study Notes Savings",
    badge: "Member Priority",
    category: "STUDENT_OFFER",
    description:
      "Save on everyday lecture notes, question banks, and bulk study photocopies in ₹.",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "offer-2",
    title: "Project, Record & Thesis Printing",
    badge: "Print & Binding",
    category: "STUDENT_OFFER",
    description:
      "Colour printing, black & white printing, spiral binding, and lamination tailored for semester submissions.",
    active: true,
    created_at: new Date().toISOString(),
  },
  {
    id: "offer-3",
    title: "Points & Leaderboard Rewards",
    badge: "Loyalty Points",
    category: "REWARD",
    description:
      "Earn loyalty points on verified shop bills and unlock free Xerox pages & binding discounts.",
    active: true,
    created_at: new Date().toISOString(),
  },
];

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event(STORE_EVENT));
}

export function getLocalMembers(): LocalMemberRecord[] {
  return readJson<LocalMemberRecord[]>(MEMBERS_KEY, DEFAULT_MEMBERS);
}

export function getLocalTransactions(): PointsTransactionRow[] {
  return readJson<PointsTransactionRow[]>(TRANSACTIONS_KEY, []);
}

export function getLocalOffers(): LocalOfferRecord[] {
  return readJson<LocalOfferRecord[]>(OFFERS_KEY, DEFAULT_OFFERS);
}

export function getLocalOrders(): LocalOrderRecord[] {
  return readJson<LocalOrderRecord[]>(ORDERS_KEY, []);
}

export function toPublicStudentRecords(
  members: LocalMemberRecord[]
): DemoPublicStudentRecord[] {
  return members.map((m) => ({
    studentId: m.membership_id,
    studentName: m.full_name,
    membershipType: "MEMBERSHIP",
    points: m.points,
    status: m.status,
    published: m.published,
  }));
}

export function addLocalMember(input: {
  fullName: string;
  collegeName: string;
  village: string;
  mobile?: string;
  initialPoints: number;
  published: boolean;
}): LocalMemberRecord {
  const members = getLocalMembers();
  const nextNum =
    members.reduce((max, m) => {
      const match = m.membership_id.match(/(\d+)$/);
      const num = match ? Number(match[1]) : 0;
      return Math.max(max, num);
    }, 0) + 1;

  const membershipId = `SSX-MEM-${String(nextNum).padStart(4, "0")}`;
  const initialPts = Math.max(0, Math.trunc(input.initialPoints || 0));

  const newMember: LocalMemberRecord = {
    id: membershipId,
    membership_id: membershipId,
    full_name: input.fullName.trim(),
    college_name: input.collegeName.trim() || "Tamil Nadu",
    village: input.village.trim() || "Tamil Nadu",
    mobile: input.mobile?.trim() ?? "",
    membership_type: "MEMBERSHIP",
    points: initialPts,
    status: input.published ? "APPROVED" : "HIDDEN",
    published: input.published,
    created_at: new Date().toISOString(),
  };

  writeJson(MEMBERS_KEY, [newMember, ...members]);

  if (initialPts > 0) {
    const txs = getLocalTransactions();
    const tx: PointsTransactionRow = {
      id: `tx-${Date.now()}`,
      student_id: newMember.membership_id,
      student_name: newMember.full_name,
      delta: initialPts,
      points_change: initialPts,
      previous_balance: 0,
      new_balance: initialPts,
      reason: "Initial Opening Points",
      notes: "Added when creating member",
      created_at: new Date().toISOString(),
    };
    writeJson(TRANSACTIONS_KEY, [tx, ...txs]);
  }

  return newMember;
}

export function toggleLocalMemberPublish(memberId: string) {
  const members = getLocalMembers();
  const updated = members.map((m) => {
    if (m.id !== memberId) return m;
    const nextPublished = !m.published;
    return {
      ...m,
      published: nextPublished,
      status: nextPublished ? ("APPROVED" as const) : ("HIDDEN" as const),
    };
  });
  writeJson(MEMBERS_KEY, updated);
}

export function deleteLocalMember(memberId: string) {
  const members = getLocalMembers();
  writeJson(
    MEMBERS_KEY,
    members.filter((m) => m.id !== memberId)
  );
}

export function adjustLocalMemberPoints(params: {
  memberId: string;
  delta: number;
  reason: string;
  notes?: string;
}) {
  const members = getLocalMembers();
  const target = members.find((m) => m.id === params.memberId);
  if (!target) {
    throw new Error("Member not found.");
  }

  const prev = target.points;
  const next = prev + params.delta;
  if (next < 0) {
    throw new Error("Points balance cannot become negative.");
  }

  const updated = members.map((m) =>
    m.id === params.memberId ? { ...m, points: next } : m
  );
  writeJson(MEMBERS_KEY, updated);

  const txs = getLocalTransactions();
  const newTx: PointsTransactionRow = {
    id: `tx-${Date.now()}`,
    student_id: target.membership_id,
    student_name: target.full_name,
    delta: params.delta,
    points_change: params.delta,
    previous_balance: prev,
    new_balance: next,
    reason: params.reason.trim(),
    notes: params.notes?.trim() || "—",
    created_at: new Date().toISOString(),
  };
  writeJson(TRANSACTIONS_KEY, [newTx, ...txs]);
}

export function addLocalOffer(input: {
  title: string;
  badge: string;
  category: "STUDENT_OFFER" | "REWARD";
  description: string;
  imageUrl?: string;
  active: boolean;
}): LocalOfferRecord {
  const offers = getLocalOffers();
  const nextOffer: LocalOfferRecord = {
    id: `offer-${Date.now()}`,
    title: input.title.trim(),
    badge: input.badge.trim() || "Member Offer",
    category: input.category,
    description: input.description.trim(),
    image_url: input.imageUrl,
    active: input.active,
    created_at: new Date().toISOString(),
  };
  writeJson(OFFERS_KEY, [nextOffer, ...offers]);
  return nextOffer;
}

export function toggleLocalOfferActive(offerId: string) {
  const offers = getLocalOffers();
  writeJson(
    OFFERS_KEY,
    offers.map((o) => (o.id === offerId ? { ...o, active: !o.active } : o))
  );
}

export function deleteLocalOffer(offerId: string) {
  const offers = getLocalOffers();
  writeJson(
    OFFERS_KEY,
    offers.filter((o) => o.id !== offerId)
  );
}

export function addLocalOrder(input: {
  studentName: string;
  collegeName: string;
  mobileNumber: string;
  serviceType: string;
  pagesCount: number;
  printColor: "bw" | "colour";
  printSide: "single" | "double";
  bindingRequired: boolean;
  deliveryMethod: "pickup" | "delivery";
  instructions: string;
}): LocalOrderRecord {
  const orders = getLocalOrders();
  const code = `SSX-ORD-${String(orders.length + 1).padStart(4, "0")}`;
  const order: LocalOrderRecord = {
    id: `ord-${Date.now()}`,
    order_code: code,
    student_name: input.studentName.trim(),
    college_name: input.collegeName.trim(),
    mobile_number: input.mobileNumber.trim(),
    service_type: input.serviceType,
    pages_count: input.pagesCount,
    print_color: input.printColor,
    print_side: input.printSide,
    binding_required: input.bindingRequired,
    delivery_method: input.deliveryMethod,
    instructions: input.instructions.trim(),
    order_status: "NEW",
    created_at: new Date().toISOString(),
  };
  writeJson(ORDERS_KEY, [order, ...orders]);
  return order;
}

export function updateLocalOrderStatus(orderId: string, status: OrderStatus) {
  const orders = getLocalOrders();
  writeJson(
    ORDERS_KEY,
    orders.map((o) => (o.id === orderId ? { ...o, order_status: status } : o))
  );
}

export function deleteLocalOrder(orderId: string) {
  const orders = getLocalOrders();
  writeJson(
    ORDERS_KEY,
    orders.filter((o) => o.id !== orderId)
  );
}

export function useLocalShopStore() {
  const [members, setMembers] = useState<LocalMemberRecord[]>(() => getLocalMembers());
  const [transactions, setTransactions] = useState<PointsTransactionRow[]>(() =>
    getLocalTransactions()
  );
  const [offers, setOffers] = useState<LocalOfferRecord[]>(() => getLocalOffers());
  const [orders, setOrders] = useState<LocalOrderRecord[]>(() => getLocalOrders());

  useEffect(() => {
    const sync = () => {
      setMembers(getLocalMembers());
      setTransactions(getLocalTransactions());
      setOffers(getLocalOffers());
      setOrders(getLocalOrders());
    };
    window.addEventListener(STORE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(STORE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  return { members, transactions, offers, orders };
}
