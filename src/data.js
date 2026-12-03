// Categories: group -> items. Restaurants reference these ids in `tags`.
export const GROUPS = [
  { id: 'cuisine', th: 'ประเภทอาหาร', en: 'Cuisine' },
  { id: 'budget', th: 'งบประมาณ', en: 'Budget' },
  { id: 'meal', th: 'มื้อ', en: 'Meal' },
  { id: 'vibe', th: 'บรรยากาศ', en: 'Vibe' },
  { id: 'spice', th: 'ความเผ็ด', en: 'Spice' },
]

export const CATS = [
  { id: 'south', g: 'cuisine', e: '🍛', th: 'อาหารใต้/ภูเก็ต', en: 'Southern / Phuket' },
  { id: 'isan', g: 'cuisine', e: '🥗', th: 'อีสาน', en: 'Isan' },
  { id: 'north', g: 'cuisine', e: '🍜', th: 'เหนือ', en: 'Northern' },
  { id: 'thai', g: 'cuisine', e: '🍚', th: 'ไทย/ตามสั่ง', en: 'Thai / à la carte' },
  { id: 'seafood', g: 'cuisine', e: '🦐', th: 'ซีฟู้ด', en: 'Seafood' },
  { id: 'noodle', g: 'cuisine', e: '🍜', th: 'ก๋วยเตี๋ยว/เส้น', en: 'Noodles' },
  { id: 'dimsum', g: 'cuisine', e: '🥟', th: 'ติ่มซำ/อาหารเช้า', en: 'Dim sum / breakfast' },
  { id: 'chinese', g: 'cuisine', e: '🥢', th: 'จีน/ฮกเกี้ยน', en: 'Chinese / Hokkien' },
  { id: 'japanese', g: 'cuisine', e: '🍣', th: 'ญี่ปุ่น', en: 'Japanese' },
  { id: 'korean', g: 'cuisine', e: '🍖', th: 'เกาหลี', en: 'Korean' },
  { id: 'grill', g: 'cuisine', e: '🔥', th: 'ปิ้งย่าง/ชาบู', en: 'Grill / hotpot' },
  { id: 'western', g: 'cuisine', e: '🍝', th: 'อิตาเลียน/ฝรั่ง', en: 'Western' },
  { id: 'cafe', g: 'cuisine', e: '☕', th: 'คาเฟ่/ของหวาน', en: 'Café / dessert' },
  { id: 'street', g: 'cuisine', e: '🍢', th: 'สตรีทฟู้ด', en: 'Street food' },
  { id: 'b1', g: 'budget', e: '฿', th: 'ไม่เกิน 100', en: 'Under 100' },
  { id: 'b2', g: 'budget', e: '฿฿', th: '100–300', en: '100–300' },
  { id: 'b3', g: 'budget', e: '฿฿฿', th: '300 ขึ้นไป', en: '300+' },
  { id: 'breakfast', g: 'meal', e: '🌅', th: 'เช้า', en: 'Breakfast' },
  { id: 'lunch', g: 'meal', e: '☀️', th: 'กลางวัน', en: 'Lunch' },
  { id: 'dinner', g: 'meal', e: '🌙', th: 'เย็น', en: 'Dinner' },
  { id: 'late', g: 'meal', e: '🦉', th: 'ดึก', en: 'Late night' },
  { id: 'aircon', g: 'vibe', e: '❄️', th: 'ร้านแอร์', en: 'Air-con' },
  { id: 'seaview', g: 'vibe', e: '🌊', th: 'ริมทะเล', en: 'Sea view' },
  { id: 'local', g: 'vibe', e: '🏚️', th: 'ร้านบ้านๆ', en: 'Local & casual' },
  { id: 'pretty', g: 'vibe', e: '📸', th: 'ถ่ายรูปสวย', en: 'Photogenic' },
  { id: 'spicy', g: 'spice', e: '🌶️', th: 'เผ็ด', en: 'Spicy' },
  { id: 'mild', g: 'spice', e: '🙂', th: 'ไม่เผ็ด', en: 'Mild' },
]

// Starter list. Only well-known Phuket Town spots; prices/hours are NOT included
// because they change — check the Maps link. Use "Google Places" in the app to
// pull fresh data, and add your own favourites / TikTok finds.
// area: 'in' = Phuket Town (old town, Thalang, Samkong, Bang Niao...), 'out' = farther away
export const SEED = [
  { id: 's1', name: 'ราญา (Raya Restaurant)', area: 'in', tags: ['south', 'dinner', 'lunch', 'aircon', 'b2', 'spicy', 'pretty'], dish: 'หมูฮ้อง, แกงปูใบชะพลู, น้ำพริกกุ้งเสียบ', note: 'อาหารภูเก็ตดั้งเดิม ในบ้านชิโน-โปรตุกีส' },
  { id: 's2', name: 'วันจัน คาเฟ่ (One Chun)', area: 'in', tags: ['south', 'chinese', 'lunch', 'dinner', 'aircon', 'b2', 'spicy'], dish: 'หมูฮ้อง, ปูผัดผงกะหรี่, เต้าหู้ทรงเครื่อง', note: 'ร้านดังอาหารภูเก็ตแท้ๆ' },
  { id: 's3', name: 'ล็อคเทียน (Lock Tien)', area: 'in', tags: ['chinese', 'street', 'noodle', 'lunch', 'local', 'b1', 'b2', 'mild'], dish: 'หมี่ฮกเกี้ยน, โอ๊ะเอ๋ว, ขนมจีบ', note: 'ร้านเก่าแก่ในตัวเมือง' },
  { id: 's4', name: 'หมี่ต้นโพธิ์ (Mee Ton Poe)', area: 'in', tags: ['chinese', 'noodle', 'lunch', 'dinner', 'local', 'b1', 'mild'], dish: 'หมี่ฮกเกี้ยนผัดภูเก็ต', note: 'สูตรดั้งเดิมของภูเก็ต' },
  { id: 's5', name: 'โกปี๊เตี่ยม (Kopitiam by Wilai)', area: 'in', tags: ['south', 'dimsum', 'breakfast', 'lunch', 'aircon', 'pretty', 'b2', 'mild'], dish: 'ติ่มซำ, หมี่ผัดฮกเกี้ยน, กาแฟโบราณ', note: 'ถนนถลาง ย่านเมืองเก่า' },
  { id: 's6', name: 'ดีบุ๊ก (Dibuk Restaurant)', area: 'in', tags: ['south', 'lunch', 'dinner', 'aircon', 'pretty', 'b2', 'spicy'], dish: 'อาหารใต้ภูเก็ต', note: 'ย่านถนนดีบุก' },
  { id: 's7', name: 'กาจกสี (Ka Jok See)', area: 'in', tags: ['south', 'western', 'dinner', 'late', 'pretty', 'aircon', 'b3', 'spicy'], dish: 'อาหารไทย-ภูเก็ต + โชว์', note: 'ร้านบรรยากาศ เหมาะโอกาสพิเศษ' },
  { id: 's8', name: 'สวย (Suay Restaurant)', area: 'in', tags: ['thai', 'western', 'dinner', 'aircon', 'pretty', 'b3', 'mild'], dish: 'ไทยโมเดิร์น', note: 'ไฟน์ไดน์นิ่งในเมือง' },
  { id: 's9', name: 'ถนนคนเดินลาดใหญ่ (Sunday Walking Street)', area: 'in', tags: ['street', 'dinner', 'local', 'pretty', 'b1', 'b2', 'spicy', 'mild'], dish: 'ของกินสารพัด', note: 'ถนนถลาง วันอาทิตย์ช่วงเย็น' },
  { id: 's10', name: 'ทอร์รี่ ไอศกรีม (Torry\'s Ice Cream)', area: 'in', tags: ['cafe', 'lunch', 'dinner', 'pretty', 'b1', 'mild'], dish: 'ไอศกรีมโฮมเมด', note: 'ซอยรมณีย์' },
  { id: 's11', name: 'อิงค์แอนด์ไลออน (Ink & Lion Café)', area: 'in', tags: ['cafe', 'breakfast', 'lunch', 'aircon', 'pretty', 'b2', 'mild'], dish: 'กาแฟและเบเกอรี่', note: 'ซอยรมณีย์' },
  // --- Added from web search (hotels.com guides, phuket101.net, Michelin Guide). Addresses/hours vary by source: check the map link. ---
  { id: 'w1', name: 'โกเหล่า (Go La)', area: 'in', tags: ['chinese', 'noodle', 'local', 'b1'], dish: 'หมี่ผัดสไตล์ฮกเกี้ยน', note: 'ถนนกระ ร้านครอบครัวรุ่นที่ 3 หายากนิดหน่อย', source: 'web' },
  { id: 'w2', name: 'ขุนจีด ราดหน้ายอดผัก (Khun Jeed)', area: 'in', tags: ['chinese', 'noodle', 'local', 'b1'], dish: 'หมี่น้ำฮกเกี้ยน, หมี่ฮุ้นผัดหมูกระดูก, โล้บะ', note: 'ถนนพังงา', source: 'web' },
  { id: 'w3', name: 'เสียงแคน (Siang Khaen)', area: 'in', tags: ['isan', 'local', 'b1', 'b2', 'spicy'], dish: 'ส้มตำ, ลาบเห็ด, น้ำตกเนื้อ', note: 'ถนนแม่หลวน ร้านอีสานใหญ่ๆ บ้านๆ', source: 'web' },
  { id: 'w4', name: 'จันเพ็ญ (Jun Phen)', area: 'in', tags: ['isan', 'local', 'dinner', 'b1', 'b2', 'spicy'], dish: 'ส้มตำและอาหารอีสาน', note: 'ถนนหลวงพ่อ เปิดถึงราว 4 ทุ่ม', source: 'web' },
  { id: 'w5', name: 'อีสานบาร์ (Esan Bar)', area: 'in', tags: ['isan', 'grill', 'local', 'b1', 'b2', 'spicy'], dish: 'หมักย่างกินกับข้าวเหนียว, ส้มตำ', note: 'ร้านอีสานราคาไม่แพง', source: 'web' },
  { id: 'w6', name: 'ตอมะยม (Ton Mayom)', area: 'in', tags: ['south', 'local', 'b1', 'b2'], dish: 'อาหารภูเก็ตคลาสสิก', note: 'ร้านใต้ต้นไม้ใหญ่ ติด Michelin Bib Gourmand', source: 'web' },
  { id: 'w7', name: 'หมูกรอบ ชีฮง (Mu Krop Chi Hong)', area: 'in', tags: ['street', 'local', 'b1'], dish: 'หมูกรอบ ผักสดเคียง น้ำซุป', note: 'ถนนวิชิตสงคราม ติด Michelin Bib Gourmand', source: 'web' },
  { id: 'w8', name: 'ช่วนชิม (Chuan Chim)', area: 'in', tags: ['south', 'seafood', 'local', 'dinner', 'b2', 'spicy'], dish: 'ผัดกะเพรา/ผัดทะเล', note: 'ร้านเก่าแก่รุ่นที่ 2 ติด Michelin', source: 'web' },
  { id: 'w9', name: 'โกเบ็น (Go Benz)', area: 'in', tags: ['chinese', 'noodle', 'late', 'local', 'b1'], dish: 'หมูน้ำซุปพริกไทย กับเส้น, ข้าวหมูกรอบ', note: 'เปิดราว 19:00–03:30 ร้านดึก', source: 'web' },
  { id: 'w10', name: 'โรตีแตวน้ำ (Roti Taew Nam)', area: 'in', tags: ['south', 'breakfast', 'local', 'b1'], dish: 'โรตี กินกับแกงเนื้อ', note: 'ติด Michelin Bib Gourmand', source: 'web' },
  { id: 'w11', name: 'ห้องข้าวต้มปลา (Hong Khao Tom Pla)', area: 'in', tags: ['south', 'local', 'b1', 'b2'], dish: 'ข้าวต้มปลา, สะเต๊ะ', note: 'ติด Michelin Bib Gourmand', source: 'web' },
  { id: 'w12', name: 'ครัวสบายรอย (Krua Sab Roi)', area: 'out', tags: ['isan', 'thai', 'local', 'b1', 'b2', 'spicy'], dish: 'ส้มตำ ผัด ต้ม อาหารจานเดียว', note: 'อ.ถลาง — คนท้องถิ่นชอบ', source: 'web' },
  // --- From Wongnai "local restaurants Phuket" list (rating/hours as shown on Wongnai; may change). Skipped $$$$ and very touristy spots. ---
  { id: 'n1', name: 'ร้านน้ำย้อย ภูเก็ต', area: 'in', tags: ['south', 'thai', 'lunch', 'local', 'b2'], note: 'ถนนร่วมพัฒนา เปิดแค่ช่วงกลางวัน', hours: '10:30–14:00', rating: 4.5, ratings: 204, source: 'wongnai' },
  { id: 'n2', name: 'สังกะสี', area: 'in', tags: ['south', 'lunch', 'dinner', 'local', 'b2'], note: 'ซอยเยาวราช ตลาดใหญ่', hours: '09:00–21:00', rating: 4.3, ratings: 180, source: 'wongnai' },
  { id: 'n3', name: 'ไม้หมอนฟอเรสต์ ภูเก็ต', area: 'in', tags: ['south', 'thai', 'seafood', 'lunch', 'dinner', 'aircon', 'b3'], note: 'ซอย 3 ถนนพังงา', hours: '11:00–23:00', rating: 4.0, ratings: 59, source: 'wongnai' },
  { id: 'n4', name: 'โกอ่างซีฟู้ด', area: 'in', tags: ['seafood', 'dinner', 'local', 'b3'], note: 'ถนนภูเก็ต ตลาดใหญ่ ซีฟู้ดแบบคนท้องถิ่น', hours: '17:00–23:30', rating: 4.0, ratings: 130, source: 'wongnai' },
  { id: 'n5', name: 'ครัวจงจิต บะหมี่ฮกเกี้ยน', area: 'out', tags: ['south', 'chinese', 'noodle', 'lunch', 'local', 'b1'], note: 'ใกล้ศาลเจ้ากะทู้', hours: '11:00–19:00', rating: 4.3, ratings: 42, source: 'wongnai' },
  { id: 'n6', name: 'กาบกล้วย', area: 'out', tags: ['thai', 'lunch', 'dinner', 'late', 'b2'], note: 'ซอยพระบารมี 2 (ป่าตอง/กะทู้)', hours: '10:00–23:59', rating: 3.9, ratings: 85, source: 'wongnai' },
  { id: 'n7', name: 'เพียงไพร', area: 'out', tags: ['thai', 'lunch', 'local', 'pretty', 'b2'], note: 'ซอยน้ำตกบางแป อ.ถลาง ไกลหน่อยแต่บรรยากาศดี', hours: '10:00–20:00', rating: 4.3, ratings: 77, source: 'wongnai' },
  { id: 's12', name: 'คัลแอง แอท เดอะ เพียร์ (Kan Eang @ Pier)', area: 'out', tags: ['seafood', 'dinner', 'lunch', 'seaview', 'pretty', 'b3', 'spicy'], dish: 'ซีฟู้ดสดริมทะเล', note: 'ฉลอง — ไกลจากตัวเมืองประมาณ 20 นาที' },
  { id: 's13', name: 'ตลาดอาหารทะเลราไวย์ (Rawai Seafood)', area: 'out', tags: ['seafood', 'dinner', 'seaview', 'local', 'b3', 'spicy'], dish: 'เลือกซีฟู้ดสด ให้ร้านปรุง', note: 'ราไวย์ — ไกลพอสมควร' },
]
