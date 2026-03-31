const menuData = [
    // FOOD
    {
        categoryId: "new-notable",
        en: "New + Notable",
        zh: "新品推荐",
        subcategories: [
            {
                en: "New Additions",
                zh: "全新菜品",
                items: [
                    { en: "Korean Beef Bibimbap", zh: "韩式牛肉拌饭", price: "$31.75" },
                    { en: "Crispy Rice Sushi", zh: "脆米寿司", price: "$19.50" },
                    { en: "Oven-Roasted Salmon Feta Caper Aioli", zh: "烤箱三文鱼（费塔刺山柑）", price: "$38.75" },
                    { en: "Oven-Roasted Salmon Cajun Blackened", zh: "烤箱三文鱼（卡真炭烤）", price: "$35.75" },
                    { en: "Aburi Salmon Sushi Press", zh: "炙烤三文鱼寿司压饭", price: "$20.50" },
                    { en: "Seafood Platter", zh: "海鲜拼盘", price: "$90" },
                    { en: "Szechuan Shrimp + Pork Dumplings", zh: "四川虾肉饺子", price: "$18.75" },
                    { en: "Lemon Meringue Pie", zh: "柠檬蛋白霜派", price: "$14" },
                    { en: "Deluxe Burger", zh: "豪华汉堡", price: "$26.75" },
                    { en: "Cobb Salad", zh: "科布沙拉", price: "$19.50" }
                ]
            }
        ]
    },
    {
        categoryId: "to-start",
        en: "To Start",
        zh: "开胃菜",
        subcategories: [
            {
                en: "Appetizers",
                zh: "起步小吃",
                items: [
                    { en: "Szechuan Shrimp + Pork Dumplings", zh: "四川虾肉饺子", price: "$18.75" },
                    { en: "Earls Famous Clam Chowder", zh: "招牌蛤蜊浓汤", price: "小 $9.75 / 大 $14.50" },
                    { en: "Earls Wings", zh: "招牌鸡翅", price: "$19.75" },
                    { en: "Truffle Fries", zh: "松露薯条", price: "$13.75" },
                    { en: "Crispy Chili Tofu", zh: "香脆辣豆腐", price: "$14.75" },
                    { en: "Yuzu Calamari", zh: "柚子炸鱿鱼圈", price: "$19.75" },
                    { en: "Warm Spinach + Three Cheese Dip", zh: "热菠菜三芝士蘸酱", price: "$18.75" },
                    { en: "Yam Fries", zh: "番薯条", price: "$13.50" },
                    { en: "Crispy Chicken Tenders", zh: "香脆鸡柳", price: "$14.50" }
                ]
            }
        ]
    },
    {
        categoryId: "sushi-raw",
        en: "Sushi + Raw",
        zh: "寿司 + 生食",
        subcategories: [
            {
                en: "Fresh & Raw",
                zh: "新鲜生食",
                items: [
                    { en: "Seafood Platter", zh: "海鲜拼盘", price: "$90" },
                    { en: "Seafood Tower", zh: "海鲜塔", price: "$145" },
                    { en: "Crispy Rice Sushi", zh: "脆米寿司", price: "$19.50" },
                    { en: "Aburi Salmon Sushi Press", zh: "炙烤三文鱼寿司压饭", price: "$20.50" },
                    { en: "Prawn Cocktail", zh: "鸡尾酒冻虾", price: "$19.50" },
                    { en: "Oysters on the Half Shell", zh: "生蚝", price: "一打 $45 / 半打 $23 / 单只 $4" },
                    { en: "Ahi Tuna Tataki", zh: "金枪鱼叩击刺身", price: "$19.75" },
                    { en: "Spicy California Roll", zh: "辣味加州卷", price: "$21.75" }
                ]
            }
        ]
    },
    {
        categoryId: "plant-based",
        en: "Plant Based",
        zh: "植物基",
        subcategories: [
            {
                en: "Vegan & Vegetarian",
                zh: "纯素与素食",
                items: [
                    { en: "Vegan Hunan Kung Pao", zh: "素食湖南宫保", price: "$21.25" },
                    { en: "Vegan Korean Tofu Bibimbap", zh: "素食韩式豆腐拌饭", price: "$28.75" },
                    { en: "Vegan Kale + Mushroom Pizza", zh: "素食羽衣甘蓝蘑菇披萨", price: "$24.75" },
                    { en: "Vegan Crispy Chili Tofu", zh: "素食香脆辣豆腐", price: "$14.75" },
                    { en: "Vegan Garden Burger", zh: "素食花园汉堡", price: "$20.50" }
                ]
            }
        ]
    },
    {
        categoryId: "pizzas",
        en: "Pizzas",
        zh: "披萨",
        subcategories: [
            {
                en: "Oven Baked",
                zh: "烤箱烘焙",
                items: [
                    { en: "Queen Bee Pizza", zh: "女王蜂披萨", price: "$24.75" },
                    { en: "Kale + Mushroom Pizza", zh: "羽衣甘蓝蘑菇披萨", price: "$24.75" },
                    { en: "Margherita Pizza", zh: "玛格丽特披萨", price: "$22.50" }
                ]
            }
        ]
    },
    {
        categoryId: "handhelds",
        en: "Handhelds",
        zh: "三明治 / 汉堡",
        subcategories: [
            {
                en: "Burgers & Sandwiches",
                zh: "汉堡与三明治",
                items: [
                    { en: "Nashville Crispy Chicken Sandwich", zh: "纳什维尔辣炸鸡三明治", price: "$23.75" },
                    { en: "Garden Burger", zh: "花园素食汉堡", price: "$20.50" },
                    { en: "Bigger Better Burger", zh: "升级特大汉堡", price: "$22.50" },
                    { en: "Deluxe Burger", zh: "豪华汉堡", price: "$26.75" }
                ]
            }
        ]
    },
    {
        categoryId: "mains",
        en: "Mains",
        zh: "主菜",
        subcategories: [
            {
                en: "Chef's Features",
                zh: "主厨精选",
                items: [
                    { en: "Oven-Roasted Salmon Feta Caper Aioli", zh: "烤箱三文鱼（费塔刺山柑）", price: "$38.75" },
                    { en: "Oven-Roasted Salmon Cajun Blackened", zh: "烤箱三文鱼（卡真炭烤）", price: "$35.75" },
                    { en: "Korean Beef Bibimbap", zh: "韩式牛肉拌饭", price: "$31.75" },
                    { en: "Chicken Hunan Kung Pao", zh: "湖南宫保鸡丁", price: "$28.75" },
                    { en: "Truffle Tortellini", zh: "松露意式饺子", price: "$28" },
                    { en: "Cajun Blackened Chicken", zh: "卡真炭烤鸡胸", price: "$33.75" },
                    { en: "BBQ Back Ribs", zh: "烧烤猪背肋排", price: "半份 $35.75 / 全份 $44.75" },
                    { en: "BBQ Ribs + Cajun Chicken", zh: "烧烤肋排配卡真鸡", price: "半份 $41.75 / 全份 $51.75" },
                    { en: "Chicken Fettuccine Alfredo", zh: "奶油鸡肉宽面", price: "$26.75" }
                ]
            }
        ]
    },
    {
        categoryId: "steaks",
        en: "Steaks",
        zh: "牛排",
        subcategories: [
            {
                en: "Premium Cuts",
                zh: "精选部位",
                items: [
                    { en: "6 oz Prime Sirloin", zh: "优质西冷牛排 6oz", price: "$42.75" },
                    { en: "6 oz Filet Mignon", zh: "菲力牛排 6oz", price: "$59.75" },
                    { en: "12 oz Prime Striploin", zh: "纽约客牛排 12oz", price: "$69.75" },
                    { en: "Cajun Blackened Steak", zh: "卡真炭烤牛排", price: "$45.75" },
                    { en: "Peppercorn Steak", zh: "黑椒牛排", price: "$45.75" },
                    { en: "Black Truffle Butter Steak", zh: "黑松露黄油牛排", price: "$45.75" },
                    { en: "Steak + Truffle Tortellini", zh: "牛排配松露意式饺子", price: "$44.50" },
                    { en: "Steak Frites", zh: "牛排配薯条", price: "$36.50" },
                    { en: "Steak + Sushi", zh: "牛排配寿司", price: "$42.50" },
                    { en: "Surf + Turf 6oz Sirloin Prawns", zh: "海陆双拼（西冷+虾）", price: "$53.75" },
                    { en: "Surf + Turf 6oz Filet Prawns", zh: "海陆双拼（菲力+虾）", price: "$70.75" },
                    { en: "Surf + Turf 12oz Striploin Prawns", zh: "海陆双拼（纽约客+虾）", price: "$80.75" }
                ]
            }
        ]
    },
    {
        categoryId: "tacos",
        en: "Tacos",
        zh: "塔可",
        subcategories: [
            {
                en: "Street Style",
                zh: "街头风味",
                items: [
                    { en: "Carne", zh: "烤牛肉塔可", price: "$24.75" },
                    { en: "Baja", zh: "巴哈炸鱼塔可", price: "$21.75" },
                    { en: "Pollo", zh: "烤鸡肉塔可", price: "$19.75" }
                ]
            }
        ]
    },
    {
        categoryId: "bowls-salads",
        en: "Bowls + Salads",
        zh: "沙拉 + 碗",
        subcategories: [
            {
                en: "Fresh Greens",
                zh: "新鲜轻食",
                items: [
                    { en: "Ahi Tuna Poke Bowl", zh: "金枪鱼波奇饭碗", price: "$26.75" },
                    { en: "Caesar Salad", zh: "凯撒沙拉", price: "小 $7.50 / 大 $15" },
                    { en: "Garden Greens Salad", zh: "田园沙拉", price: "小 $7.50 / 大 $15" },
                    { en: "Cobb Salad", zh: "科布沙拉", price: "$19.50" },
                    { en: "Grilled Chicken Caesar", zh: "烤鸡凯撒沙拉", price: "$23.75" },
                    { en: "Santa Fe Chicken Salad", zh: "圣达菲鸡肉沙拉", price: "$26.75" }
                ]
            }
        ]
    },
    {
        categoryId: "desserts",
        en: "Desserts",
        zh: "甜点",
        subcategories: [
            {
                en: "Sweets",
                zh: "甜蜜时刻",
                items: [
                    { en: "Sticky Toffee Chocolate Pudding", zh: "太妃糖巧克力布丁", price: "$13" },
                    { en: "White Chocolate Crème Brûlée", zh: "白巧克力焦糖布丁", price: "$13.50" },
                    { en: "Caramelized Vanilla Cheesecake", zh: "焦糖香草芝士蛋糕", price: "$14" },
                    { en: "Lemon Meringue Pie", zh: "柠檬蛋白霜派", price: "$14" }
                ]
            }
        ]
    },
    {
        categoryId: "brunch",
        en: "Brunch",
        zh: "早午餐",
        subcategories: [
            {
                en: "Weekends & Holidays",
                zh: "周末与节假日",
                items: [
                    { en: "Avocado Benedict", zh: "牛油果班尼迪克蛋", price: "$18.75" },
                    { en: "Classic Benedict", zh: "经典班尼迪克蛋", price: "$19.75" },
                    { en: "Tomato + Feta Shakshuka", zh: "番茄费塔炖蛋", price: "$16.75" },
                    { en: "Almond Berry Pancake", zh: "杏仁莓果松饼", price: "$17.75" },
                    { en: "Breakfast Tacos", zh: "早餐塔可", price: "$17.75" },
                    { en: "Earls Breakfast", zh: "招牌英式早餐", price: "$17.50" },
                    { en: "Chorizo Hash", zh: "西班牙辣肠土豆煎饼", price: "$20.75" }
                ]
            }
        ]
    },
    {
        categoryId: "happy-hour-food",
        en: "Happy Hour",
        zh: "快乐时光专属",
        subcategories: [
            {
                en: "Happy Hour Snacks",
                zh: "特惠小食",
                items: [
                    { en: "Charred Corn + Avocado Dip", zh: "炭烤玉米牛油果蘸酱", price: "$5" },
                    { en: "Bigger Better Burger", zh: "升级特大汉堡", price: "$15" },
                    { en: "French Fries / Truffle Fries", zh: "炸薯条 / 松露薯条", price: "$5" },
                    { en: "Nashville Crispy Chicken + Pickle Skewers", zh: "纳什维尔炸鸡腌黄瓜串", price: "$12" },
                    { en: "Margherita Pizza", zh: "玛格丽特披萨", price: "$12" },
                    { en: "Oyster on the Half Shell", zh: "半壳生蚝", price: "$3.50" },
                    { en: "Aburi Salmon Sushi Press", zh: "炙烤三文鱼寿司压饭", price: "$15" },
                    { en: "Baja Taco", zh: "巴哈炸鱼塔可", price: "$5" },
                    { en: "Crispy Chili Tofu", zh: "香脆辣豆腐", price: "$12" },
                    { en: "Szechuan Shrimp + Pork Dumplings", zh: "四川虾肉饺子", price: "$15" },
                    { en: "Seafood Platter", zh: "海鲜拼盘", price: "$75" }
                ]
            }
        ]
    },

    // DRINKS
    {
        categoryId: "cocktails",
        en: "Cocktails",
        zh: "特调鸡尾酒",
        subcategories: [
            {
                en: "Crush",
                zh: "Crush 系列",
                items: [
                    { en: "Colada Crush", zh: "可乐达清爽调酒", price: "$13" },
                    { en: "Guava Vodka Crush", zh: "番石榴伏特加清爽调酒", price: "$13" },
                    { en: "Lime Tequila Crush", zh: "青柠龙舌兰清爽调酒", price: "$13" }
                ]
            },
            {
                en: "Margaritas",
                zh: "玛格丽特",
                items: [
                    { en: "Don Julio Reserve Margarita", zh: "唐胡里奥珍藏玛格丽特", price: "$22" },
                    { en: "Mango Smokeshow Margarita", zh: "芒果烟熏玛格丽特", price: "$16.25" },
                    { en: "Guava Margarita", zh: "番石榴玛格丽特", price: "$16.50" },
                    { en: "Frozen Margarita", zh: "冰沙玛格丽特", price: "$13" },
                    { en: "Earls Margarita", zh: "招牌玛格丽特", price: "$13.50" },
                    { en: "Coconut Mango Margarita", zh: "椰子芒果玛格丽特", price: "$16.50" }
                ]
            },
            {
                en: "Martinis",
                zh: "马提尼",
                items: [
                    { en: "Strawberry Cosmopolitan", zh: "草莓大都会", price: "$16.50" },
                    { en: "Nitro Espresso Martini", zh: "氮气浓缩咖啡马提尼", price: "$15" },
                    { en: "Passion Fruit Martini", zh: "百香果马提尼", price: "$15" },
                    { en: "Lychee Tini", zh: "荔枝马提尼", price: "$15" },
                    { en: "Hugo Lemon Drop Martini", zh: "雨果柠檬马提尼", price: "$16.50" }
                ]
            },
            {
                en: "For the Table",
                zh: "桌享大份",
                items: [
                    { en: "Aperol Spritz Tower", zh: "阿佩罗气泡酒塔 (4/8人份)", price: "$55 / $110" },
                    { en: "Party Size Margarita", zh: "派对玛格丽特 (2-4人份)", price: "$52" },
                    { en: "Espresso Martini Tower", zh: "浓缩咖啡马提尼塔 (4/8人份)", price: "$58 / $116" },
                    { en: "Prosecco Punch", zh: "普罗塞克潘趣酒 (4-8人份)", price: "$130" }
                ]
            },
            {
                en: "Classic Cocktails",
                zh: "经典调酒",
                items: [
                    { en: "Earls Old Fashioned", zh: "招牌古典鸡尾酒", price: "$16.75" },
                    { en: "Strawberry Guava Slush", zh: "草莓番石榴冰沙", price: "$13.25" },
                    { en: "White Peach Whiskey Sour", zh: "白桃威士忌酸", price: "$16" },
                    { en: "Mojito", zh: "莫吉托", price: "$13" },
                    { en: "White Sangria", zh: "白葡萄酒桑格利亚", price: "$13.25 / $16.25" },
                    { en: "Moscow Mule", zh: "莫斯科骡子", price: "$13.50" },
                    { en: "Earls Signature Caesar", zh: "招牌凯撒", price: "$13" },
                    { en: "Aperol Spritz", zh: "阿佩罗气泡酒", price: "$14.75" },
                    { en: "Red Sangria", zh: "红葡萄酒桑格利亚", price: "$13.25 / $16.25" }
                ]
            },
            {
                en: "Cheekies",
                zh: "小甜蜜（迷你调酒）",
                items: [
                    { en: "Mini Strawberry Margarita Shot", zh: "迷你草莓玛格丽特", price: "$7" },
                    { en: "Cosmo Jello Shot", zh: "大都会果冻射手", price: "$7" },
                    { en: "Melon Drop Shot", zh: "蜜瓜射手", price: "$7" },
                    { en: "Tiny Tini Espresso Martini", zh: "迷你浓缩咖啡马提尼", price: "$9" },
                    { en: "Tiny Tini Peach Bellini", zh: "迷你水蜜桃贝利尼", price: "$9" }
                ]
            }
        ]
    },
    {
        categoryId: "wine",
        en: "Wine",
        zh: "葡萄酒",
        subcategories: [
            {
                en: "White Wine",
                zh: "白葡萄酒",
                items: [
                    { en: "Mission Hill Reserve Chardonnay", zh: "Mission Hill Reserve Chardonnay (BC，加拿大)", price: "$70" },
                    { en: "Bardos Verdejo", zh: "Bardos Verdejo (西班牙)", price: "$64" },
                    { en: "Castel Firmian Pinot Grigio", zh: "Castel Firmian Pinot Grigio (意大利)", price: "$12 / $19 / $54" },
                    { en: "Rombauer Vineyards Carneros Chardonnay", zh: "Rombauer Vineyards Carneros Chardonnay (美国)", price: "$151" },
                    { en: "Antinori Bramìto della Sala Chardonnay", zh: "Antinori Bramìto della Sala Chardonnay (意大利)", price: "$81" },
                    { en: "Dom. Collet Premier Cru Chablis Chardonnay", zh: "Dom. Collet Premier Cru Chablis Chardonnay (法国)", price: "$116" },
                    { en: "Dom. Nozay Sancerre Sauvignon Blanc", zh: "Dom. Nozay Sancerre Sauvignon Blanc (法国)", price: "$97" },
                    { en: "Monte Creek Living Land Riesling", zh: "Monte Creek Living Land Riesling (BC，加拿大)", price: "$13 / $20.25 / $58" },
                    { en: "Unsworth Vineyards Pinot Gris", zh: "Unsworth Vineyards Pinot Gris (BC，加拿大)", price: "$13.50 / $21.50 / $61" },
                    { en: "Laroche Chanoine Chablis Chardonnay", zh: "Laroche Chanoine Chablis Chardonnay (法国)", price: "$19.75 / $31.25 / $89" },
                    { en: "La Crema Monterey Chardonnay", zh: "La Crema Monterey Chardonnay (美国)", price: "$18.25 / $28.75 / $82" },
                    { en: "Sundowner Chardonnay", zh: "Sundowner Chardonnay (美国)", price: "$11.50 / $18.25 / $52" },
                    { en: "Famille Perrin Rascal White Grenache Blanc", zh: "Famille Perrin Rascal White (法国)", price: "$10.50 / $16.50 / $47" },
                    { en: "Selaks Sauvignon Blanc", zh: "Selaks Sauvignon Blanc (新西兰)", price: "$13.50 / $21.50 / $61" },
                    { en: "Meinklang Grüner Veltliner", zh: "Meinklang Grüner Veltliner (奥地利)", price: "$68" },
                    { en: "Dog Point Vineyard Sauvignon Blanc", zh: "Dog Point Vineyard Sauvignon Blanc (新西兰)", price: "$90" },
                    { en: "Tinhorn Creek Pinot Gris", zh: "Tinhorn Creek Pinot Gris (BC，加拿大)", price: "$60" },
                    { en: "Cloudy Bay Sauvignon Blanc", zh: "Cloudy Bay Sauvignon Blanc (新西兰)", price: "$93" },
                    { en: "CedarCreek Pinot Gris", zh: "CedarCreek Pinot Gris (BC，加拿大)", price: "$68" }
                ]
            },
            {
                en: "Sparkling",
                zh: "起泡酒",
                items: [
                    { en: "Medici Ermete Quercioli Lambrusco di Sorbara", zh: "Medici Ermete Quercioli (意大利)", price: "$60" },
                    { en: "Armand de Brignac Ace of Spades Brut Gold", zh: "Armand de Brignac (法国)", price: "$580" },
                    { en: "Laurent-Perrier Cuvée Brut Rosé", zh: "Laurent-Perrier Cuvée Brut Rosé (法国)", price: "$209" },
                    { en: "Möet de Chandon Mini Impérial Brut", zh: "Möet de Chandon Mini (法国)", price: "$67" },
                    { en: "Dom Perignon Vintage Brut", zh: "Dom Perignon Vintage Brut (法国)", price: "$540" },
                    { en: "Veuve Clicquot Brut", zh: "Veuve Clicquot Brut (法国)", price: "$175" },
                    { en: "Pol Roger Brut Réserve", zh: "Pol Roger Brut Réserve (法国)", price: "$162" },
                    { en: "Villa Marchesi Prosecco Rosé", zh: "Villa Marchesi Prosecco Rosé (意大利)", price: "$11.50 / $15.50 / $52" },
                    { en: "Villa Marchesi Prosecco", zh: "Villa Marchesi Prosecco (意大利)", price: "$11.50 / $15.50 / $52" }
                ]
            },
            {
                en: "Red Wine",
                zh: "红葡萄酒",
                items: [
                    { en: "A Sunday In August Johan Vineyard Pinot Noir", zh: "A Sunday In August Pinot Noir (BC，加拿大)", price: "$82" },
                    { en: "Mission Hill Reserve Cabernet Sauvignon", zh: "Mission Hill Reserve Cabernet Sauvignon (BC，加拿大)", price: "$18.25 / $28.75 / $82" },
                    { en: "Ringbolt Cabernet Sauvignon", zh: "Ringbolt Cabernet Sauvignon (澳大利亚)", price: "$16.25 / $25.50 / $73" },
                    { en: "Pasqua Romeo + Juliet Veneto Rosso", zh: "Pasqua Romeo + Juliet Veneto Rosso (意大利)", price: "$13 / $20.25 / $58" },
                    { en: "López de Haro Rioja Crianza Tempranillo", zh: "López de Haro Rioja Crianza (西班牙)", price: "$65" },
                    { en: "Podere San Cristoforo Amaranto Sangiovese", zh: "Podere San Cristoforo (意大利)", price: "$78" },
                    { en: "Martin's Lane Simes Vineyard Pinot Noir", zh: "Martin's Lane Pinot Noir (BC，加拿大)", price: "$158" },
                    { en: "Lapierre Raisins du Gaulois Gamay", zh: "Lapierre Raisins du Gaulois Gamay (法国)", price: "$87" },
                    { en: "Lunaris Malbec", zh: "Lunaris Malbec (阿根廷)", price: "$12.50 / $19.75 / $56" },
                    { en: "Quails' Gate Field & Flight Pinot Noir", zh: "Quails' Gate Pinot Noir (BC，加拿大)", price: "$13.25 / $21 / $60" },
                    { en: "Fontanafredda Barolo Nebbiolo", zh: "Fontanafredda Barolo Nebbiolo (意大利)", price: "$95" },
                    { en: "Altesino Brunello di Montalcino Sangiovese", zh: "Altesino Brunello di Montalcino (意大利)", price: "$149" },
                    { en: "Famille Perrin Rascal Red Grenache + Syrah", zh: "Famille Perrin Rascal Red (法国)", price: "$10.50 / $16.50 / $47" },
                    { en: "Rocca delle Macíe Chianti Classico Sangiovese", zh: "Rocca delle Macíe Chianti (意大利)", price: "$13 / $20.75 / $59" },
                    { en: "Poplar Grove Merlot", zh: "Poplar Grove Merlot (BC，加拿大)", price: "$76" },
                    { en: "Famille Perrin Réserve Côtes du Rhône", zh: "Famille Perrin Réserve (法国)", price: "$57" },
                    { en: "Black Hills Nota Bene Cabernet Sauvignon + Merlot", zh: "Black Hills Nota Bene (BC，加拿大)", price: "$127" },
                    { en: "Austin Paso Robles Cabernet Sauvignon", zh: "Austin Paso Robles (美国)", price: "$75" },
                    { en: "Tantalus Syrah", zh: "Tantalus Syrah (BC，加拿大)", price: "$85" },
                    { en: "Caymus Cabernet Sauvignon", zh: "Caymus Cabernet Sauvignon (美国)", price: "$196" },
                    { en: "Austin Hope Cabernet Sauvignon", zh: "Austin Hope Cabernet Sauvignon (美国)", price: "$142" },
                    { en: "Catena Malbec", zh: "Catena Malbec (阿根廷)", price: "$63" },
                    { en: "Signorello Edge Cabernet Sauvignon", zh: "Signorello Edge Cabernet Sauvignon (美国)", price: "$107" },
                    { en: "Burrowing Owl Syrah", zh: "Burrowing Owl Syrah (BC，加拿大)", price: "$17 / $26.75 / $76" },
                    { en: "Unshackled by The Prisoner Cabernet Sauvignon", zh: "Unshackled Cabernet Sauvignon (美国)", price: "$74" },
                    { en: "Nielson Santa Barbara Pinot Noir", zh: "Nielson Santa Barbara Pinot Noir (美国)", price: "$80" }
                ]
            },
            {
                en: "Rosé",
                zh: "玫瑰红",
                items: [
                    { en: "Francis Coppola Sofia Syrah + Pinot Noir", zh: "Francis Coppola Sofia (美国)", price: "$16.50 / $26 / $74" },
                    { en: "La Vieille Ferme Rosé Grenache + Cinsault", zh: "La Vieille Ferme Rosé (法国)", price: "$11 / $17.50 / $50" },
                    { en: "Caves d'Esclans Whispering Angel Rosé", zh: "Caves d'Esclans Whispering Angel (法国)", price: "$19 / $30.25 / $86" }
                ]
            }
        ]
    },
    {
        categoryId: "beer",
        en: "Beer",
        zh: "啤酒",
        subcategories: [
            {
                en: "Bottles + Cans",
                zh: "瓶装 / 罐装",
                items: [
                    { en: "Bud Light", zh: "百威淡啤", price: "$9" },
                    { en: "Budweiser", zh: "百威啤酒", price: "$9" },
                    { en: "Coors Light", zh: "库尔斯淡啤", price: "$9" },
                    { en: "Heineken", zh: "喜力啤酒", price: "$9.50" },
                    { en: "Corona", zh: "科罗娜啤酒", price: "$9.50" },
                    { en: "Left Field Little Dry Cider", zh: "小干苹果酒", price: "$13.50" },
                    { en: "Lonetree Cider", zh: "独树苹果酒", price: "$10" }
                ]
            },
            {
                en: "Draft",
                zh: "生啤",
                items: [
                    { en: "Hazy IPA – Parallel 49 Trash Panda", zh: "朦胧IPA – 熊猫", price: "$8.50 / $11.50" },
                    { en: "American Light Lager – Michelob Ultra", zh: "美式淡拉格 – 迈克罗", price: "$8.75 / $11.75" },
                    { en: "Irish Stout – Guinness", zh: "爱尔兰黑啤 – 健力士", price: "$12.75" },
                    { en: "Hazy Pale Ale – Strange Fellows Talisman", zh: "朦胧淡色艾尔", price: "$8.50 / $11.50" },
                    { en: "Belgian Pilsner – Stella Artois", zh: "比利时皮尔森 – 时代", price: "$13.25" },
                    { en: "Rhino Hazy Pale Ale – Parallel 49", zh: "犀牛朦胧淡色艾尔", price: "$8 / $11" },
                    { en: "Rhino Lager – Parallel 49", zh: "犀牛拉格", price: "$8 / $11" },
                    { en: "Mexican Lager – Corona Extra", zh: "墨西哥拉格 – 科罗娜", price: "$13" },
                    { en: "West Coast IPA – Driftwood Fat Tug", zh: "西海岸IPA", price: "$8.50 / $11.50" },
                    { en: "Salted Lime Lager – La Cerveceria Astilleros", zh: "盐渍青柠拉格", price: "$8.25 / $11.25" },
                    { en: "Pilsner – Shaketown Brewing Co", zh: "皮尔森啤酒", price: "$8.50 / $11.50" },
                    { en: "Peach Wheat Ale – Stanley Park Sunsetter", zh: "水蜜桃小麦艾尔", price: "$8.50 / $11.50" },
                    { en: "Lemon Mandarin Radler – Strathcona Beer Company", zh: "柠檬柑橘混合啤酒", price: "$8 / $11" },
                    { en: "Hazy IPA – Superflux Colour & Shape", zh: "朦胧IPA – Superflux", price: "$8.75 / $11.75" }
                ]
            }
        ]
    },
    {
        categoryId: "zero-proof",
        en: "Zero Proof",
        zh: "无酒精饮品",
        subcategories: [
            {
                en: "Zero Proof Mocktails",
                zh: "无酒精特调",
                items: [
                    { en: "Strawberry Hibiscus Mule", zh: "草莓洛神花骡子", price: "$7.50" },
                    { en: "Shaken Coconut Cold Brew", zh: "摇制椰子冷萃咖啡", price: "$9" },
                    { en: "Sparkling Raspberry Lemonade", zh: "气泡覆盆子柠檬水", price: "$7.50" },
                    { en: "Italian Spritz", zh: "意式苦橙气泡饮", price: "$7.50" },
                    { en: "Coconut Mango Cooler", zh: "椰子芒果清凉饮", price: "$9" },
                    { en: "Picante Margarita", zh: "辣味玛格丽特 (无酒精)", price: "$12" }
                ]
            },
            {
                en: "Non-Alcoholic Bottles",
                zh: "无酒精瓶装",
                items: [
                    { en: "Guinness 0", zh: "健力士零酒精黑啤", price: "$10" },
                    { en: "Corona Cero", zh: "科罗娜零酒精啤酒", price: "$7.75" },
                    { en: "RISE Ginger Kombucha", zh: "姜味康普茶", price: "$7.75" },
                    { en: "Red Bull", zh: "红牛能量饮料", price: "$7.25" },
                    { en: "Athletic Brewing Run Wild IPA", zh: "运动酿造低酒精IPA", price: "$7.75" }
                ]
            }
        ]
    }
];

const infoData = {
    hours: {
        en: "Hours (Earls Brentwood)",
        zh: "营业时间 (Earls Brentwood)",
        details: [
            { en: "Mon - Thu: 11:00 AM – 12:00 AM", zh: "周一至四: 11:00 AM – 12:00 AM" },
            { en: "Fri: 11:00 AM – 1:00 AM", zh: "周五: 11:00 AM – 1:00 AM" },
            { en: "Sat: 10:00 AM – 1:00 AM", zh: "周六: 10:00 AM – 1:00 AM" },
            { en: "Sun: 10:00 AM – 12:00 AM", zh: "周日: 10:00 AM – 12:00 AM" }
        ]
    },
    specials: {
        en: "Specials & Happy Hour",
        zh: "特惠与快乐时光",
        details: [
            { en: "Brunch (Weekends & Holidays): 10 AM - 2 PM", zh: "早午餐 (周末及节假日): 10:00 AM – 2:00 PM" },
            { en: "Happy Hour: 3 PM - 6 PM & 9 PM - Close (Lounge & Patio only)", zh: "快乐时光: 3:00 PM – 6:00 PM & 9:00 PM – 关门 (仅限Lounge+露台)" },
            { en: "Brunch Happy Hour: 10 AM - 12 PM (Weekends & Holidays)", zh: "早午餐快乐时光: 10:00 AM – 12:00 PM (周末及节假日)" },
            { en: "Daily Rituals: Tue/Sat/Sun Signatures Caesar $2 OFF", zh: "每日特惠: 周二/六/日 招牌凯撒优惠$2" },
            { en: "Daily Rituals: Open - 2 PM Sparkling Wine Half Price", zh: "每日特惠: 开门至 2:00 PM 气泡酒半价" }
        ]
    }
};

export { menuData, infoData };
