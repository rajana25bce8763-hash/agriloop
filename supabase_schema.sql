-- ==============================================================================
-- AGRI-LOOP SUPABASE DATABASE SCHEMA
-- Copy and paste this into Supabase SQL Editor (Dashboard -> SQL Editor -> New Query)
-- ==============================================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ------------------------------------------------------------------------------
-- 1. PRODUCTS TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    title_telugu TEXT NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    unit TEXT NOT NULL DEFAULT 'kg',
    subtitle TEXT,
    subtitle_telugu TEXT,
    image TEXT NOT NULL,
    category TEXT NOT NULL,
    category_telugu TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Products Policies: Anyone can view products (publicly readable)
CREATE POLICY "Allow public read access to products" 
ON public.products 
FOR SELECT 
USING (true);

-- Products Policies: Only authenticated users can manage products
CREATE POLICY "Allow authenticated users to insert/update products" 
ON public.products 
FOR ALL 
TO authenticated 
USING (true)
WITH CHECK (true);


-- ------------------------------------------------------------------------------
-- 2. CART ITEMS TABLE (User Cart Persistence with RLS)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.cart_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL REFERENCES public.products(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    CONSTRAINT unique_user_product UNIQUE (user_id, product_id)
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;

-- Cart Policies: Users can only see their own cart items
CREATE POLICY "Users can view their own cart items" 
ON public.cart_items 
FOR SELECT 
TO authenticated 
USING (auth.uid() = user_id);

-- Cart Policies: Users can insert their own cart items
CREATE POLICY "Users can insert into their own cart" 
ON public.cart_items 
FOR INSERT 
TO authenticated 
WITH CHECK (auth.uid() = user_id);

-- Cart Policies: Users can update their own cart items
CREATE POLICY "Users can update their own cart items" 
ON public.cart_items 
FOR UPDATE 
TO authenticated 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Cart Policies: Users can delete their own cart items
CREATE POLICY "Users can delete their own cart items" 
ON public.cart_items 
FOR DELETE 
TO authenticated 
USING (auth.uid() = user_id);


-- ------------------------------------------------------------------------------
-- 3. ORDERS TABLE (Customer Orders with RLS)
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_reference TEXT NOT NULL UNIQUE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    items JSONB NOT NULL,
    shipping_address JSONB NOT NULL,
    payment_method TEXT NOT NULL CHECK (payment_method IN ('UPI', 'COD')),
    upi_id TEXT,
    subtotal NUMERIC(10, 2) NOT NULL,
    shipping_fee NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
    total NUMERIC(10, 2) NOT NULL,
    order_date TEXT NOT NULL,
    estimated_delivery TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'Confirmed',
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

-- Orders Policies: Users can view their own orders
CREATE POLICY "Users can view their own orders" 
ON public.orders 
FOR SELECT 
TO authenticated 
USING (auth.uid() = user_id);

-- Orders Policies: Authenticated users can insert their own orders
CREATE POLICY "Users can create their own orders" 
ON public.orders 
FOR INSERT 
TO authenticated 
WITH CHECK (auth.uid() = user_id OR user_id IS NULL);

-- Orders Policies: Guest users can insert orders with null user_id
CREATE POLICY "Allow guest order insertion" 
ON public.orders 
FOR INSERT 
TO anon 
WITH CHECK (user_id IS NULL);

-- Orders Policies: Users can delete/cancel their own orders
CREATE POLICY "Users can delete their own orders" 
ON public.orders 
FOR DELETE 
TO authenticated 
USING (auth.uid() = user_id);


-- ------------------------------------------------------------------------------
-- 4. CONTACT MESSAGES TABLE
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.contact_messages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Contact Messages Policies: Anyone can submit an inquiry
CREATE POLICY "Anyone can submit contact inquiry" 
ON public.contact_messages 
FOR INSERT 
WITH CHECK (true);

-- Contact Messages Policies: Users can view their own sent messages
CREATE POLICY "Users can view their own contact inquiries" 
ON public.contact_messages 
FOR SELECT 
TO authenticated 
USING (auth.uid() = user_id);


-- ------------------------------------------------------------------------------
-- 5. INITIAL SEED DATA FOR ALL 23 PRODUCTS
-- ------------------------------------------------------------------------------
INSERT INTO public.products (id, title, title_telugu, price, unit, subtitle, subtitle_telugu, image, category, category_telugu)
VALUES
    ('farm-honey', 'Apiary Farm Honey', 'తోట పెట్టి తేనె', 600, 'kg', '100% Raw unprocessed floral honey from organic farm apiaries', 'సేంద్రీయ తోటల నుండి సేకరించిన స్వచ్ఛమైన సహజ తేనె', '/src/assets/images/honey_forest_raw_1794140170264.jpg', 'Honey', 'తేనె'),
    ('wild-tree-honey', 'Wild Tree Honey', 'అడవి చెట్టు తేనె', 1000, 'kg', 'Harvested from natural forest tree canopies by tribal foragers', 'దట్టమైన అడవుల్లో ఎత్తైన చెట్ల నుండి సేకరించిన ఔషధ తేనె', '/src/assets/images/honey_forest_raw_1794140170264.jpg', 'Honey', 'తేనె'),
    ('wild-mound-honey', 'Wild Termite Mound Honey', 'అడవి పుట్ట తేనె', 1200, 'kg', 'Rare medicinal earthen cliff and mound honey with rich bioactive enzymes', 'అడవి పుట్టలు మరియు సహజ గుహల్లో లభించే అరుదైన దివ్య ఔషధ తేనె', '/src/assets/images/honey_forest_raw_1794140170264.jpg', 'Honey', 'తేనె'),
    ('country-cowpeas', 'Country Cowpeas (Black-Eyed Peas)', 'నాటు బొబ్బర్లు', 170, 'kg', 'Desi traditional protein-dense black-eyed peas, chemical-free', 'రసాయన రహిత సహజ నాటు బొబ్బర్లు, అధిక ప్రోటీన్ కలిగినవి', '/src/assets/images/pulses_country_legumes_1794140171456.jpg', 'Pulses', 'పప్పులు & గింజలు'),
    ('country-red-rajma', 'Country Red Rajma', 'నాటు రెడ్ రాజ్మా', 200, 'kg', 'Authentic heirloom red kidney beans, rich in dietary fiber', 'సాంప్రదాయ దేశవాళీ నాటు ఎరుపు రాజ్మా గింజలు', '/src/assets/images/pulses_country_legumes_1794140171456.jpg', 'Pulses', 'పప్పులు & గింజలు'),
    ('green-gram', 'Whole Green Gram (Moong)', 'పెసలు', 140, 'kg', 'Unpolished whole green gram for easy digestion and healthy sprouts', 'పాలిష్ లేని స్వచ్ఛమైన సహజ పచ్చ పెసలు', '/src/assets/images/pulses_country_legumes_1794140171456.jpg', 'Pulses', 'పప్పులు & గింజలు'),
    ('horse-gram', 'Horse Gram (Kollu)', 'ఉలవలు', 120, 'kg', 'Traditional energy powerhouse legume, excellent for metabolism', 'శరీర దారుఢ్యానికి, ఆరోగ్యానికి సాంప్రదాయ నాటు ఉలవలు', '/src/assets/images/pulses_country_legumes_1794140171456.jpg', 'Pulses', 'పప్పులు & గింజలు'),
    ('foxtail-millet', 'Tribal Foxtail Millet', 'గిరిజన కొర్రలు', 120, 'kg', 'Traditional forest-grown unpolished foxtail millet, low GI', 'ఏజెన్సీ ప్రాంతాల్లో గిరిజనులు పండించిన సహజ కొర్రలు', '/src/assets/images/millets_traditional_grains_1794140170010.jpg', 'Millets & Grains', 'చిరుధాన్యాలు'),
    ('kodo-millet', 'Kodo Millet', 'అరికెలు', 120, 'kg', 'Ancient unpolished kodo millet grain, rich in antioxidants', 'రక్తంలో చక్కెరను నియంత్రించే సహజ అరికెలు', '/src/assets/images/millets_traditional_grains_1794140170010.jpg', 'Millets & Grains', 'చిరుధాన్యాలు'),
    ('finger-millet', 'Finger Millet (Ragi)', 'రాగులు', 110, 'kg', 'Calcium-rich unpolished country ragi grains', 'ఎముకల పుష్టికి ఎంతో మేలు చేసే సహజ నాటు రాగులు', '/src/assets/images/millets_traditional_grains_1794140170010.jpg', 'Millets & Grains', 'చిరుధాన్యాలు'),
    ('sorghum-jowar', 'Sorghum (Jowar)', 'జొన్నలు', 120, 'kg', 'Natural whole white sorghum for gluten-free rotis', 'పోషకాలు మెండుగా గల సాంప్రదాయ దేశీ తెల్ల జొన్నలు', '/src/assets/images/millets_traditional_grains_1794140170010.jpg', 'Millets & Grains', 'చిరుధాన్యాలు'),
    ('pearl-millet', 'Pearl Millet (Bajra)', 'సజ్జలు', 85, 'kg', 'Iron and mineral-dense pearl millet for whole-body vitality', 'శరీరానికి చలువ చేసే బలవర్థకమైన సహజ సజ్జలు', '/src/assets/images/millets_traditional_grains_1794140170010.jpg', 'Millets & Grains', 'చిరుధాన్యాలు'),
    ('coconut-oil', 'Wood-Pressed Coconut Oil', 'కొబ్బరి నూనె', 600, 'Lit', 'Single-origin unrefined cold-pressed edible & hair coconut oil', 'గానుగలో తీసిన స్వచ్ఛమైన స్వదేశీ పచ్చి కొబ్బరి నూనె', '/src/assets/images/oils_cold_pressed_1794140172145.jpg', 'Oils', 'గానుగ నూనెలు'),
    ('groundnut-oil', 'Wood-Pressed Groundnut Oil', 'వేరుసెనగ నూనె', 450, 'Lit', 'Pure cold-pressed peanut cooking oil with natural aroma', 'సాంప్రదాయ చెక్క గానుగ వేరుసెనగ / పల్లీల నూనె', '/src/assets/images/oils_cold_pressed_1794140172145.jpg', 'Oils', 'గానుగ నూనెలు'),
    ('gingelly-oil', 'Wood-Pressed Sesame Oil (Pappu Nune)', 'పప్పు నూనె', 600, 'Lit', 'Pure cold-pressed virgin gingelly/til oil, packed with lignans', 'సాంప్రదాయ మంచి నూనె / నువ్వుల గానుగ నూనె', '/src/assets/images/oils_cold_pressed_1794140172145.jpg', 'Oils', 'గానుగ నూనెలు'),
    ('country-turmeric-powder', 'Country Turmeric Powder', 'నాటు పసుపు', 420, 'kg', 'High curcumin content unadulterated pure village turmeric', 'ఎటువంటి రంగులు కలపని స్వచ్ఛమైన నాటు పసుపు పొడి', '/src/assets/images/turmeric_country_herbs_1794140171612.jpg', 'Herbs & Forest Produce', 'సహజ సుగంధాలు & అటవీ సంపద'),
    ('whole-turmeric-roots', 'Whole Turmeric Roots', 'పసుపు కొమ్ములు', 390, 'kg', 'Sun-dried raw whole golden turmeric fingers', 'సహజ సిద్ధంగా ఎండబెట్టిన మేలురకం పసుపు కొమ్ములు', '/src/assets/images/turmeric_country_herbs_1794140171612.jpg', 'Herbs & Forest Produce', 'సహజ సుగంధాలు & అటవీ సంపద'),
    ('palm-jaggery', 'Pure Palm Jaggery (Karupatti)', 'తాటి బెల్లం', 700, 'kg', 'Traditional unrefined palm sap jaggery, rich in iron & minerals', 'రసాయన రహిత స్వచ్ఛమైన తాటి చెట్ల సహజ తాటి బెల్లం', '/src/assets/images/turmeric_country_herbs_1794140171612.jpg', 'Herbs & Forest Produce', 'సహజ సుగంధాలు & అటవీ సంపద'),
    ('wild-forest-jaggery', 'Wild Forest Jaggery', 'అడవి బెల్లం', 140, 'kg', 'Pure organically processed chemical-free dark forest jaggery', 'రసాయనాలు వాడకుండా సహజ పద్ధతిలో తయారుచేసిన అడవి బెల్లం', '/src/assets/images/turmeric_country_herbs_1794140171612.jpg', 'Herbs & Forest Produce', 'సహజ సుగంధాలు & అటవీ సంపద'),
    ('soapnuts', 'Soapnuts (Reetha)', 'కుంకుడు కాయలు', 200, 'kg', 'Organic wild soapberries for natural hair and gentle clothes wash', 'జుట్టు సంరక్షణ మరియు సహజ స్నానానికి మేలైన కుంకుడు కాయలు', '/src/assets/images/turmeric_country_herbs_1794140171612.jpg', 'Herbs & Forest Produce', 'సహజ సుగంధాలు & అటవీ సంపద'),
    ('wild-shikakai', 'Wild Forest Shikakai Pods', 'అటవీ సీకాయ', 300, 'kg', 'Wild harvested acacia concinna pods for scalp nourishment', 'అడవులలో సేకరించిన సాంప్రదాయ సహజ సీకాయ కాయలు', '/src/assets/images/turmeric_country_herbs_1794140171612.jpg', 'Herbs & Forest Produce', 'సహజ సుగంధాలు & అటవీ సంపద'),
    ('moringa-leaf-powder', 'Moringa Leaf Powder', 'మునగాకు పౌడర్', 400, 'kg', 'Superfood shade-dried nutrient-dense green moringa oleifera powder', 'రోగనిరోధక శక్తిని పెంచే స్వచ్ఛమైన మునగాకు పొడి', '/src/assets/images/turmeric_country_herbs_1794140171612.jpg', 'Herbs & Forest Produce', 'సహజ సుగంధాలు & అటవీ సంపద'),
    ('wild-henna', 'Wild Forest Henna Powder', 'అడవి హెన్నా', 400, 'kg', '100% Pure natural forest mehendi/henna leaf powder without chemicals', 'సహజ సిద్ధమైన అడవి హెన్నా గోరింటాకు పొడి', '/src/assets/images/turmeric_country_herbs_1794140171612.jpg', 'Herbs & Forest Produce', 'సహజ సుగంధాలు & అటవీ సంపద')
ON CONFLICT (id) DO UPDATE SET
    title = EXCLUDED.title,
    title_telugu = EXCLUDED.title_telugu,
    price = EXCLUDED.price,
    unit = EXCLUDED.unit,
    subtitle = EXCLUDED.subtitle,
    subtitle_telugu = EXCLUDED.subtitle_telugu,
    image = EXCLUDED.image,
    category = EXCLUDED.category,
    category_telugu = EXCLUDED.category_telugu;
