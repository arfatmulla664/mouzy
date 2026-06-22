"""Backend API tests for MOUZY Banana Avil Milk app"""
import pytest
import requests
import os
import hashlib

BASE_URL = os.environ.get('EXPO_PUBLIC_BACKEND_URL', '').rstrip('/')
ADMIN_PW = 'mouzy2024'
ADMIN_TOKEN = hashlib.sha256(ADMIN_PW.encode()).hexdigest()

@pytest.fixture
def api():
    s = requests.Session()
    s.headers.update({'Content-Type': 'application/json'})
    return s

@pytest.fixture
def admin_api():
    s = requests.Session()
    s.headers.update({'Content-Type': 'application/json', 'X-Admin-Token': ADMIN_TOKEN})
    return s

# Health
class TestHealth:
    def test_api_root(self, api):
        r = api.get(f'{BASE_URL}/api/')
        assert r.status_code == 200
        assert 'MOUZY' in r.json().get('message', '')

# Public menu
class TestPublicMenu:
    def test_get_menu_items(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items')
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        assert len(data) > 0, "Expected menu items"

    def test_menu_items_have_required_fields(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items')
        data = r.json()
        item = data[0]
        for field in ['_id', 'nameEn', 'nameAr', 'categoryId', 'priceSmall', 'priceLarge']:
            assert field in item, f"Missing field: {field}"

    def test_kids_category_items(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items')
        data = r.json()
        kids = [i for i in data if i['categoryId'] == 'kids']
        assert len(kids) == 7, f"Expected 7 kids items, got {len(kids)}"

    def test_cheesy_category_items(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items')
        data = r.json()
        cheesy = [i for i in data if i['categoryId'] == 'cheesy']
        assert len(cheesy) == 7, f"Expected 7 cheesy items, got {len(cheesy)}"

    def test_banalooda_category_items(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items')
        data = r.json()
        items = [i for i in data if i['categoryId'] == 'banalooda']
        assert len(items) == 6, f"Expected 6 banalooda items, got {len(items)}"

    def test_regular_category_items(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items')
        data = r.json()
        items = [i for i in data if i['categoryId'] == 'regular']
        assert len(items) == 6, f"Expected 6 regular items, got {len(items)}"

    def test_combo_category_items(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items')
        data = r.json()
        items = [i for i in data if i['categoryId'] == 'combo']
        assert len(items) >= 1, f"Expected at least 1 combo item, got {len(items)}"

    def test_falooda_category_items(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items')
        data = r.json()
        items = [i for i in data if i['categoryId'] == 'falooda']
        assert len(items) == 3, f"Expected 3 falooda items, got {len(items)}"

# Admin auth
class TestAdminAuth:
    def test_login_success(self, api):
        r = api.post(f'{BASE_URL}/api/admin/login', json={'password': 'mouzy2024'})
        assert r.status_code == 200
        data = r.json()
        assert 'token' in data
        assert data['valid'] is True

    def test_login_wrong_password(self, api):
        r = api.post(f'{BASE_URL}/api/admin/login', json={'password': 'wrongpass'})
        assert r.status_code == 401

    def test_get_all_items_no_auth(self, api):
        r = api.get(f'{BASE_URL}/api/menu-items/all')
        assert r.status_code == 401

    def test_get_all_items_with_auth(self, admin_api):
        r = admin_api.get(f'{BASE_URL}/api/menu-items/all')
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)

# Admin CRUD
class TestAdminCRUD:
    created_id = None

    def test_create_item(self, admin_api):
        payload = {
            'categoryId': 'fusion', 'nameEn': 'TEST_Item_EN', 'nameAr': 'TEST_بند',
            'priceSmall': 5.0, 'priceLarge': 7.0, 'isVisible': True,
            'descEn': 'Test desc', 'descAr': 'وصف اختبار', 'image': ''
        }
        r = admin_api.post(f'{BASE_URL}/api/menu-items', json=payload)
        assert r.status_code == 201
        data = r.json()
        assert data['nameEn'] == 'TEST_Item_EN'
        TestAdminCRUD.created_id = data.get('_id')
        print(f"Created item ID: {TestAdminCRUD.created_id}")

    def test_update_item(self, admin_api):
        if not TestAdminCRUD.created_id:
            pytest.skip("No item created")
        r = admin_api.put(f'{BASE_URL}/api/menu-items/{TestAdminCRUD.created_id}',
                          json={'priceSmall': 8.0})
        assert r.status_code == 200
        assert r.json()['priceSmall'] == 8.0

    def test_delete_item(self, admin_api):
        if not TestAdminCRUD.created_id:
            pytest.skip("No item created")
        r = admin_api.delete(f'{BASE_URL}/api/menu-items/{TestAdminCRUD.created_id}')
        assert r.status_code == 204
