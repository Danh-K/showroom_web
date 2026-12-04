'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import BookingForm from '@/components/BookingForm';
import { BUSINESS_INFO } from '@/lib/business';
import { formatVND } from '@/lib/format';
import { SEED_BRANCHES, SEED_CARS } from '@/lib/seed-data';
import type { Branch, Car } from '@/types';

interface ChatMessage {
  id: string;
  role: 'bot' | 'user';
  text: string;
  links?: { label: string; href: string }[];
}

const QUICK_PROMPTS = [
  'Xe dưới 700 triệu?',
  'Tư vấn SUV gia đình',
  'Xe chạy dịch vụ tiết kiệm',
  'Đặt lịch lái thử',
];

function buildBotReply(query: string, cars: Car[]): { text: string; links?: { label: string; href: string }[] } {
  const q = query.toLowerCase();

  if (q.includes('lái thử') || q.includes('đặt lịch') || q.includes('bảo dưỡng')) {
    return {
      text: `Bạn có thể đặt lịch lái thử tại showroom ${BUSINESS_INFO.showroomAddress}. Nhấn nút bên dưới để chọn mẫu xe và ngày hẹn.`,
      links: [{ label: 'Đến trang Đặt lịch lái thử', href: '/lai-thu' }],
    };
  }

  if (q.includes('lăn bánh') || q.includes('trả góp') || q.includes('vay')) {
    return {
      text: `${BUSINESS_INFO.brandName} hỗ trợ tư vấn trả góp và giá lăn bánh. Liên hệ hotline kinh doanh để nhận thông tin chi tiết.`,
      links: [{ label: 'Xem danh sách mẫu xe', href: '/mau-xe' }],
    };
  }

  if (q.includes('dịch vụ') || q.includes('chạy grab') || q.includes('tiết kiệm')) {
    const serviceCars = cars.filter((c) => c.usageType === 'service');
    const list = (serviceCars.length > 0 ? serviceCars : cars.slice(0, 3))
      .slice(0, 3)
      .map((c) => `• ${c.name} (${formatVND(c.price)})`)
      .join('\n');
    return {
      text: `Các mẫu xe tối ưu chi phí vận hành cho dịch vụ hiện có:\n${list}`,
      links: [
        { label: 'So sánh thông số xe', href: '/so-sanh-xe' },
        { label: 'Xem tất cả xe', href: '/mau-xe' },
      ],
    };
  }

  if (q.includes('suv') || q.includes('7 chỗ') || q.includes('gia đình')) {
    const suvs = cars.filter((c) => c.category === 'SUV');
    const list = (suvs.length > 0 ? suvs : cars)
      .slice(0, 3)
      .map((c) => `• ${c.name} — ${c.specs.seats} chỗ (${formatVND(c.price)})`)
      .join('\n');
    return {
      text: `Gợi ý các dòng SUV nổi bật cho gia đình tại showroom:\n${list}`,
      links: (suvs.length > 0 ? suvs : cars).slice(0, 2).map((c) => ({
        label: `Chi tiết ${c.name}`,
        href: `/mau-xe/${c.slug}`,
      })),
    };
  }

  if (q.includes('700') || q.includes('rẻ') || q.includes('dưới') || q.includes('ngân sách')) {
    const affordable = cars.filter((c) => c.price <= 750_000_000);
    if (affordable.length > 0) {
      const list = affordable
        .slice(0, 3)
        .map((c) => `• ${c.name} (${formatVND(c.price)})`)
        .join('\n');
      return {
        text: `Trong tầm giá dưới 750 triệu, bạn có thể tham khảo:\n${list}`,
        links: affordable.slice(0, 2).map((c) => ({
          label: c.name,
          href: `/mau-xe/${c.slug}`,
        })),
      };
    }
  }

  if (q.includes('sedan') || q.includes('bán tải') || q.includes('hatchback')) {
    const matched = cars.filter((c) => q.includes(c.category.toLowerCase()));
    if (matched.length > 0) {
      const list = matched
        .slice(0, 3)
        .map((c) => `• ${c.name} — ${formatVND(c.price)}`)
        .join('\n');
      return {
        text: `Các mẫu ${matched[0].category} đang phân phối chính hãng:\n${list}`,
        links: matched.slice(0, 2).map((c) => ({
          label: `Xem ${c.name}`,
          href: `/mau-xe/${c.slug}`,
        })),
      };
    }
  }

  const featured = cars.slice(0, 3).map((c) => `• ${c.name} (${formatVND(c.price)})`).join('\n');
  return {
    text: `Tôi là trợ lý tư vấn của ${BUSINESS_INFO.brandName}. Showroom đang phân phối các dòng xe VinFast:\n${featured}\n\nBạn muốn tìm theo tầm giá, phân khúc hay đặt lịch lái thử?`,
    links: [
      { label: 'Khám phá bảng giá xe', href: '/mau-xe' },
      { label: 'So sánh xe', href: '/so-sanh-xe' },
    ],
  };
}

export default function FloatingActions() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [cars, setCars] = useState<Car[]>(SEED_CARS);
  const [branches, setBranches] = useState<Branch[]>(SEED_BRANCHES);
  const [dataLoaded, setDataLoaded] = useState(false);

  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      text: `Xin chào! Tôi là trợ lý tư vấn của ${BUSINESS_INFO.brandName}. Bạn cần tư vấn dòng xe, giá lăn bánh hay đặt lịch lái thử?`,
    },
  ]);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if ((!bookingOpen && !chatOpen) || dataLoaded) return;
    let active = true;
    Promise.all([fetch('/api/cars'), fetch('/api/branches')])
      .then(async ([carsRes, branchesRes]) => {
        if (!active) return;
        if (carsRes.ok) {
          const data = (await carsRes.json()) as { cars?: Car[] };
          if (data.cars && data.cars.length > 0) setCars(data.cars);
        }
        if (branchesRes.ok) {
          const data = (await branchesRes.json()) as { branches?: Branch[] };
          if (data.branches && data.branches.length > 0) setBranches(data.branches);
        }
        setDataLoaded(true);
      })
      .catch(() => {
        // Keep seed fallback silently
      });
    return () => {
      active = false;
    };
  }, [bookingOpen, chatOpen, dataLoaded]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, chatOpen]);

  const sendChatMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const reply = buildBotReply(trimmed, cars);
    const botMsg: ChatMessage = {
      id: `bot-${Date.now() + 1}`,
      role: 'bot',
      text: reply.text,
      links: reply.links,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setChatInput('');
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendChatMessage(chatInput);
  };

  return (
    <>
      {/* Cụm 3 nút nổi cố định góc phải màn hình */}
      <div className="fixed bottom-5 right-4 sm:right-6 z-50 flex flex-col items-end gap-2.5">
        {/* Popup Chatbot AI tư vấn */}
        {chatOpen && (
          <div
            role="dialog"
            aria-label="Chatbot AI tư vấn xe"
            className="w-[calc(100vw-2rem)] sm:w-[370px] max-h-[75vh] bg-white rounded-2xl border border-[#E4E4E7] shadow-[0_24px_56px_-12px_rgba(10,10,10,0.28),0_4px_12px_rgba(10,10,10,0.08)] flex flex-col overflow-hidden mb-1"
          >
            <div className="bg-[#0A0A0A] text-white px-4 py-3.5 flex items-center justify-between border-b border-zinc-800">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-white text-[#0A0A0A] flex items-center justify-center text-xs font-extrabold shadow-inner">
                  AI
                </span>
                <div>
                  <div className="text-sm font-bold leading-tight">Trợ Lý Tư Vấn AI</div>
                  <div className="text-[11px] text-zinc-400">VinFast OTC Hóc Môn • Trực tuyến</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="Đóng Chatbot AI"
                className="w-7 h-7 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 flex items-center justify-center transition"
              >
                ✕
              </button>
            </div>

            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#F8F9FA] max-h-[340px]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm whitespace-pre-line leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#0A0A0A] text-white rounded-br-sm shadow-[0_4px_12px_rgba(10,10,10,0.18)]'
                        : 'bg-white text-[#18181B] border border-[#E4E4E7] rounded-bl-sm shadow-[0_2px_8px_rgba(10,10,10,0.06)]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.links && msg.links.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                      {msg.links.map((link) => (
                        <Link
                          key={`${msg.id}-${link.href}`}
                          href={link.href}
                          onClick={() => setChatOpen(false)}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-[#D4D4D8] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] shadow-sm transition"
                        >
                          {link.label} →
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="px-3 pt-2 pb-1.5 bg-white border-t border-[#E4E4E7] flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendChatMessage(prompt)}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#F4F4F5] hover:bg-[#0A0A0A] text-[#18181B] hover:text-white border border-[#E4E4E7] transition"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleChatSubmit}
              className="p-3 bg-white border-t border-[#E4E4E7] flex items-center gap-2"
            >
              <input
                type="text"
                placeholder="Nhập câu hỏi của bạn..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="input-3d flex-1 px-3 py-2 text-xs sm:text-sm"
              />
              <button type="submit" className="btn-primary px-3.5 py-2 text-xs sm:text-sm shrink-0">
                Gửi
              </button>
            </form>
          </div>
        )}

        {/* 1. Nút Đặt lịch lái thử */}
        <button
          type="button"
          onClick={() => {
            setChatOpen(false);
            setBookingOpen(true);
          }}
          aria-label="Đặt lịch lái thử nhanh"
          className="group flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-[#0A0A0A] text-white border border-zinc-800 shadow-[0_10px_24px_-4px_rgba(10,10,10,0.42),inset_0_1px_0_rgba(255,255,255,0.2)] hover:-translate-y-0.5 hover:bg-[#18181B] hover:shadow-[0_16px_30px_-6px_rgba(10,10,10,0.52)] transition-all duration-200"
        >
          <span className="w-7 h-7 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center shrink-0">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
          </span>
          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
            Đặt lịch lái thử
          </span>
        </button>

        <a
          href={BUSINESS_INFO.salesPhoneTel}
          aria-label={`Gọi ${BUSINESS_INFO.salesPhone}`}
          className="group flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-white text-[#0A0A0A] border border-[#D4D4D8] shadow-[0_10px_24px_-6px_rgba(10,10,10,0.22),inset_0_1px_0_#ffffff] hover:-translate-y-0.5 hover:border-[#0A0A0A] hover:shadow-[0_14px_28px_-6px_rgba(10,10,10,0.28)] transition-all duration-200"
        >
          <span className="w-7 h-7 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center text-sm shrink-0">
            ☎
          </span>
          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
            Gọi {BUSINESS_INFO.salesPhone}
          </span>
        </a>

        {/* 2. Nút Chat Zalo */}
        <a
          href={BUSINESS_INFO.zaloUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat Zalo tư vấn viên"
          className="group flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full bg-white text-[#0A0A0A] border border-[#D4D4D8] shadow-[0_10px_24px_-6px_rgba(10,10,10,0.22),inset_0_1px_0_#ffffff] hover:-translate-y-0.5 hover:border-[#0A0A0A] hover:shadow-[0_14px_28px_-6px_rgba(10,10,10,0.28)] transition-all duration-200"
        >
          <span className="w-7 h-7 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center text-[10px] font-extrabold tracking-tight shrink-0">
            Zalo
          </span>
          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
            Chat Zalo OA
          </span>
        </a>

        {/* 3. Nút Chatbot AI tư vấn */}
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          aria-label="Mở Chatbot AI tư vấn"
          className={`group flex items-center gap-2.5 pl-3.5 pr-4 py-2.5 rounded-full border transition-all duration-200 hover:-translate-y-0.5 ${
            chatOpen
              ? 'bg-[#18181B] text-white border-[#0A0A0A] shadow-[0_14px_28px_-6px_rgba(10,10,10,0.45)]'
              : 'bg-white text-[#0A0A0A] border-[#D4D4D8] shadow-[0_10px_24px_-6px_rgba(10,10,10,0.22),inset_0_1px_0_#ffffff] hover:border-[#0A0A0A]'
          }`}
        >
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
              chatOpen ? 'bg-white text-[#0A0A0A]' : 'bg-[#0A0A0A] text-white'
            }`}
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </span>
          <span className="text-xs sm:text-sm font-semibold whitespace-nowrap">
            Chatbot AI tư vấn
          </span>
        </button>
      </div>

      {/* Popup Đặt lịch lái thử nhanh */}
      {bookingOpen && (
        <div
          className="fixed inset-0 z-[1100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setBookingOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Đặt lịch lái thử nhanh"
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl border border-[#E4E4E7] shadow-[0_28px_60px_-12px_rgba(0,0,0,0.45)] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#E4E4E7]">
              <div>
                <h2 className="text-lg font-extrabold text-[#0A0A0A]">
                  Đặt Lịch Lái Thử Nhanh
                </h2>
                <p className="text-xs text-zinc-500">
                  Hoặc{' '}
                  <Link
                    href="/lai-thu"
                    onClick={() => setBookingOpen(false)}
                    className="underline font-semibold text-[#0A0A0A]"
                  >
                    mở trang đặt lịch đầy đủ (/lai-thu)
                  </Link>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                aria-label="Đóng popup đặt lịch"
                className="w-8 h-8 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white flex items-center justify-center font-bold transition"
              >
                ✕
              </button>
            </div>

            <BookingForm
              cars={cars}
              branches={branches}
              defaultType="test-drive"
              title="Thông tin lịch hẹn lái thử"
            />
          </div>
        </div>
      )}
    </>
  );
}
