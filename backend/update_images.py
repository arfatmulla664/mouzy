"""One-time migration: update images for sambuli bun, pista, and bruunch items."""
import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId
from dotenv import load_dotenv
from pathlib import Path
import os

load_dotenv(Path(__file__).parent / '.env')

BASE = 'https://images.pexels.com/photos'
FMT  = '?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940'

def px(id_):
    return f'{BASE}/{id_}/pexels-photo-{id_}.jpeg{FMT}'

# Image mapping: name_en → new image URL
UPDATES = {
    # Sambuli bun sandwich (replacing old samosa photo)
    'Cheesy Chicken Samoosa':         px('27520509'),   # chicken bun sliders
    'Cheesy Chicken Bake':            px('10836985'),   # crispy chicken sandwich
    'Cheesy Mini Sandwich':           px('33419114'),   # mini bun sandwiches platter
    'Cheesy Chicken Club Sandwich':   px('5446516'),    # gourmet chicken sandwich on dark bun
    'Normal Avil Milk + Samoosa':     px('27520509'),   # bun sandwich

    # Fix broken pista images (403 from mouzy.in)
    'Pista':                          px('12419198'),   # pistachio milkshake with whipped cream
    'Pista Nut':                      px('12419198'),
    'Pista Banalooda':                px('12419198'),

    # Realistic spread/bruunch photos
    'Peanut Butter Bruunch':          px('4109380'),    # banana + peanut butter toast
    'Nutella Bruunch':                px('13689976'),   # banana + Nutella toast
    'Biscoff Bruunch':                px('29808178'),   # hazelnut cacao spread on bread
}

async def main():
    client = AsyncIOMotorClient(os.environ['MONGO_URL'])
    db = client[os.environ['DB_NAME']]
    for name, url in UPDATES.items():
        result = await db.menu_items.update_many(
            {'nameEn': name},
            {'$set': {'image': url}}
        )
        print(f"  {'✓' if result.modified_count else '–'} {name}: {result.modified_count} updated")
    client.close()
    print('\nDone.')

asyncio.run(main())
