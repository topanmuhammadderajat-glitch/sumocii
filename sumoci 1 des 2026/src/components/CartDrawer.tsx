import { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Language, MENU_TRANSLATIONS_EN, UI_COPY } from '../data/i18n';
import {
  MENU_ITEMS,
  MenuItem,
  buildWhatsAppUrl,
  formatRupiah,
} from '../data/storeData';
import { ResilientImage } from './ResilientImage';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  lang: Language;
  isOpen: boolean;
  entries: CartEntry[];
  totalItems: number;
  subtotal: number;
  onClose: () => void;
  onAddItem: (item: MenuItem) => void;
  onDecreaseItem: (itemId: string) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  lang,
  isOpen,
  entries,
  totalItems,
  subtotal,
  onClose,
  onAddItem,
  onDecreaseItem,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'antar' | 'ambil'>('antar');
  const [addressOrNote, setAddressOrNote] = useState('');

  if (!isOpen) {
    return null;
  }

  const t = UI_COPY[lang].cart;
  const quickRecommended = MENU_ITEMS.slice(0, 3);

  const getLocalizedItem = (item: MenuItem) => {
    const tr = lang === 'en' ? MENU_TRANSLATIONS_EN[item.id] : undefined;
    return {
      name: tr?.name ?? item.name,
      unitLabel: tr?.unitLabel ?? item.unitLabel,
    };
  };

  const buildOrderMessage = () => {
    const lines = entries.map((entry, index) => {
      const { name } = getLocalizedItem(entry.item);
      return `${index + 1}. ${name} (${entry.quantity}x) = ${formatRupiah(
        entry.item.price * entry.quantity
      )}`;
    });

    const nama = customerName.trim() || '-';
    const metode =
      lang === 'en'
        ? deliveryMethod === 'antar'
          ? 'Pandeglang Local Courier Delivery'
          : 'Self Pickup at Shop'
        : deliveryMethod === 'antar'
          ? 'Antar Kurir Lokal Pandeglang'
          : 'Ambil Langsung di Kedai';
    const catatan = addressOrNote.trim() || '-';

    if (lang === 'en') {
      return [
        'Hello Sumoci Pandeglang, I would like to order:',
        '',
        ...lines,
        '',
        `Total Order: ${formatRupiah(subtotal)}`,
        `Customer Name: ${nama}`,
        `Method: ${metode}`,
        `Address / Notes: ${catatan}`,
      ].join('\n');
    }

    return [
      'Halo Sumoci Pandeglang, saya mau pesan:',
      '',
      ...lines,
      '',
      `Total Pesanan: ${formatRupiah(subtotal)}`,
      `Nama Pemesan: ${nama}`,
      `Metode: ${metode}`,
      `Alamat / Catatan: ${catatan}`,
    ].join('\n');
  };

  const waCheckoutHref = buildWhatsAppUrl(
    entries.length > 0
      ? buildOrderMessage()
      : lang === 'en'
        ? 'Hello Sumoci Pandeglang, I would like to check today’s menu stock.'
        : 'Halo Sumoci Pandeglang, saya mau tanya stok menu hari ini.'
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#241C18]/45 backdrop-blur-xs dark:bg-black/65"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      {/* Overlay klik tutup */}
      <button
        type="button"
        aria-label={t.closeLabel}
        onClick={onClose}
        className="flex-1 cursor-default"
      />

      {/* Panel Laci */}
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#241C18]/15 bg-[#FDF4EF] shadow-2xl transition-colors dark:border-[#FAF3E6]/15 dark:bg-[#1A1411]">
        {/* Header Drawer */}
        <div className="flex items-center justify-between border-b border-[#241C18]/12 px-6 py-5 dark:border-[#FAF3E6]/12">
          <div className="flex items-center gap-2.5">
            <ShoppingBag
              className="h-5 w-5 text-[#E85535] dark:text-[#F07356]"
              aria-hidden="true"
            />
            <h2
              id="cart-drawer-title"
              className="font-display text-lg font-extrabold text-[#241C18] dark:text-[#FAF3E6]"
            >
              {t.title} ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#241C18]/20 text-[#241C18] hover:bg-[#FAF0EA] dark:border-[#FAF3E6]/20 dark:text-[#FAF3E6] dark:hover:bg-[#241C18]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Konten Daftar Pesanan */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {entries.length === 0 ? (
            <div className="py-6">
              <div className="rounded-3xl border border-[#241C18]/12 bg-[#FAF0EA] p-6 text-center dark:border-[#FAF3E6]/12 dark:bg-[#221A16]">
                <p className="font-display text-base font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                  {t.emptyTitle}
                </p>
                <p className="mt-1.5 text-sm text-[#5C4E47] dark:text-[#CFC3B8]">
                  {t.emptyDesc}
                </p>
              </div>

              <div className="mt-5 space-y-3">
                {quickRecommended.map((item) => {
                  const { name } = getLocalizedItem(item);
                  return (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#241C18]/12 bg-white p-3 dark:border-[#FAF3E6]/12 dark:bg-[#241C18]"
                    >
                      <div className="flex items-center gap-3">
                        <ResilientImage
                          src={item.image}
                          alt={name}
                          className="h-12 w-14 shrink-0 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-display text-sm font-bold text-[#241C18] dark:text-[#FAF3E6]">
                            {name}
                          </p>
                          <p className="text-xs font-semibold tabular-nums text-[#E85535] dark:text-[#F07356]">
                            {formatRupiah(item.price)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onAddItem(item)}
                        className="cursor-pointer rounded-full bg-[#E85535] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#D44627]"
                      >
                        {t.addBtn}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map(({ item, quantity }) => {
                const { name, unitLabel } = getLocalizedItem(item);
                return (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#241C18]/12 bg-white p-3.5 dark:border-[#FAF3E6]/12 dark:bg-[#241C18]"
                  >
                    <div className="flex items-start gap-3">
                      <ResilientImage
                        src={item.image}
                        alt={name}
                        className="h-16 w-16 shrink-0 rounded-xl object-cover"
                      />
                      <div>
                        <p className="font-display text-sm font-extrabold text-[#241C18] dark:text-[#FAF3E6]">
                          {name}
                        </p>
                        <p className="mt-0.5 text-xs tabular-nums text-[#5C4E47] dark:text-[#CFC3B8]">
                          {formatRupiah(item.price)} / {unitLabel}
                        </p>

                        <div className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#241C18]/20 bg-[#FAF0EA] p-0.5 dark:border-[#FAF3E6]/15 dark:bg-[#14100E]">
                          <button
                            type="button"
                            onClick={() => onDecreaseItem(item.id)}
                            aria-label={`${lang === 'en' ? 'Decrease' : 'Kurangi'} ${name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-white text-[#241C18] dark:bg-[#241C18] dark:text-[#FAF3E6]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-5 text-center text-xs font-bold tabular-nums text-[#241C18] dark:text-[#FAF3E6]">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onAddItem(item)}
                            aria-label={`${lang === 'en' ? 'Increase' : 'Tambah'} ${name}`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#241C18] text-white dark:bg-[#DCE35B] dark:text-[#241C18]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end justify-between self-stretch">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`${lang === 'en' ? 'Remove' : 'Hapus'} ${name}`}
                        className="cursor-pointer text-[#5C4E47] hover:text-[#E85535] dark:text-[#CFC3B8] dark:hover:text-[#F07356]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <p className="font-display text-sm font-extrabold tabular-nums text-[#241C18] dark:text-[#FAF3E6]">
                        {formatRupiah(item.price * quantity)}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="cursor-pointer text-xs font-semibold text-[#5C4E47] underline underline-offset-4 hover:text-[#E85535] dark:text-[#CFC3B8] dark:hover:text-[#F07356]"
                >
                  {t.clearBtn}
                </button>
              </div>

              {/* Detail Pengiriman untuk Pesan WA */}
              <div className="space-y-3 rounded-2xl border border-[#241C18]/12 bg-[#FAF0EA] p-4 dark:border-[#FAF3E6]/12 dark:bg-[#221A16]">
                <p className="font-display text-xs font-extrabold uppercase tracking-wider text-[#241C18] dark:text-[#FAF3E6]">
                  {t.customerInfoTitle}
                </p>

                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={t.customerNamePlaceholder}
                  aria-label={t.customerNamePlaceholder}
                  className="w-full rounded-xl border border-[#241C18]/15 bg-white px-3.5 py-2 text-sm text-[#241C18] placeholder:text-[#5C4E47]/60 focus:border-[#E85535] focus:outline-none dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6] dark:placeholder:text-[#CFC3B8]/50"
                />

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('antar')}
                    className={`cursor-pointer rounded-full px-3 py-2 text-xs font-bold transition-colors ${
                      deliveryMethod === 'antar'
                        ? 'bg-[#241C18] text-[#FDF4EF] dark:bg-[#DCE35B] dark:text-[#241C18]'
                        : 'border border-[#241C18]/20 bg-white text-[#241C18] dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6]'
                    }`}
                  >
                    {t.deliveryCourier}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('ambil')}
                    className={`cursor-pointer rounded-full px-3 py-2 text-xs font-bold transition-colors ${
                      deliveryMethod === 'ambil'
                        ? 'bg-[#241C18] text-[#FDF4EF] dark:bg-[#DCE35B] dark:text-[#241C18]'
                        : 'border border-[#241C18]/20 bg-white text-[#241C18] dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6]'
                    }`}
                  >
                    {t.deliveryPickup}
                  </button>
                </div>

                <textarea
                  rows={2}
                  value={addressOrNote}
                  onChange={(e) => setAddressOrNote(e.target.value)}
                  placeholder={
                    deliveryMethod === 'antar'
                      ? t.notesCourierPlaceholder
                      : t.notesPickupPlaceholder
                  }
                  aria-label={
                    deliveryMethod === 'antar'
                      ? t.notesCourierPlaceholder
                      : t.notesPickupPlaceholder
                  }
                  className="w-full rounded-xl border border-[#241C18]/15 bg-white px-3.5 py-2 text-sm text-[#241C18] placeholder:text-[#5C4E47]/60 focus:border-[#E85535] focus:outline-none dark:border-[#FAF3E6]/15 dark:bg-[#14100E] dark:text-[#FAF3E6] dark:placeholder:text-[#CFC3B8]/50"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer Drawer: Subtotal + Tombol WhatsApp */}
        <div className="border-t border-[#241C18]/12 bg-[#FAF0EA] px-6 py-5 dark:border-[#FAF3E6]/12 dark:bg-[#14100E]">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-[#5C4E47] dark:text-[#CFC3B8]">
              {t.subtotalLabel}
            </span>
            <span className="font-display text-2xl font-extrabold tabular-nums text-[#241C18] dark:text-[#FAF3E6]">
              {formatRupiah(subtotal)}
            </span>
          </div>
          <p className="mt-1 text-xs text-[#5C4E47] dark:text-[#CFC3B8]">{t.shippingNote}</p>

          <a
            href={waCheckoutHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#E85535] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#D44627]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{entries.length > 0 ? t.sendOrderBtn : t.askStockBtn}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
