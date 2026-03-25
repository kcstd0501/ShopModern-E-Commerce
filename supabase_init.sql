-- Create Tables
CREATE TABLE IF NOT EXISTS public.categories (
    id text PRIMARY KEY,
    name text NOT NULL,
    icon text NOT NULL,
    image text NOT NULL
);

CREATE TABLE IF NOT EXISTS public.products (
    id text PRIMARY KEY,
    name text NOT NULL,
    description text NOT NULL,
    price numeric NOT NULL,
    "originalPrice" numeric,
    image text NOT NULL,
    rating numeric NOT NULL,
    reviews integer NOT NULL,
    category text NOT NULL,
    "isNew" boolean DEFAULT false,
    colors text[],
    sizes text[]
);

-- Insert Categories
INSERT INTO public.categories (id, name, icon, image) VALUES
('electronics', '電子產品', 'devices', 'https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=200&auto=format&fit=crop'),
('fashion', '流行時尚', 'apparel', 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=200&auto=format&fit=crop'),
('home', '居家生活', 'chair', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=200&auto=format&fit=crop'),
('sports', '運動健身', 'fitness_center', 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=200&auto=format&fit=crop'),
('beauty', '美妝保養', 'content_cut', 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=200&auto=format&fit=crop'),
('toys', '兒童玩具', 'toys', 'https://images.unsplash.com/photo-1532330393533-443990a51d10?q=80&w=200&auto=format&fit=crop')
ON CONFLICT (id) DO NOTHING;

-- Insert Products
INSERT INTO public.products (id, name, description, price, "originalPrice", image, rating, reviews, category, "isNew", colors, sizes) VALUES
('1', '專業無線耳機 Pro', '高品質無線耳機，具備主動降噪功能與超長續航力。', 199.00, 249.00, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoAYxOYQQLIZH5leHtKFBZXDuIeAxDMRhpEDF1FcLdm0zjA4sCj1xlv-amsJbgNYoqA7rxcG8hJ101pCth17Qr195pVag8OE3PeGYx8m7i9d5OPLKOTAiyMd3oSPyGaF3Xdhn_rBwTlJC6PJmRFbS6HfMLBdzRvZYDQc7I9QVwskVto61G_tc1HkkplYO5bo0CicgVDLXQGYgDf9t5txKR1X5sqZnO1ZvjoZ4iq1fumk0-VgyYP4_Uocw1HWUF8hi484AyhOhywqM', 4.8, 1240, '電子產品', true, ARRAY['#000000', '#1152d4', '#1e293b', '#ffffff'], ARRAY['S', 'M', 'L']),
('2', '簡約石英腕錶', '一款適合任何場合的優雅簡約腕錶。', 125.00, NULL, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBVXE2Kp0TdcNmx7VASqy_18qyLpNM65qZbpWYwPpak5BGRyHstKzVwc1Fy-G_r8oZjF1XxZc8uufWapDDFlCd_2UZ9gfiOsInDtSWLxEJxXWewgg4jUamSR0LuyTY4FA8tNjBHYtQA38cBXGzGDJOJhGDDVVQS5zHrE-CWdQ6K3lTe7n6D5H0cme3gF3kNIzldlMdE3fQFf1rgeHBrRzHFSTg9l_of_K8rhizQZRzTBCnbsfswRqqT26Zii_a2FynVOQS4wdnhNFo', 4.9, 850, '流行時尚', false, ARRAY['#ffffff', '#000000'], NULL),
('3', 'Air 性能運動鞋', '專為極致速度與舒適度而設計，採用專利能量回饋泡棉。', 89.99, NULL, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCwDIwidWrqrc_WhZFUmNbHQnPFWc6wbXMUFJZncl6F-mwQigq-Dzy6IwsrabgIu6gC0wBCR0JkH5mZlLFHEBAd4MHzuKDXIw3hS8k7dJdW6Ljz0USzYB8mM4Co82c8FDmCGYiFLv4f1dW3Ebn05N1cEKzwQ6ON1JiSVi4HdZLE7DQP0TeMaX9iP9KPBBOcoTJtK6ixwY48GBo6b3S7tCWHHSLzyXFK9tGKzOTAJlrPlxsDq0jG888a3fk0MJZwJ0y1LZy4nLXOldU', 4.5, 2100, '運動健身', true, ARRAY['#dc2626', '#2563eb', '#0f172a', '#ffffff'], ARRAY['US 7', 'US 8', 'US 9', 'US 10', 'US 11']),
('4', '復古底片相機', '經典復古設計搭配現代 4K 鏡頭，打造完美美感。', 450.00, NULL, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCyRZ1eQaSG3SAD-71yIXIh_X83WzkgbI1PmWp6mQZlESu2QZu8LpWyBb2xvIqkK5LeBGWNIbKRigaAf5RX3jRyX81shZKJO1CvfO1VUAkpWWqqwKvTRY4c1dveb6mCoszv5La1EN45wvLbtiEKzgifIkU00tuW5ypPJ4FhhMWDBTN3eybGxXCNc_qAPS_5IesLmZ7uS8wT0SN4WOidTgNBOgede60Fl9GjtFlK-8U47nCL4TZnKqm9pKsuRHy1e0Hf8j1yHnFl08k', 4.7, 320, '電子產品', false, NULL, NULL),
('5', 'Pro 平板電腦 11"', '為創意專業人士打造的強大平板電腦。', 649.00, NULL, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOkAeu3FHXga0JjkFrfpQ3206roA6X6wM9m68AQO7-yyQpLjc6vn0KNAfEcBsYWUKbfMBePUDzFULhC3g5kBYDGHKnHLi7m8eytiw4tTcK3gtAONRJuspU6ioGj64lb4SjFmuadX-DQ3QUgeWKRZXBbyaTpY2DrLFbXcwcLdNOLbRj3QgS4Wtop5x2qcyiv9vjN8gH2ZOIkFG4huAIj-QbtZTibTIkNitAXTJY8cYtHPQs-_1o4BGDZYD3Y9B6glJIHg-2LGJDSFg', 4.9, 540, '電子產品', false, NULL, NULL),
('6', '機械鍵盤', '具備觸感軸體的客製化機械鍵盤。', 120.00, NULL, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjWOoRR8F1eUzwABcRKQ-7E0OijJOpRfuujhVYIAnUYPNqK7e6Z25hsUXZoBjh4My_Fzytsnn415EeGkRqykKxxAbYXPG3yLST39muedlEbKLjJojnT2DhEdALGp7zMO-nJNN3K3mzBJnxDYjQfI5fNpi_EAkoFTBVNWPJct9_WC9kAR8sLtbNCCBgZ4PiZvG6-wrAu1oWTZwxrUTRvZ7YA8M_-TkzS7y3m7PEX5pW0balcffKZcQ1HBUjbemXxkITuhd8K_EtdYc', 4.6, 180, '電子產品', false, NULL, NULL),
('7', '簡約現代沙發', '舒適且具設計感的現代沙發，提升居家質感。', 899.00, NULL, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=400&auto=format&fit=crop', 4.8, 150, '居家生活', false, ARRAY['#64748b', '#475569', '#334155'], NULL),
('8', '奢華保濕精華液', '深層滋潤肌膚，恢復自然光澤與彈性。', 45.00, NULL, 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=400&auto=format&fit=crop', 4.7, 320, '美妝保養', false, NULL, NULL),
('9', '益智積木套裝', '激發孩子創造力與空間想像力的趣味積木。', 35.00, NULL, 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?q=80&w=400&auto=format&fit=crop', 4.9, 450, '兒童玩具', true, NULL, NULL)
ON CONFLICT (id) DO NOTHING;
