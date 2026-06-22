import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, TextInput, Image,
  Modal, ScrollView, StyleSheet, KeyboardAvoidingView, Platform,
  ActivityIndicator, Pressable, Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { CATEGORIES } from '../../data/menuData';

const BACKEND = process.env.EXPO_PUBLIC_BACKEND_URL ?? '';
const TOKEN_KEY = '@mouzy/admin-token';

const C = {
  green: '#1B5E20', greenMid: '#2E7D32', yellow: '#FFD700',
  cream: '#FDFBF7', white: '#FFFFFF', textDark: '#0A240D',
  textMuted: '#4B6B50', border: '#E8E5DF', overlay: 'rgba(0,0,0,0.55)',
  red: '#C62828', redLt: '#FFEBEE',
};

interface Item {
  _id?: string; id?: string;
  categoryId: string; nameEn: string; nameAr: string;
  descEn: string; descAr: string; image: string;
  priceSmall: number; priceLarge: number;
  badge?: string | null; isVisible?: boolean;
}

const EMPTY_FORM: Omit<Item, '_id'|'id'> = {
  categoryId:'fusion', nameEn:'', nameAr:'', descEn:'', descAr:'',
  image:'', priceSmall:0, priceLarge:0, badge:null, isVisible:true,
};

const BADGES = ['none','popular','new','sugar-free'];
const CAT_OPTS = CATEGORIES.filter(c => c.id !== 'all');

export default function AdminPanel() {
  const insets = useSafeAreaInsets();
  const router  = useRouter();

  const [token,    setToken]    = useState<string|null>(null);
  const [password, setPassword] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [loggingIn,setLoggingIn]= useState(false);

  const [items,    setItems]    = useState<Item[]>([]);
  const [loading,  setLoading]  = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Item|null>(null);
  const [form,     setForm]     = useState<Omit<Item,'_id'|'id'>>(EMPTY_FORM);
  const [saving,   setSaving]   = useState(false);
  const [catPicker,setCatPicker]= useState(false);
  const [search,   setSearch]   = useState('');

  // restore saved token
  useEffect(() => {
    AsyncStorage.getItem(TOKEN_KEY).then(t => { if (t) setToken(t); });
  }, []);

  // fetch items once logged in
  useEffect(() => { if (token) fetchItems(); }, [token]);

  const fetchItems = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch(`${BACKEND}/api/menu-items/all`,
        { headers: { 'X-Admin-Token': token } });
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch { setItems([]); }
    finally { setLoading(false); }
  }, [token]);

  // ── Login ──────────────────────────────────────────────────────
  const handleLogin = async () => {
    setLoginErr(''); setLoggingIn(true);
    try {
      const res  = await fetch(`${BACKEND}/api/admin/login`, {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.token) {
        await AsyncStorage.setItem(TOKEN_KEY, data.token);
        setToken(data.token);
      } else { setLoginErr('Wrong password. Try again.'); }
    } catch { setLoginErr('Connection error. Check network.'); }
    finally { setLoggingIn(false); }
  };

  // ── Logout ─────────────────────────────────────────────────────
  const handleLogout = async () => {
    await AsyncStorage.removeItem(TOKEN_KEY);
    setToken(null); setPassword(''); setItems([]);
  };

  // ── Open form ──────────────────────────────────────────────────
  const openAdd = () => { setEditItem(null); setForm(EMPTY_FORM); setShowForm(true); };
  const openEdit = (item: Item) => {
    setEditItem(item);
    setForm({
      categoryId: item.categoryId, nameEn: item.nameEn, nameAr: item.nameAr,
      descEn: item.descEn || '', descAr: item.descAr || '', image: item.image || '',
      priceSmall: item.priceSmall, priceLarge: item.priceLarge,
      badge: item.badge || null, isVisible: item.isVisible !== false,
    });
    setShowForm(true);
  };

  // ── Save item ──────────────────────────────────────────────────
  const handleSave = async () => {
    if (!form.nameEn.trim() || !form.nameAr.trim()) {
      Alert.alert('Missing', 'Name EN and AR are required'); return;
    }
    if (!form.priceSmall || !form.priceLarge) {
      Alert.alert('Missing', 'Prices are required'); return;
    }
    setSaving(true);
    const id = editItem?._id || editItem?.id;
    const url = id ? `${BACKEND}/api/menu-items/${id}` : `${BACKEND}/api/menu-items`;
    try {
      const res = await fetch(url, {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type':'application/json', 'X-Admin-Token': token! },
        body: JSON.stringify({ ...form, badge: form.badge === 'none' ? null : form.badge }),
      });
      if (res.ok) { setShowForm(false); fetchItems(); }
    } catch {}
    finally { setSaving(false); }
  };

  // ── Delete item ────────────────────────────────────────────────
  const handleDelete = (item: Item) => {
    Alert.alert('Delete Item', `Delete "${item.nameEn}"?`,
      [{ text:'Cancel', style:'cancel' },
       { text:'Delete', style:'destructive', onPress: async () => {
         const id = item._id || item.id;
         await fetch(`${BACKEND}/api/menu-items/${id}`,
           { method:'DELETE', headers:{'X-Admin-Token': token!} });
         fetchItems();
       }}]);
  };

  const filtered = items.filter(i =>
    i.nameEn.toLowerCase().includes(search.toLowerCase()) ||
    i.nameAr.includes(search) ||
    i.categoryId.toLowerCase().includes(search.toLowerCase())
  );

  const catLabel = (id: string) => CAT_OPTS.find(c => c.id === id)?.nameEn ?? id;

  // ── Login Screen ───────────────────────────────────────────────
  if (!token) {
    return (
      <View style={[s.root, { paddingTop: insets.top }]}>
        <LinearGradient colors={[C.green, C.greenMid]} style={s.loginHeader}>
          <TouchableOpacity testID="admin-back" onPress={() => router.back()} style={s.backBtn}>
            <Ionicons name="arrow-back" size={22} color={C.yellow} />
          </TouchableOpacity>
          <Text style={s.loginTitle}>🍌 Admin Panel</Text>
          <Text style={s.loginSub}>لوحة الإدارة</Text>
        </LinearGradient>

        <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':'height'} style={s.loginBody}>
          <View style={s.loginCard}>
            <Ionicons name="lock-closed" size={40} color={C.green} style={{ marginBottom: 16 }} />
            <Text style={s.loginLabel}>Admin Password</Text>
            <Text style={s.loginLabelAr}>كلمة مرور المسؤول</Text>
            <TextInput
              testID="admin-password-input"
              style={s.passwordInput}
              placeholder="Enter password"
              placeholderTextColor={C.textMuted}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              onSubmitEditing={handleLogin}
            />
            {loginErr ? <Text style={s.loginErr}>{loginErr}</Text> : null}
            <TouchableOpacity
              testID="admin-login-btn"
              style={[s.loginBtn, loggingIn && s.loginBtnDisabled]}
              onPress={handleLogin}
              disabled={loggingIn}
            >
              {loggingIn
                ? <ActivityIndicator color={C.green} />
                : <Text style={s.loginBtnTxt}>Login  |  تسجيل الدخول</Text>
              }
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </View>
    );
  }

  // ── Admin Dashboard ────────────────────────────────────────────
  return (
    <View style={[s.root, { paddingTop: insets.top }]}>
      {/* Header */}
      <LinearGradient colors={[C.green, C.greenMid]} style={s.dashHeader}>
        <TouchableOpacity testID="admin-back" onPress={() => router.back()} style={s.backBtn}>
          <Ionicons name="arrow-back" size={22} color={C.yellow} />
        </TouchableOpacity>
        <View style={{ flex:1 }}>
          <Text style={s.dashTitle}>Admin Panel</Text>
          <Text style={s.dashCount}>{items.length} items in menu</Text>
        </View>
        <TouchableOpacity testID="admin-logout" onPress={handleLogout} style={s.logoutBtn}>
          <Ionicons name="log-out-outline" size={20} color={C.yellow} />
        </TouchableOpacity>
      </LinearGradient>

      {/* Search */}
      <View style={s.searchRow}>
        <Ionicons name="search" size={16} color={C.textMuted} style={{ marginRight: 8 }} />
        <TextInput
          testID="admin-search"
          style={s.searchInput}
          placeholder="Search items..."
          placeholderTextColor={C.textMuted}
          value={search}
          onChangeText={setSearch}
        />
        {search ? (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Ionicons name="close-circle" size={18} color={C.textMuted} />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Items list */}
      {loading
        ? <ActivityIndicator color={C.green} style={{ flex:1 }} size="large" />
        : (
          <FlatList
            testID="admin-items-list"
            data={filtered}
            keyExtractor={i => i._id || i.id || i.nameEn}
            contentContainerStyle={{ paddingBottom: insets.bottom + 90 }}
            renderItem={({ item }) => (
              <View testID={`admin-item-${item._id}`} style={s.itemRow}>
                <Image source={{ uri: item.image || 'https://via.placeholder.com/50' }}
                  style={s.itemThumb} resizeMode="cover" />
                <View style={s.itemInfo}>
                  <Text style={s.itemName} numberOfLines={1}>{item.nameEn}</Text>
                  <Text style={s.itemNameAr} numberOfLines={1}>{item.nameAr}</Text>
                  <View style={s.itemMeta}>
                    <View style={[s.catBadge, { backgroundColor: catColor(item.categoryId) }]}>
                      <Text style={s.catBadgeTxt}>{catLabel(item.categoryId)}</Text>
                    </View>
                    <Text style={s.itemPrice}>SR {item.priceSmall} / {item.priceLarge}</Text>
                  </View>
                </View>
                <TouchableOpacity testID={`edit-${item._id}`} style={s.actionBtn}
                  onPress={() => openEdit(item)}>
                  <Ionicons name="create-outline" size={20} color={C.green} />
                </TouchableOpacity>
                <TouchableOpacity testID={`delete-${item._id}`} style={s.actionBtn}
                  onPress={() => handleDelete(item)}>
                  <Ionicons name="trash-outline" size={20} color={C.red} />
                </TouchableOpacity>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={s.separator} />}
            ListEmptyComponent={<Text style={s.empty}>No items found.</Text>}
          />
        )
      }

      {/* FAB Add button */}
      <TouchableOpacity
        testID="admin-add-btn"
        style={[s.fab, { bottom: insets.bottom + 20 }]}
        onPress={openAdd}
      >
        <Ionicons name="add" size={28} color={C.green} />
        <Text style={s.fabTxt}>Add Item</Text>
      </TouchableOpacity>

      {/* Add / Edit Modal */}
      <Modal visible={showForm} animationType="slide" transparent onRequestClose={() => setShowForm(false)}>
        <View style={s.modalWrap}>
          <Pressable style={s.dimOverlay} onPress={() => setShowForm(false)} />
          <KeyboardAvoidingView behavior={Platform.OS==='ios'?'padding':'height'}>
            <View style={[s.formSheet, { paddingBottom: insets.bottom + 16 }]}>
              {/* Form header */}
              <View style={s.formHeader}>
                <Text style={s.formTitle}>{editItem ? 'Edit Item' : 'Add New Item'}</Text>
                <TouchableOpacity testID="close-form" onPress={() => setShowForm(false)}>
                  <Ionicons name="close" size={24} color={C.textDark} />
                </TouchableOpacity>
              </View>

              <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 520 }}>
                {/* Category picker */}
                <Text style={s.label}>Category *</Text>
                <TouchableOpacity testID="cat-picker-btn" style={s.pickerBtn}
                  onPress={() => setCatPicker(true)}>
                  <Text style={s.pickerTxt}>
                    {CAT_OPTS.find(c=>c.id===form.categoryId)?.emoji} {catLabel(form.categoryId)}
                  </Text>
                  <Ionicons name="chevron-down" size={16} color={C.textMuted} />
                </TouchableOpacity>

                {/* Names */}
                <Text style={s.label}>Name (English) *</Text>
                <TextInput testID="form-name-en" style={s.input} value={form.nameEn}
                  onChangeText={v => setForm(f=>({...f, nameEn:v}))} placeholder="e.g. Royal Falooda" />

                <Text style={s.label}>Name (Arabic) *</Text>
                <TextInput testID="form-name-ar" style={[s.input, s.rtlInput]} value={form.nameAr}
                  onChangeText={v => setForm(f=>({...f, nameAr:v}))} placeholder="مثال: رويال فالودة" />

                {/* Prices */}
                <View style={s.priceRow}>
                  <View style={{ flex:1 }}>
                    <Text style={s.label}>Price Small (SAR) *</Text>
                    <TextInput testID="form-price-small" style={s.input} keyboardType="numeric"
                      value={form.priceSmall ? String(form.priceSmall) : ''}
                      onChangeText={v => setForm(f=>({...f, priceSmall:parseFloat(v)||0}))} />
                  </View>
                  <View style={{ width:12 }} />
                  <View style={{ flex:1 }}>
                    <Text style={s.label}>Price Large (SAR) *</Text>
                    <TextInput testID="form-price-large" style={s.input} keyboardType="numeric"
                      value={form.priceLarge ? String(form.priceLarge) : ''}
                      onChangeText={v => setForm(f=>({...f, priceLarge:parseFloat(v)||0}))} />
                  </View>
                </View>

                {/* Image URL */}
                <Text style={s.label}>Image URL (optional)</Text>
                <TextInput testID="form-image" style={s.input} value={form.image}
                  onChangeText={v => setForm(f=>({...f, image:v}))}
                  placeholder="https://..." autoCapitalize="none" />

                {/* Badge */}
                <Text style={s.label}>Badge</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{ gap:8, paddingBottom:8 }}>
                  {BADGES.map(b => (
                    <TouchableOpacity key={b} testID={`badge-${b}`}
                      style={[s.badgeChip, form.badge === (b==='none'?null:b) && s.badgeChipOn]}
                      onPress={() => setForm(f=>({...f, badge: b==='none'?null:b}))}>
                      <Text style={[s.badgeChipTxt, form.badge === (b==='none'?null:b) && s.badgeChipTxtOn]}>
                        {b==='popular'?'🔥 ':b==='new'?'✨ ':b==='sugar-free'?'🌿 ':''}{b}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>

                {/* Description (optional) */}
                <Text style={s.label}>Description EN</Text>
                <TextInput style={[s.input, s.textarea]} multiline numberOfLines={2}
                  value={form.descEn} onChangeText={v => setForm(f=>({...f, descEn:v}))}
                  placeholder="Brief English description..." />

                <Text style={s.label}>Description AR</Text>
                <TextInput style={[s.input, s.textarea, s.rtlInput]} multiline numberOfLines={2}
                  value={form.descAr} onChangeText={v => setForm(f=>({...f, descAr:v}))}
                  placeholder="وصف قصير بالعربية..." />
              </ScrollView>

              <TouchableOpacity testID="save-item-btn" style={[s.saveBtn, saving && s.saveBtnOff]}
                onPress={handleSave} disabled={saving}>
                {saving
                  ? <ActivityIndicator color={C.green} />
                  : <Text style={s.saveBtnTxt}>{editItem ? '💾 Save Changes' : '✅ Add to Menu'}</Text>
                }
              </TouchableOpacity>
            </View>
          </KeyboardAvoidingView>
        </View>
      </Modal>

      {/* Category Picker Modal */}
      <Modal visible={catPicker} transparent animationType="fade" onRequestClose={() => setCatPicker(false)}>
        <Pressable style={s.dimOverlay} onPress={() => setCatPicker(false)} />
        <View style={[s.catPickerSheet, { paddingBottom: insets.bottom + 16 }]}>
          <Text style={s.catPickerTitle}>Select Category</Text>
          {CAT_OPTS.map(c => (
            <TouchableOpacity key={c.id} testID={`pick-cat-${c.id}`}
              style={[s.catPickerItem, form.categoryId===c.id && s.catPickerItemOn]}
              onPress={() => { setForm(f=>({...f, categoryId:c.id})); setCatPicker(false); }}>
              <Text style={s.catPickerEmoji}>{c.emoji}</Text>
              <View>
                <Text style={s.catPickerEn}>{c.nameEn}</Text>
                <Text style={s.catPickerAr}>{c.nameAr}</Text>
              </View>
              {form.categoryId===c.id && <Ionicons name="checkmark-circle" size={20} color={C.green} style={{ marginLeft:'auto' }} />}
            </TouchableOpacity>
          ))}
        </View>
      </Modal>
    </View>
  );
}

function catColor(catId: string): string {
  const map: Record<string,string> = {
    fusion:'#E8F5E9', diet:'#F1F8E9', supreme:'#FFF8E1',
    bliss:'#FFF3E0', cream:'#F3E5F5', falooda:'#FCE4EC',
  };
  return map[catId] ?? '#F5F5F5';
}

const s = StyleSheet.create({
  root:       { flex:1, backgroundColor: C.cream },
  // Login
  loginHeader:{ paddingHorizontal:20, paddingVertical:24, alignItems:'center' },
  backBtn:    { position:'absolute', left:16, top:20, padding:8 },
  loginTitle: { fontSize:24, fontWeight:'800', color:C.yellow, letterSpacing:2 },
  loginSub:   { fontSize:13, color:'rgba(255,255,255,0.8)', marginTop:4 },
  loginBody:  { flex:1, justifyContent:'center', paddingHorizontal:24 },
  loginCard:  { backgroundColor:C.white, borderRadius:24, padding:28, alignItems:'center', shadowColor:'#000', shadowOffset:{width:0,height:4}, shadowOpacity:0.08, shadowRadius:12, elevation:6 },
  loginLabel: { fontSize:16, fontWeight:'700', color:C.textDark, alignSelf:'flex-start' },
  loginLabelAr:{ fontSize:13, color:C.textMuted, alignSelf:'flex-start', marginBottom:16 },
  passwordInput:{ width:'100%', borderWidth:1.5, borderColor:C.border, borderRadius:14, padding:14, fontSize:16, color:C.textDark, backgroundColor:C.cream, marginBottom:8 },
  loginErr:   { color:C.red, fontSize:13, marginBottom:12, textAlign:'center' },
  loginBtn:   { width:'100%', backgroundColor:C.yellow, borderRadius:14, padding:16, alignItems:'center' },
  loginBtnDisabled:{ opacity:0.6 },
  loginBtnTxt:{ color:C.green, fontWeight:'800', fontSize:15 },
  // Dashboard
  dashHeader: { flexDirection:'row', alignItems:'center', paddingHorizontal:16, paddingVertical:14 },
  dashTitle:  { fontSize:18, fontWeight:'800', color:C.yellow },
  dashCount:  { fontSize:11, color:'rgba(255,255,255,0.7)' },
  logoutBtn:  { padding:8 },
  searchRow:  { flexDirection:'row', alignItems:'center', margin:12, backgroundColor:C.white, borderRadius:14, paddingHorizontal:14, paddingVertical:10, borderWidth:1, borderColor:C.border },
  searchInput:{ flex:1, fontSize:14, color:C.textDark },
  // Item row
  itemRow:    { flexDirection:'row', alignItems:'center', padding:12, backgroundColor:C.white },
  itemThumb:  { width:52, height:52, borderRadius:12, backgroundColor:C.border },
  itemInfo:   { flex:1, marginHorizontal:12 },
  itemName:   { fontSize:14, fontWeight:'700', color:C.textDark },
  itemNameAr: { fontSize:11, color:C.textMuted, marginTop:1 },
  itemMeta:   { flexDirection:'row', alignItems:'center', marginTop:4, gap:8 },
  catBadge:   { paddingHorizontal:8, paddingVertical:2, borderRadius:8 },
  catBadgeTxt:{ fontSize:10, fontWeight:'600', color:C.textDark },
  itemPrice:  { fontSize:12, color:C.green, fontWeight:'700' },
  actionBtn:  { padding:10 },
  separator:  { height:1, backgroundColor:C.border },
  empty:      { textAlign:'center', color:C.textMuted, marginTop:40, fontSize:14 },
  // FAB
  fab:        { position:'absolute', right:20, backgroundColor:C.yellow, flexDirection:'row', alignItems:'center', paddingHorizontal:18, paddingVertical:12, borderRadius:28, shadowColor:'#000', shadowOffset:{width:0,height:4}, shadowOpacity:0.2, shadowRadius:8, elevation:8, gap:6 },
  fabTxt:     { color:C.green, fontWeight:'800', fontSize:14 },
  // Modal
  modalWrap:  { flex:1, justifyContent:'flex-end' },
  dimOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor:C.overlay },
  // Form sheet
  formSheet:  { backgroundColor:C.white, borderTopLeftRadius:28, borderTopRightRadius:28, padding:20 },
  formHeader: { flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom:16 },
  formTitle:  { fontSize:18, fontWeight:'800', color:C.textDark },
  label:      { fontSize:12, fontWeight:'700', color:C.textMuted, textTransform:'uppercase', letterSpacing:0.5, marginBottom:6, marginTop:12 },
  input:      { borderWidth:1.5, borderColor:C.border, borderRadius:12, padding:12, fontSize:14, color:C.textDark, backgroundColor:C.cream },
  rtlInput:   { textAlign:'right' },
  textarea:   { minHeight:60, textAlignVertical:'top' },
  priceRow:   { flexDirection:'row' },
  pickerBtn:  { flexDirection:'row', justifyContent:'space-between', alignItems:'center', borderWidth:1.5, borderColor:C.border, borderRadius:12, padding:12, backgroundColor:C.cream },
  pickerTxt:  { fontSize:14, color:C.textDark, fontWeight:'600' },
  badgeChip:  { paddingHorizontal:14, paddingVertical:7, borderRadius:16, backgroundColor:C.cream, borderWidth:1.5, borderColor:C.border },
  badgeChipOn:{ backgroundColor:C.green, borderColor:C.green },
  badgeChipTxt:{ fontSize:12, color:C.textDark, fontWeight:'600' },
  badgeChipTxtOn:{ color:C.yellow },
  saveBtn:    { backgroundColor:C.yellow, borderRadius:14, padding:16, alignItems:'center', marginTop:16 },
  saveBtnOff: { opacity:0.6 },
  saveBtnTxt: { color:C.green, fontWeight:'800', fontSize:15 },
  // Cat picker
  catPickerSheet:{ position:'absolute', bottom:0, left:0, right:0, backgroundColor:C.white, borderTopLeftRadius:28, borderTopRightRadius:28, padding:20 },
  catPickerTitle:{ fontSize:16, fontWeight:'800', color:C.textDark, marginBottom:12, textAlign:'center' },
  catPickerItem: { flexDirection:'row', alignItems:'center', paddingVertical:12, borderBottomWidth:1, borderColor:C.border, gap:12 },
  catPickerItemOn:{ backgroundColor:C.cream },
  catPickerEmoji:{ fontSize:22 },
  catPickerEn:   { fontSize:14, fontWeight:'700', color:C.textDark },
  catPickerAr:   { fontSize:12, color:C.textMuted },
});
