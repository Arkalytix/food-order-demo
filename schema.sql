CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  event TEXT NOT NULL,        -- 活動：手搖飲 / 便當
  name TEXT NOT NULL,         -- 訂購人
  item TEXT NOT NULL,         -- 品項
  note TEXT DEFAULT '',       -- 甜度冰塊 / 備註
  qty INT DEFAULT 1,
  price INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);
