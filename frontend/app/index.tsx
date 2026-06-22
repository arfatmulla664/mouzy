import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, ScrollView, FlatList, TouchableOpacity,
  Image, Modal, StyleSheet, Dimensions, Pressable, ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useLanguage } from '../context/LanguageContext';
import { CATEGORIES, MENU_ITEMS, MenuItem } from '../data/menuData';

const { width: SW } = Dimensions.get('window');
const CARD_W = (SW - 36) / 2;

const C = {
  green:    '#1B5E20',
  greenMid: '#2E7D32',
  greenLt:  '#388E3C',
  yellow:   '#FFD700',
  yellowDk: '#F9A825',
  cream:    '#FDFBF7',
  white:    '#FFFFFF',
  textDark: '#0A240D',
  textMuted:'#4B6B50',
  border:   '#E8E5DF',
  overlay:  'rgba(0,0,0,0.55)',
};

export default function MenuScreen() {
  const { isArabic, toggleLanguage } = useLanguage();
  const [activeCat, setActiveCat] = useState('all');
  const [selected, setSelected]   = useState<MenuItem | null>(null);
  const [showQR, setShowQR]       = useState(false);
  const [qrError, setQrError]     = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [loading, setLoading]     = useState(true);
  const insets = useSafeAreaInsets();
  const router  = useRouter();
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL ?? '';

  useEffect(() => {
    (async () => {
      try {
        const res  = await fetch(`${BACKEND_URL}/api/menu-items`);
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) setMenuItems(data as MenuItem[]);
      } catch { /* use static fallback */ }
      finally { setLoading(false); }
    })();
  }, []);

  const handleLogoTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
    tapTimerRef.current = setTimeout(() => { tapCountRef.current = 0; }, 3000);
    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      if (tapTimerRef.current) clearTimeout(tapTimerRef.current);
      router.push('/admin');
    }
  };

  const appUrl = process.env.EXPO_PUBLIC_BACKEND_URL ?? 'https://banana-milk-shop.preview.emergentagent.com';
  const qrSrc  = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&bgcolor=ffffff&color=1B5E20&data=${encodeURIComponent(appUrl)}`;

  const items = activeCat === 'all' ? menuItems : menuItems.filter(i => i.categoryId === activeCat);
  const t = (en: string, ar: string) => (isArabic ? ar : en);

  return (
    <View style={s.root}>
      {/* ── Header ─────────────────────────────────────── */}
      <View style={[s.header, { paddingTop: insets.top + 6 }]}>
        <TouchableOpacity testID="qr-btn" onPress={() => setShowQR(true)} style={s.hBtn}>
          <Text style={s.hIcon}>⬛</Text>
          <Text style={s.hBtnLabel}>{t('QR', 'QR')}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={s.logoWrap} onPress={handleLogoTap} testID="logo-tap" activeOpacity={1}>
          <Text style={s.logoMain}>🍌 MOUZY</Text>
          <Text style={s.logoSub}>{t('Banana Avil Milk', 'بنانا أويل ميلك')}</Text>
        </TouchableOpacity>

        <TouchableOpacity testID="lang-toggle" onPress={toggleLanguage} style={s.langBtn}>
          <Text style={s.langTxt}>{isArabic ? 'EN' : 'عربي'}</Text>
        </TouchableOpacity>
      </View>

      {/* ── Category Chips ─────────────────────────────── */}
      <View style={s.chipBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.chipContent}
        >
          {CATEGORIES.map(cat => {
            const active = activeCat === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                testID={`cat-chip-${cat.id}`}
                onPress={() => setActiveCat(cat.id)}
                style={[s.chip, active && s.chipOn]}
              >
                <Text style={[s.chipTxt, active && s.chipTxtOn]}>
                  {cat.emoji} {isArabic ? cat.nameAr : cat.nameEn}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* ── Menu Grid ──────────────────────────────────── */}
      <FlatList
        testID="menu-list"
        numColumns={2}
        data={items}
        keyExtractor={i => (i as any)._id || i.id || i.nameEn}
        columnWrapperStyle={s.row}
        contentContainerStyle={{ paddingHorizontal: 12, paddingBottom: insets.bottom + 72 }}
        ListHeaderComponent={<HeroBanner isArabic={isArabic} t={t} />}
        renderItem={({ item }) => <MenuCard item={item} isArabic={isArabic} onPress={() => setSelected(item)} />}
        showsVerticalScrollIndicator={false}
      />

      {/* ── Bottom Order Banner ────────────────────────── */}
      <View style={[s.orderBar, { paddingBottom: insets.bottom + 6 }]}>
        <Text style={s.orderTxt} testID="order-banner">
          🛒  Order at Cash Counter  |  اطلب من الكاشير
        </Text>
        <Text style={s.orderTxtSub}>Additional 15% VAT on bill  •  يُضاف 15% ضريبة</Text>
      </View>

      {/* ── Item Detail Sheet ──────────────────────────── */}
      <Modal
        visible={!!selected}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        <View style={s.modalWrap}>
          <Pressable style={s.dimOverlay} onPress={() => setSelected(null)} />
          {selected && (
            <View style={[s.sheet, { paddingBottom: insets.bottom + 20 }]}>
              <Image source={{ uri: selected.image }} style={s.sheetImg} resizeMode="cover" />
              <LinearGradient colors={['transparent', 'rgba(0,0,0,0.7)']} style={s.sheetImgGrad} />

              {/* Price tag */}
              <View style={s.sheetPrice}>
                <Text style={s.sheetPriceTxt}>SR {selected.priceSmall}</Text>
              </View>

              {/* Close */}
              <TouchableOpacity testID="close-sheet" style={s.closeBtn} onPress={() => setSelected(null)}>
                <Text style={s.closeTxt}>✕</Text>
              </TouchableOpacity>

              {/* Badge */}
              {selected.badge && (
                <View style={s.sheetBadge}>
                  <Text style={s.sheetBadgeTxt}>
                    {selected.badge === 'sugar-free' ? '🌿 Sugar Free' : selected.badge === 'popular' ? '🔥 Popular' : '✨ New'}
                  </Text>
                </View>
              )}

              <ScrollView style={s.sheetBody} showsVerticalScrollIndicator={false}>
                <Text style={[s.sheetName, isArabic && s.rtl]}>
                  {isArabic ? selected.nameAr : selected.nameEn}
                </Text>
                <Text style={[s.sheetNameSub, isArabic && s.rtl]}>
                  {isArabic ? selected.nameEn : selected.nameAr}
                </Text>
                <Text style={[s.sheetDesc, isArabic && s.rtl]}>
                  {isArabic ? selected.descAr : selected.descEn}
                </Text>

                {/* Size / Price */}
                <View style={s.sizeRow}>
                  <View style={s.sizeBox}>
                    <Text style={s.sizeLbl}>{t('Small', 'صغير')}</Text>
                    <Text style={s.sizePrc}>SR {selected.priceSmall}</Text>
                  </View>
                  <View style={s.sizeDivider} />
                  <View style={s.sizeBox}>
                    <Text style={s.sizeLbl}>{t('Large', 'كبير')}</Text>
                    <Text style={s.sizePrc}>SR {selected.priceLarge}</Text>
                  </View>
                </View>

                <View style={s.orderNote}>
                  <Text style={s.orderNoteTxt}>
                    🛒 {t('Order at Cash Counter', 'اطلب من الكاشير')}
                  </Text>
                </View>
              </ScrollView>
            </View>
          )}
        </View>
      </Modal>

      {/* ── QR Code Modal ──────────────────────────────── */}
      <Modal
        visible={showQR}
        transparent
        animationType="fade"
        onRequestClose={() => setShowQR(false)}
      >
        <View style={s.modalWrap}>
          <Pressable style={s.dimOverlay} onPress={() => setShowQR(false)} />
          <View style={s.qrCard}>
            <TouchableOpacity testID="close-qr" style={s.closeBtn} onPress={() => setShowQR(false)}>
              <Text style={s.closeTxt}>✕</Text>
            </TouchableOpacity>
            <Text style={s.qrLogo}>🍌 MOUZY</Text>
            <Text style={s.qrSubtitle}>
              {t('Scan to view our full menu', 'امسح للاطلاع على قائمتنا الكاملة')}
            </Text>
            <View style={s.qrImgWrap}>
              {qrError ? (
                <View style={s.qrFallback}>
                  <Text style={s.qrFallbackIcon}>⬛</Text>
                  <Text style={s.qrFallbackTxt}>Scan the URL below</Text>
                  <Text style={s.qrFallbackAr}>امسح الرابط أدناه</Text>
                </View>
              ) : (
                <Image
                  source={{ uri: qrSrc }}
                  style={s.qrImg}
                  resizeMode="contain"
                  onError={() => setQrError(true)}
                />
              )}
            </View>
            <Text style={s.qrUrl} numberOfLines={1}>{appUrl}</Text>
            <Text style={s.qrNote}>
              {t('Banana Avil Milk • Since 1985', 'بنانا أويل ميلك • منذ 1985')}
            </Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ── Hero Banner ───────────────────────────────────────────────────
function HeroBanner({ isArabic, t }: { isArabic: boolean; t: (en: string, ar: string) => string }) {
  return (
    <LinearGradient
      colors={[C.green, C.greenMid, C.greenLt, '#558B2F']}
      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
      style={hs.container}
    >
      <View style={hs.textSide}>
        <View style={hs.isoBadge}>
          <Text style={hs.isoTxt}>ISO 22000:2018 ✓</Text>
        </View>
        <Text style={hs.brandEn}>MOUZY</Text>
        <Text style={hs.brandAr}>موزي</Text>
        <Text style={hs.tagline}>{t('Banana Avil Milk', 'بنانا أويل ميلك')}</Text>
        <Text style={hs.slogan}>"{t('Flavouring the Hunger', 'نكهة الجوع')}"</Text>
        <Text style={hs.since}>{t('Since 1985 • Saudi Arabia', 'منذ 1985 • المملكة العربية السعودية')}</Text>
      </View>

      <View style={hs.imgSide}>
        <Image
          source={{ uri: 'https://mouzy.in/storage/menu/items/kAnXczsH78yG5kC8QIcgfrTW87hlniRsjwI4b8av.png' }}
          style={hs.heroImg}
          resizeMode="contain"
        />
        <Image
          source={{ uri: 'https://mouzy.in/storage/menu/items/rENw6HRUTm9kDjsthBwlyyLrLqur7YBqdNRNddRn.png' }}
          style={hs.heroImg2}
          resizeMode="contain"
        />
      </View>

      {/* Bottom wave */}
      <View style={hs.wave} />
    </LinearGradient>
  );
}

// ── Menu Card ─────────────────────────────────────────────────────
function MenuCard({ item, isArabic, onPress }: { item: MenuItem; isArabic: boolean; onPress: () => void }) {
  return (
    <TouchableOpacity testID={`card-${item.id}`} style={cs.card} onPress={onPress} activeOpacity={0.88}>
      <Image source={{ uri: item.image }} style={cs.img} resizeMode="cover" />
      <LinearGradient colors={['transparent', 'rgba(10,36,13,0.82)']} style={cs.grad} />

      {/* Price pill */}
      <View style={cs.pricePill}>
        <Text style={cs.priceFrom}>from</Text>
        <Text style={cs.price}>SR {item.priceSmall}</Text>
      </View>

      {/* Badge */}
      {item.badge && (
        <View style={[cs.badge, item.badge === 'sugar-free' && cs.badgeGreen]}>
          <Text style={cs.badgeTxt}>
            {item.badge === 'sugar-free' ? '🌿' : item.badge === 'popular' ? '🔥' : '✨'}
          </Text>
        </View>
      )}

      {/* Name */}
      <View style={cs.nameWrap}>
        <Text style={cs.nameMain} numberOfLines={1}>
          {isArabic ? item.nameAr : item.nameEn}
        </Text>
        <Text style={cs.nameSub} numberOfLines={1}>
          {isArabic ? item.nameEn : item.nameAr}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// ── Styles ────────────────────────────────────────────────────────
const s = StyleSheet.create({
  root:        { flex: 1, backgroundColor: C.cream },

  // Header
  header:      { backgroundColor: C.green, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 14 },
  hBtn:        { alignItems: 'center', minWidth: 44 },
  hIcon:       { fontSize: 18, color: C.yellow },
  hBtnLabel:   { fontSize: 9, color: C.yellow, fontWeight: '600', marginTop: 2 },
  logoWrap:    { alignItems: 'center', flex: 1 },
  logoMain:    { fontSize: 20, fontWeight: '800', color: C.yellow, letterSpacing: 2 },
  logoSub:     { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 1 },
  langBtn:     { backgroundColor: C.yellow, paddingHorizontal: 14, paddingVertical: 7, borderRadius: 20, minWidth: 56, alignItems: 'center' },
  langTxt:     { color: C.green, fontWeight: '800', fontSize: 13 },

  // Chips
  chipBar:     { backgroundColor: C.white, borderBottomWidth: 1, borderColor: C.border },
  chipContent: { paddingHorizontal: 12, paddingVertical: 10, gap: 8, flexDirection: 'row' },
  chip:        { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: C.cream, borderWidth: 1, borderColor: C.border, flexShrink: 0 },
  chipOn:      { backgroundColor: C.green, borderColor: C.green },
  chipTxt:     { fontSize: 13, color: C.textDark, fontWeight: '500' },
  chipTxtOn:   { color: C.yellow, fontWeight: '700' },

  // List
  row:         { gap: 12, marginBottom: 12 },

  // Order Banner
  orderBar:    { backgroundColor: C.green, paddingTop: 10, paddingBottom: 6, paddingHorizontal: 16 },
  orderTxt:    { color: C.yellow, fontSize: 13, fontWeight: '700', textAlign: 'center', marginBottom: 2 },
  orderTxtSub: { color: 'rgba(255,215,0,0.7)', fontSize: 10, textAlign: 'center' },

  // Modal
  modalWrap:   { flex: 1, justifyContent: 'flex-end' },
  dimOverlay:  { ...StyleSheet.absoluteFillObject, backgroundColor: C.overlay },

  // Bottom Sheet
  sheet:       { backgroundColor: C.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, overflow: 'hidden', maxHeight: '88%' },
  sheetImg:    { width: '100%', height: 260 },
  sheetImgGrad:{ position: 'absolute', top: 0, left: 0, right: 0, height: 260 },
  sheetPrice:  { position: 'absolute', top: 16, left: 16, backgroundColor: C.yellow, paddingHorizontal: 14, paddingVertical: 6, borderRadius: 20 },
  sheetPriceTxt:{ color: C.textDark, fontWeight: '800', fontSize: 15 },
  sheetBadge:  { position: 'absolute', top: 16, right: 60, backgroundColor: C.green, paddingHorizontal: 12, paddingVertical: 5, borderRadius: 16 },
  sheetBadgeTxt:{ color: C.white, fontSize: 12, fontWeight: '600' },
  closeBtn:    { position: 'absolute', top: 14, right: 14, backgroundColor: 'rgba(0,0,0,0.55)', width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', zIndex: 10 },
  closeTxt:    { color: C.white, fontSize: 15, fontWeight: '700' },
  sheetBody:   { paddingHorizontal: 20, paddingTop: 16 },
  sheetName:   { fontSize: 24, fontWeight: '800', color: C.textDark, marginBottom: 2 },
  sheetNameSub:{ fontSize: 15, color: C.textMuted, marginBottom: 12 },
  sheetDesc:   { fontSize: 14, color: C.textMuted, lineHeight: 22, marginBottom: 20 },
  rtl:         { textAlign: 'right', writingDirection: 'rtl' },

  sizeRow:     { flexDirection: 'row', backgroundColor: C.cream, borderRadius: 16, padding: 16, marginBottom: 16 },
  sizeBox:     { flex: 1, alignItems: 'center' },
  sizeDivider: { width: 1, backgroundColor: C.border },
  sizeLbl:     { fontSize: 12, color: C.textMuted, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  sizePrc:     { fontSize: 22, fontWeight: '800', color: C.green },

  orderNote:   { backgroundColor: C.green, borderRadius: 14, padding: 14, marginBottom: 8, alignItems: 'center' },
  orderNoteTxt:{ color: C.yellow, fontWeight: '700', fontSize: 14 },

  // QR
  qrCard:      { backgroundColor: C.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, alignItems: 'center', padding: 32, paddingTop: 40, position: 'relative' },
  qrLogo:      { fontSize: 26, fontWeight: '800', color: C.green, letterSpacing: 2, marginBottom: 6 },
  qrSubtitle:  { fontSize: 14, color: C.textMuted, marginBottom: 24, textAlign: 'center' },
  qrImgWrap:   { backgroundColor: C.white, padding: 12, borderRadius: 20, borderWidth: 3, borderColor: C.green, marginBottom: 16 },
  qrImg:       { width: 220, height: 220 },
  qrFallback:  { width: 220, height: 220, alignItems: 'center', justifyContent: 'center', backgroundColor: '#f5f5f5', borderRadius: 12 },
  qrFallbackIcon:{ fontSize: 48, marginBottom: 12 },
  qrFallbackTxt: { fontSize: 14, color: C.green, fontWeight: '600', textAlign: 'center' },
  qrFallbackAr:  { fontSize: 13, color: C.textMuted, marginTop: 4, textAlign: 'center' },
  qrUrl:       { fontSize: 11, color: C.textMuted, marginBottom: 8, textAlign: 'center' },
  qrNote:      { fontSize: 13, color: C.green, fontWeight: '600', textAlign: 'center' },
});

const hs = StyleSheet.create({
  container:  { width: '100%', minHeight: 200, flexDirection: 'row', padding: 20, paddingVertical: 28, marginBottom: 8, overflow: 'hidden' },
  textSide:   { flex: 1, justifyContent: 'center' },
  isoBadge:   { backgroundColor: 'rgba(255,215,0,0.2)', borderWidth: 1, borderColor: C.yellow, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start', marginBottom: 8 },
  isoTxt:     { color: C.yellow, fontSize: 9, fontWeight: '700', letterSpacing: 0.5 },
  brandEn:    { fontSize: 34, fontWeight: '900', color: C.yellow, letterSpacing: 3 },
  brandAr:    { fontSize: 20, fontWeight: '700', color: 'rgba(255,255,255,0.85)', marginTop: -4 },
  tagline:    { fontSize: 13, color: C.white, marginTop: 6, fontWeight: '600' },
  slogan:     { fontSize: 11, color: 'rgba(255,255,255,0.75)', marginTop: 4, fontStyle: 'italic' },
  since:      { fontSize: 10, color: 'rgba(255,215,0,0.7)', marginTop: 8 },
  imgSide:    { width: 110, alignItems: 'center', justifyContent: 'flex-end' },
  heroImg:    { width: 80, height: 130, position: 'absolute', right: 0, bottom: 0 },
  heroImg2:   { width: 64, height: 110, position: 'absolute', right: 64, bottom: 0, opacity: 0.75 },
  wave:       { position: 'absolute', bottom: 0, left: 0, right: 0, height: 16, backgroundColor: C.cream, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
});

const cs = StyleSheet.create({
  card:     { width: CARD_W, borderRadius: 20, overflow: 'hidden', backgroundColor: C.white, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 5 },
  img:      { width: '100%', height: CARD_W * 1.3 },
  grad:     { position: 'absolute', bottom: 0, left: 0, right: 0, height: CARD_W * 0.7 },
  pricePill:{ position: 'absolute', top: 10, right: 10, backgroundColor: C.yellow, borderRadius: 14, paddingHorizontal: 10, paddingVertical: 4, alignItems: 'center' },
  priceFrom:{ fontSize: 8, color: C.textDark, fontWeight: '600', lineHeight: 10 },
  price:    { fontSize: 13, color: C.textDark, fontWeight: '800' },
  badge:    { position: 'absolute', top: 10, left: 10, backgroundColor: C.yellow, borderRadius: 12, width: 26, height: 26, alignItems: 'center', justifyContent: 'center' },
  badgeGreen:{ backgroundColor: C.greenLt },
  badgeTxt: { fontSize: 13 },
  nameWrap: { position: 'absolute', bottom: 0, left: 0, right: 0, padding: 10 },
  nameMain: { fontSize: 14, fontWeight: '800', color: C.white },
  nameSub:  { fontSize: 10, color: 'rgba(255,215,0,0.9)', marginTop: 1 },
});
