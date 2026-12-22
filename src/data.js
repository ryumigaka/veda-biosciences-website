export const CONTACT = {
  phone: '+91 85271 67311',
  tel: 'tel:+918527167311',
  phone2: '+91 98128 35738',
  tel2: 'tel:+919812835738',
  whatsapp: 'https://wa.me/918527167311',
  email: 'info@vedabiosciences.com',
  address: 'F-142, Ground Floor, DSIIDC Phase-2, Bawana Industrial Area, DSIDC Industrial Area Narela, New Delhi – 110040, India',
  map: 'https://www.google.com/maps/search/?api=1&query=F-142+DSIIDC+Phase-2+Bawana+Industrial+Area+Delhi+110040',
};

export const NAV = [
  ['About', 'about'], ['Dosage Forms', 'dosage'], ['Product Catalog', 'catalog'], ['Certifications', 'certifications'],
  ['Process', 'process'], ['Quality Policy', 'quality'], ['FAQs', 'faqs'],
];

export const FORMATS = ['All', 'Powder', 'Liquid', 'Capsule', 'Gummy', 'Effervescent', 'Softgel'];
export const formatLabel = (f) => (f === 'Liquid' ? 'Liquid / RTD' : f);

const CAPS = '60 · 90 · 120 Caps';
const BEV = '200 · 250 · 300 ml';

// Ingredients, packs and benefits are taken from the Veda Biosciences product catalogue.
const groups = {
  'Muscle Care & Sports': [
    ['Whey Protein Fusion (80% Protein)', 'Powder', '500g · 1kg · 2kg · 3kg', 'Blend of Whey Concentrate & Isolate, customised flavours', ['Lean muscle growth', 'Faster recovery']],
    ['Whey Protein Concentrate with Enzyme Blend (72.72% Protein)', 'Powder', '500g · 1kg · 2kg · 3kg', 'WPC + Digestive Enzymes', ['Muscle building & strength', 'Aids digestion']],
    ['Whey Protein Isolate (82.35% Protein)', 'Powder', '500g · 1kg · 2kg · 3kg', 'WPI, Cocoa, Enzyme Blend (low fat & carb)', ['Fast absorption', 'Cutting & toning']],
    ['Mass Gainer (10g / 15g / 20g Protein)', 'Powder', '500g · 1kg · 3kg · 5kg', 'Skimmed Milk Powder, Maltodextrin, Barley Malt Extract, WPC-80', ['Healthy mass gain', 'Calorie support']],
    ['BCAA', 'Powder', '100g · 250g · 315g', 'Leucine, Isoleucine, Valine', ['Muscle recovery', 'Endurance']],
    ['EAA', 'Powder', '100g · 250g · 300g', 'Essential Amino Acids Blend', ['Protein synthesis', 'Workout recovery']],
    ['BCAA + EAA', 'Powder', '250g · 300g', 'Complete Recovery Amino Matrix', ['Growth & recovery', 'Reduces fatigue']],
    ['L-Arginine', 'Powder', '100g · 250g', 'Pure L-Arginine', ['Supports blood flow', 'Muscle pump']],
    ['Creatine Monohydrate', 'Powder', '300g', 'Pure Creatine Monohydrate', ['Strength & power', 'High-intensity performance']],
    ['Glutamine', 'Powder', '100g · 250g · 300g', 'Pure L-Glutamine', ['Muscle recovery', 'Immune function']],
    ['Pre-Workout Energy', 'Powder', '250g · 300g', 'Beta-Alanine, Citrulline Malate, L-Arginine, BCAA', ['Workout energy', 'Focus & endurance']],
    ['Performance Booster', 'Capsule', CAPS, 'Ginkgo Biloba, Ashwagandha Root Extract, Beej Kaunch', ['Stamina', 'Active lifestyle']],
  ],
  'Functional Beverages (RTD)': [
    ['Protein Water', 'Liquid', '250 · 500 ml', 'Whey Protein Isolate (6g / 11g) with FOS', ['Muscle recovery', 'Easy to digest']],
    ['Energy Drink with Electrolytes (Non-Carbonated)', 'Liquid', BEV, 'Electrolytes, Amino Acids, Caffeine', ['Instant energy', 'Hydration']],
    ['Amino Water', 'Liquid', BEV, 'BCAA, L-Glutamine, Electrolytes, Vitamin B Complex', ['Muscle recovery', 'Stamina']],
    ['Flavored Water', 'Liquid', BEV, 'Natural Flavours, Electrolytes, Vitamin C, Zero Sugar', ['Zero sugar', 'Daily hydration']],
    ['L-Carnitine Drink', 'Liquid', BEV, 'L-Carnitine, Green Tea Extract, Vitamin B6', ['Fat metabolism', 'Endurance']],
    ['Collagen Water', 'Liquid', BEV, 'Marine / Bovine Collagen Peptides, Vitamin C, Biotin, Zinc, Electrolytes', ['Skin elasticity', 'Hair & nails']],
  ],
  "Women's Care": [
    ["Women's Protein", 'Powder', '500g · 1kg · 2kg', 'Whey Protein with Herbal Powders', ['Lean muscle', 'Daily protein needs']],
    ['Marine / Veg Collagen (Skin Care)', 'Powder', '200g', 'Fish Collagen Peptide, Sodium Hyaluronate, Glutathione, Biotin', ['Skin glow', 'Healthy ageing']],
    ['Collagen Booster Capsule', 'Capsule', CAPS, 'Hydrolysed Collagen, Hyaluronic Acid, Vitamin C, Sodium Gluconate', ['Skin firmness', 'Joint flexibility']],
    ['Multivitamin & Multimineral (Women)', 'Capsule', CAPS, 'Vitamins, Minerals, Grape Seed & Cranberry Extract', ['Daily vitality', "Women's wellness"]],
    ['PCOS Balance', 'Capsule', CAPS, 'Myo-Inositol, Iron, Chromium Picolinate, Shatavari Powder', ['Hormonal harmony', 'Cycle regularity']],
    ['Iron & Folic Acid', 'Capsule', CAPS, 'Folic Acid, Iron, Vitamin B Complex', ['Healthy haemoglobin', 'Energy & stamina']],
  ],
  'Weight Management': [
    ['Slim Tea (Antioxidant Drink)', 'Powder', '200g · 400g', 'Brewed Green Tea Extract, Antioxidants, Lemon Essence', ['Antioxidant rich', 'Metabolism']],
    ['Fat Burner Capsule', 'Capsule', CAPS, 'Green Tea Extract, CLA, Chromium Picolinate, Berberine', ['Fat metabolism', 'Weight management']],
    ['Garcinia Cambogia', 'Capsule', CAPS, 'Garcinia Cambogia with Piperine', ['Appetite control', 'Healthy digestion']],
    ['Fat Burner Powder', 'Powder', '200g · 400g', 'Acetyl L-Carnitine, Garcinia Cambogia, CLA, Guggul Powder', ['Thermogenic support', 'Active lifestyle']],
    ['L-Carnitine Liquid', 'Liquid', '200 · 400 ml', 'Concentrated L-Carnitine', ['Fat to energy', 'Endurance']],
    ['Meal Replacement Shake', 'Powder', '400g', 'WPC, WPI, SMP, Garcinia Cambogia, Multivitamins & Minerals', ['Balanced nutrition', 'Satiety']],
  ],
  'General Health & Wellness': [
    ['Multivitamin & Multimineral (Men)', 'Capsule', CAPS, 'Vitamins, Minerals, Grape Seed & Cranberry Extract', ['Energy & stamina', "Men's health"]],
    ['Electrolyte Mix', 'Powder', '100g · 250g', 'Instant Hydration Electrolyte Matrix', ['Restores electrolytes', 'Muscle function']],
    ['Family Protein with DHA', 'Powder', '200g · 400g', 'Protein Blend, Multivitamins, Minerals & DHA', ['All ages', 'Brain & eye health']],
    ['Sea Buckthorn', 'Powder', '200g · 400g', 'Dried Sea Buckthorn Berries, Omega Fatty Acids, Vitamin C & E', ['Antioxidants', 'Skin & hair']],
    ['Hot Chocolate Wellness Drink', 'Powder', '200g · 400g', 'Cocoa Powder, Vitamins & Minerals, Natural Sweeteners', ['Mood uplift', 'Nourishing']],
    ['Plant-Based Vitamin B12 (Brain & Nerve Care)', 'Capsule', CAPS, 'Cyanocobalamin with Herbal Powders', ['Nerve & brain function', 'Vegetarian friendly']],
  ],
  'Natural Origin (Herbal)': [
    ['Natural Alfalfa', 'Capsule', CAPS, 'Natural Alfalfa Powder', ['Vitamins & minerals', 'Digestion']],
    ['Natural Moringa', 'Capsule', CAPS, 'Natural Moringa Leaf Powder', ['Antioxidants', 'Immunity']],
    ['Natural Spirulina', 'Capsule', CAPS, 'Natural Spirulina Powder', ['Plant protein', 'Energy']],
    ['Natural Ashwagandha', 'Capsule', CAPS, 'Natural Ashwagandha Powder', ['Stress & fatigue', 'Mental focus']],
  ],
  Superfoods: [
    ['Super Food 24x1', 'Capsule', CAPS, '24 Fruits & Vegetables Blend (Spinach, Blueberry, Beetroot, Carrot)', ['Plant nutrients', 'Daily health']],
    ['Super Food Reds', 'Powder', '250g', '20 Red Fruits & Berries (Beetroot, Raspberry, Mulberry, Blueberry, Grape)', ['Antioxidants', 'Heart health']],
    ['Super Food Green', 'Powder', '250g', 'Spirulina, Chlorella, Wheatgrass, Alfalfa, Barley Grass, Spinach', ['Gut health', 'Immunity']],
  ],
  'Effervescent Tablets': [
    ['Multivitamin & Mineral + Ginseng', 'Effervescent', '10 · 20 Tabs', 'Essential Vitamins, Minerals & Ginseng Extract', ['Energy & focus', 'Immune support']],
    ['Beauty Effervescent', 'Effervescent', '10 · 20 Tabs', 'Reduced L-Glutathione, Vitamin C, Hyaluronic Acid, Biotin, Zinc', ['Skin glow', 'Hair & nails']],
    ['Liver Detox', 'Effervescent', '10 · 20 Tabs', 'Milk Thistle, Artichoke, Dandelion Extract, Choline', ['Liver function', 'Digestion']],
  ],
  'Gummies (Pectin-Based)': [
    ['Ashwagandha KSM-66 Gummies', 'Gummy', '30 · 60 Gummies', 'KSM-66 Ashwagandha, Vitamin B6, Mixed Berry', ['Stress support', 'Relaxation']],
    ['Sleep Gummies', 'Gummy', '30 · 60 Gummies', 'Melatonin, L-Theanine, Chamomile, Magnesium, Vitamin B6, Blueberry', ['Restful sleep', 'Sleep cycle']],
    ["Women's PCOS Gummies", 'Gummy', '30 · 60 Gummies', 'Myo-Inositol, D-Chiro Inositol, Folic Acid, Vitamin D3, Chromium Picolinate, Raspberry', ['Hormonal balance', 'Ovarian health']],
  ],
  Softgels: [
    ['Omega-3 Fish Oil Softgels', 'Softgel', '30 · 60 Softgels', 'Omega-3 Concentrate, EPA & DHA', ['Heart health', 'Brain function']],
    ['Vitamin D3 + K2 Softgels', 'Softgel', '30 · 60 Softgels', 'Vitamin D3 (Cholecalciferol) + K2 (MK-7) in MCT Oil', ['Bones & teeth', 'Calcium absorption']],
    ['CoQ10 Softgels', 'Softgel', '30 · 60 Softgels', 'Coenzyme Q10 (Ubiquinone) in MCT Oil', ['Cellular energy', 'Antioxidant support']],
  ],
  'Kids & Joint Care': [
    ['Kids Protein', 'Powder', '200g · 400g', 'Protein, Calcium, Vitamin D3, DHA + 23 Vitamins & Minerals', ['Healthy growth', 'Muscles & bones']],
    ['Joint Care', 'Powder', '250g · 500g', 'Marine Collagen, Vitamin D2, Glucosamine, Boswellia Serrata Extract', ['Joint mobility', 'Bones & cartilage']],
  ],
};

export const CATEGORIES = Object.keys(groups);
export const PRODUCTS = Object.entries(groups).flatMap(([category, list]) =>
  list.map(([name, format, packs, ingredients, benefits]) => ({ name, category, format, packs, ingredients, benefits })));
