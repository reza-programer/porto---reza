export type ProjectScreen = {
  src: string;
  label: string;
  mobile: boolean;
};

// Match captions to the files so edits to the gallery order keep the right labels.
const captions: Record<string, string> = {
  'wms-dashboard.webp': 'Dashboard logistik',
  'wms-sales.webp': 'Impor laporan penjualan',
  'wms-shipping.webp': 'Kolom data pengiriman',
  'wms-contracts.webp': 'Tarif kontrak ekspedisi',
  'wms-rates.webp': 'Perbandingan ongkos kirim',
  'wms-carriers.webp': 'Daftar mitra ekspedisi',
  'scm-dashboard.webp': 'Dashboard per wilayah',
  'scm-drafts.webp': 'Draf invoice',
  'scm-forms.webp': 'Formulir pengajuan program',
  'scm-programs.webp': 'Dokumen dan status klaim',
  'scm-approval.webp': 'Riwayat persetujuan',
  'scm-email.webp': 'Riwayat pengiriman invoice',
  'scm-schedule.webp': 'Jadwal pengingat WhatsApp',
  '1786351717546-mr3jy1.png': 'Rooms & suites',
  '1786351397246-mhlshq.png': 'Sign in',
  '1786351680753-q7ycg9.png': 'Home',
  '1786351689058-wp8nel.png': 'Room selection',
  '1786351702834-cd5n3o.png': 'Hotel facilities',
  '1786351710434-stfgxi.png': 'Contact',
  '1786351733250-a0ep92.png': 'Room details',
  '1786351743536-ptn3jp.png': 'Guest information',
  '1786351751327-9ca7am.png': 'Payment',
  '1786351760324-7z6yrc.png': 'Admin dashboard',
  '1786351767658-3or2it.png': 'Revenue report',
  '1786360888915-wynpub.png': 'Product catalogue',
  '1786360852074-0d62yb.png': 'Announcements',
  '1786360865027-qxatqc.png': 'Sign in',
  '1786360888896-9l5z4t.png': 'Calibration services',
  '1786360888902-ymdzw4.png': 'Laboratory services',
  '1786361145332-n718zb.png': 'Building directory',
  '1786361128341-amssmb.png': 'Sign in',
  '1786361145345-ppgbkq.png': 'Meeting room reservations',
  '1786361145372-6lvorh.png': 'Dashboard',
  '1786361145379-uhn83y.png': 'User workspace',
  '1786403691479-qpd3nx.png': 'Product catalogue',
  '1786403769130-tnske8.png': 'Sign in',
  '1786403775379-f6jfqr.png': 'Best sellers',
  '1786403784662-4iemb9.png': 'Checkout',
  '1786403797672-iu7ibf.png': 'Owner · Customer transactions',
  '1786403797695-qicim7.png': 'Product analysis',
  '1786403797725-vb8owg.png': 'Admin · Customer transactions',
  '1786403797743-4ufif5.png': 'Product management',
  '1786403797761-jlku9a.png': 'Admin dashboard',
  '1786403797778-cze6e7.png': 'Transaction history',
  '1786414442249-dyjcgo.png': 'Test scenarios',
  '1786414542314-90352k.png': 'Test priorities',
  '1786414547029-tzl91v.png': 'Execution status',
  '1786414556105-5xoti7.png': 'Test results',
  '1786414562719-91ipdc.png': 'Issue evidence',
  '1786414569102-m2nbjv.png': 'Issue details',
  '1786414576188-h22zco.png': 'Testing notes',
  '1786414582924-u1z0dy.png': 'Test documentation',
  '1786604284235-ny4nng.png': 'Test scenarios',
  '1786604375096-c6jy82.png': 'Test results',
  '1786604380256-73p4w6.png': 'Booking scenarios',
  '1786604384416-box341.png': 'Booking checks',
  '1786604388570-q19yev.png': 'Cancellation scenarios',
  '1786604397519-dgraq6.png': 'Test priorities & status',
};

export function projectScreens(images: string[]): ProjectScreen[] {
  const screens = images.map((src, index) => {
    const file = src.split('/').pop() ?? '';
    const match = file.match(/^(mobile|admin)-(\d+)-([\w-]+)\.\w+$/);
    const mobile = match?.[1] === 'mobile';
    const label = match
      ? [mobile ? 'Mobile' : 'Admin', match[3].replaceAll('-', ' ')].join(' · ')
      : captions[file] ?? `Screen ${index + 1}`;
    return { src, label, mobile };
  });

  // Open the shopping flow on its home screen, retaining every intro and admin view.
  const home = screens.findIndex(screen => screen.src.endsWith('/distro/mobile-03-home.jpg'));
  if (home < 0) return screens;
  const mobile = screens.filter(screen => screen.mobile);
  const first = mobile.indexOf(screens[home]);
  return [...mobile.slice(first), ...mobile.slice(0, first), ...screens.filter(screen => !screen.mobile)];
}
