const MATSUNOYA_MENU_LIST = [
  [
    "いくらのせサーモンレアかつ定食",
    1590,
    {
      "カロリー": "993kcal",
      "たんぱく質": "33.3g",
      "脂質": "46.6g",
      "炭水化物": "115.5g",
      "食塩相当量": "6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_ikura_salmonrare_hp_261202.html"
  ],
  [
    "サーモンレアかつ＆ロースかつ定食",
    1190,
    {
      "カロリー": "1028kcal",
      "たんぱく質": "37.8g",
      "脂質": "44.3g",
      "炭水化物": "124.6g",
      "食塩相当量": "4.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_salmonrare_rosu_hp_261202.html"
  ],
  [
    "サーモンレアかつ＆“国産ゆめの大地”ロースかつ定食",
    1490,
    {
      "カロリー": "1182kcal",
      "たんぱく質": "44.6g",
      "脂質": "55.8g",
      "炭水化物": "130.6g",
      "食塩相当量": "6.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_salmonrare_yumenodaichi_rosu_hp_261202.html"
  ],
  [
    "サーモンレアかつ＆“国産ゆめの大地”超厚切りリブロースかつ定食",
    1790,
    {
      "カロリー": "1403kcal",
      "たんぱく質": "55.2g",
      "脂質": "72.8g",
      "炭水化物": "137.6g",
      "食塩相当量": "6.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_salmonrare_yumenodaichi_ribu_hp_261202.html"
  ],
  [
    "豪華海鮮盛合せ（カキ２個・アジ１枚・サーモンレアかつ1枚・海老１尾）定食",
    1390,
    {
      "カロリー": "1240kcal",
      "たんぱく質": "38.8g",
      "脂質": "62.4g",
      "炭水化物": "136.2g",
      "食塩相当量": "6.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_gouka_kaisen_salmonrare_ebi_hp_261202.html"
  ],
  [
    "海鮮盛合せ（カキ２個・アジ１枚・サーモンレアかつ1枚）定食",
    1290,
    {
      "カロリー": "1064kcal",
      "たんぱく質": "33.4g",
      "脂質": "48.5g",
      "炭水化物": "128.9g",
      "食塩相当量": "6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_kaisen_salmonrare_hp_261202.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ定食",
    990,
    {
      "カロリー": "984kcal",
      "たんぱく質": "33.6g",
      "脂質": "43.3g",
      "炭水化物": "119.5g",
      "食塩相当量": "4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”鬼おろしポン酢ロースかつ定食",
    1090,
    {
      "カロリー": "1015kcal",
      "たんぱく質": "34.9g",
      "脂質": "43.4g",
      "炭水化物": "126g",
      "食塩相当量": "5.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_rosu_oni_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”味噌ロースかつ定食",
    1090,
    {
      "カロリー": "1079kcal",
      "たんぱく質": "36.1g",
      "脂質": "45.8g",
      "炭水化物": "134g",
      "食塩相当量": "6.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_rosu_miso_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆海老フライ（1尾）定食",
    1270,
    {
      "カロリー": "1225kcal",
      "たんぱく質": "39.5g",
      "脂質": "63.3g",
      "炭水化物": "129.2g",
      "食塩相当量": "5.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_ebi1_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆海老フライ（2尾）定食",
    1550,
    {
      "カロリー": "1401kcal",
      "たんぱく質": "45g",
      "脂質": "77.2g",
      "炭水化物": "136.5g",
      "食塩相当量": "5.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_ebi2_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆カキフライ（2個）定食",
    1330,
    {
      "カロリー": "1404kcal",
      "たんぱく質": "50.7g",
      "脂質": "75.2g",
      "炭水化物": "136.5g",
      "食塩相当量": "5.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_kaki_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆アジフライ（1枚）定食",
    1330,
    {
      "カロリー": "1226kcal",
      "たんぱく質": "37.5g",
      "脂質": "62.2g",
      "炭水化物": "133.7g",
      "食塩相当量": "5.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_aji_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆唐揚げ定食",
    1290,
    {
      "カロリー": "1285kcal",
      "たんぱく質": "44.6g",
      "脂質": "65g",
      "炭水化物": "135.8g",
      "食塩相当量": "5.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_karaage_hp_261125.html"
  ],
  [
    "豚バラ野菜豆腐キムチチゲ“国産ゆめの大地”ロースかつ定食",
    1390,
    {
      "カロリー": "1562kcal",
      "たんぱく質": "60.6g",
      "脂質": "83.1g",
      "炭水化物": "149.2g",
      "食塩相当量": "8.8g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_chige_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”かけかつ丼 並盛",
    990,
    {
      "カロリー": "1165kcal",
      "たんぱく質": "46.6g",
      "脂質": "52.9g",
      "炭水化物": "126.3g",
      "食塩相当量": "5.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”かけかつ丼 大盛",
    1070,
    {
      "カロリー": "1344kcal",
      "たんぱく質": "50.2g",
      "脂質": "53.2g",
      "炭水化物": "167.3g",
      "食塩相当量": "6.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ定食",
    1290,
    {
      "カロリー": "1205kcal",
      "たんぱく質": "44.2g",
      "脂質": "60.3g",
      "炭水化物": "126.4g",
      "食塩相当量": "4.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_ribu_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”鬼おろしポン酢超厚切りリブロースかつ定食",
    1390,
    {
      "カロリー": "1237kcal",
      "たんぱく質": "45.5g",
      "脂質": "60.4g",
      "炭水化物": "132.9g",
      "食塩相当量": "6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_ribu_rosu_oni_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”味噌超厚切りリブロースかつ定食",
    1390,
    {
      "カロリー": "1301kcal",
      "たんぱく質": "46.7g",
      "脂質": "62.8g",
      "炭水化物": "140.9g",
      "食塩相当量": "6.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_ribu_rosu_miso_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆海老フライ（1尾）定食",
    1570,
    {
      "カロリー": "1447kcal",
      "たんぱく質": "50.1g",
      "脂質": "80.2g",
      "炭水化物": "136.1g",
      "食塩相当量": "5.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_ebi1_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆海老フライ（2尾）定食",
    1850,
    {
      "カロリー": "1623kcal",
      "たんぱく質": "55.5g",
      "脂質": "94.1g",
      "炭水化物": "143.5g",
      "食塩相当量": "5.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_ebi2_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆カキフライ（2個）定食",
    1630,
    {
      "カロリー": "1447kcal",
      "たんぱく質": "48.1g",
      "脂質": "79.2g",
      "炭水化物": "140.6g",
      "食塩相当量": "5.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_kaki_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆アジフライ（1枚）定食",
    1630,
    {
      "カロリー": "1507kcal",
      "たんぱく質": "55.2g",
      "脂質": "82g",
      "炭水化物": "142.8g",
      "食塩相当量": "5.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_aji_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆唐揚げ定食",
    1590,
    {
      "カロリー": "1625kcal",
      "たんぱく質": "61.3g",
      "脂質": "92.2g",
      "炭水化物": "143.4g",
      "食塩相当量": "6.2g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_karaage_hp_261125.html"
  ],
  [
    "豚バラ野菜豆腐キムチチゲ“国産ゆめの大地”超厚切りリブロースかつ定食",
    1690,
    {
      "カロリー": "1783kcal",
      "たんぱく質": "71.2g",
      "脂質": "100.1g",
      "炭水化物": "156.1g",
      "食塩相当量": "9.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_chige_yumenodaichi_ribu_rosu_hp_261125.html"
  ],
  [
    "極厚“レア”ヒレかつ定食",
    1390,
    {
      "カロリー": "970kcal",
      "たんぱく質": "52.5g",
      "脂質": "35.3g",
      "炭水化物": "114.4g",
      "食塩相当量": "6.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_rare_hire_hp_261118.html"
  ],
  [
    "ロースかつ＆極厚“レア”ヒレかつ定食",
    1590,
    {
      "カロリー": "1412kcal",
      "たんぱく質": "71.3g",
      "脂質": "65.6g",
      "炭水化物": "138.3g",
      "食塩相当量": "7.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_rare_hire_hp_261118.html"
  ],
  [
    "豚バラ野菜豆腐キムチチゲロースかつ定食",
    1090,
    {
      "カロリー": "1391kcal",
      "たんぱく質": "52.7g",
      "脂質": "71.4g",
      "炭水化物": "139g",
      "食塩相当量": "7.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_chige_rosu_hp_261104.html"
  ],
  [
    "豚バラ野菜豆腐キムチチゲ海鮮３種盛り（カキ２個・アジ１枚・海老１尾）定食",
    1290,
    {
      "カロリー": "1603kcal",
      "たんぱく質": "53.7g",
      "脂質": "89.6g",
      "炭水化物": "150.6g",
      "食塩相当量": "8.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/tei_chige_kaisen_hp_261104.html"
  ],
  [
    "カキフライ（5個）定食",
    1030,
    {
      "カロリー": "894kcal",
      "たんぱく質": "16.9g",
      "脂質": "39.6g",
      "炭水化物": "121.5g",
      "食塩相当量": "3.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_kaki5_hp_260916.html"
  ],
  [
    "たっぷりカキフライ（7個）定食",
    1290,
    {
      "カロリー": "1071kcal",
      "たんぱく質": "20.3g",
      "脂質": "52.5g",
      "炭水化物": "133.3g",
      "食塩相当量": "4.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_kaki7_hp_260916.html"
  ],
  [
    "アジフライ（2枚）定食",
    930,
    {
      "カロリー": "925kcal",
      "たんぱく質": "29.4g",
      "脂質": "38.9g",
      "炭水化物": "119.9g",
      "食塩相当量": "3.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_aji_hp_260916.html"
  ],
  [
    "ロースかつ＆カキフライ（2個）定食",
    1030,
    {
      "カロリー": "1072kcal",
      "たんぱく質": "30.7g",
      "脂質": "50.7g",
      "炭水化物": "127.7g",
      "食塩相当量": "3.8g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_kaki_hp_260916.html"
  ],
  [
    "ロースかつ＆アジフライ（1枚）定食",
    1030,
    {
      "カロリー": "1131kcal",
      "たんぱく質": "37.8g",
      "脂質": "53.5g",
      "炭水化物": "129.8g",
      "食塩相当量": "4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_aji_hp_260916.html"
  ],
  [
    "海鮮盛合せ定食（カキ2個・アジ１枚・海老１尾）",
    1030,
    {
      "カロリー": "1042kcal",
      "たんぱく質": "27.7g",
      "脂質": "49.9g",
      "炭水化物": "125.1g",
      "食塩相当量": "4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_kaisen_ebi1_hp_260916.html"
  ],
  [
    "カキフライとじ丼 並盛",
    930,
    {
      "カロリー": "922kcal",
      "たんぱく質": "27.7g",
      "脂質": "36.7g",
      "炭水化物": "120g",
      "食塩相当量": "5.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_kaki_hp_260916.html"
  ],
  [
    "カキフライとじ丼 大盛",
    1010,
    {
      "カロリー": "1100kcal",
      "たんぱく質": "31.3g",
      "脂質": "37g",
      "炭水化物": "161.1g",
      "食塩相当量": "7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_kaki_hp_260916.html"
  ],
  [
    "いくらのせサーモンレアかつ定食",
    1590,
    {
      "カロリー": "993kcal",
      "たんぱく質": "33.3g",
      "脂質": "46.6g",
      "炭水化物": "115.5g",
      "食塩相当量": "6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_ikura_salmonrare_hp_261202.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ定食",
    990,
    {
      "カロリー": "984kcal",
      "たんぱく質": "33.6g",
      "脂質": "43.3g",
      "炭水化物": "119.5g",
      "食塩相当量": "4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”鬼おろしポン酢ロースかつ定食",
    1090,
    {
      "カロリー": "1015kcal",
      "たんぱく質": "34.9g",
      "脂質": "43.4g",
      "炭水化物": "126g",
      "食塩相当量": "5.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_rosu_oni_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”味噌ロースかつ定食",
    1090,
    {
      "カロリー": "1079kcal",
      "たんぱく質": "36.1g",
      "脂質": "45.8g",
      "炭水化物": "134g",
      "食塩相当量": "6.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_rosu_miso_hp_261125.html"
  ],
  [
    "豚バラ野菜豆腐キムチチゲ“国産ゆめの大地”ロースかつ定食",
    1390,
    {
      "カロリー": "1562kcal",
      "たんぱく質": "60.6g",
      "脂質": "83.1g",
      "炭水化物": "149.2g",
      "食塩相当量": "8.8g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_chige_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ定食",
    1290,
    {
      "カロリー": "1205kcal",
      "たんぱく質": "44.2g",
      "脂質": "60.3g",
      "炭水化物": "126.4g",
      "食塩相当量": "4.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_ribu_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”鬼おろしポン酢超厚切りリブロースかつ定食",
    1390,
    {
      "カロリー": "1237kcal",
      "たんぱく質": "45.5g",
      "脂質": "60.4g",
      "炭水化物": "132.9g",
      "食塩相当量": "6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_ribu_rosu_oni_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”味噌超厚切りリブロースかつ定食",
    1390,
    {
      "カロリー": "1301kcal",
      "たんぱく質": "46.7g",
      "脂質": "62.8g",
      "炭水化物": "140.9g",
      "食塩相当量": "6.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_yumenodaichi_ribu_rosu_miso_hp_261125.html"
  ],
  [
    "豚バラ野菜豆腐キムチチゲ“国産ゆめの大地”超厚切りリブロースかつ定食",
    1690,
    {
      "カロリー": "1783kcal",
      "たんぱく質": "71.2g",
      "脂質": "100.1g",
      "炭水化物": "156.1g",
      "食塩相当量": "9.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_chige_yumenodaichi_ribu_rosu_hp_261125.html"
  ],
  [
    "極厚“レア”ヒレかつ定食",
    1390,
    {
      "カロリー": "970kcal",
      "たんぱく質": "52.5g",
      "脂質": "35.3g",
      "炭水化物": "114.4g",
      "食塩相当量": "6.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_rare_hire_hp_261118.html"
  ],
  [
    "豚バラ野菜豆腐キムチチゲロースかつ定食",
    1090,
    {
      "カロリー": "1391kcal",
      "たんぱく質": "52.7g",
      "脂質": "71.4g",
      "炭水化物": "139g",
      "食塩相当量": "7.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_chige_rosu_hp_261104.html"
  ],
  [
    "カキフライ（5個）定食",
    1030,
    {
      "カロリー": "894kcal",
      "たんぱく質": "16.9g",
      "脂質": "39.6g",
      "炭水化物": "121.5g",
      "食塩相当量": "3.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_kaki5_hp_260916.html"
  ],
  [
    "たっぷりカキフライ（7個）定食",
    1290,
    {
      "カロリー": "1071kcal",
      "たんぱく質": "20.3g",
      "脂質": "52.5g",
      "炭水化物": "133.3g",
      "食塩相当量": "4.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_kaki7_hp_260916.html"
  ],
  [
    "アジフライ（2枚）定食",
    930,
    {
      "カロリー": "925kcal",
      "たんぱく質": "29.4g",
      "脂質": "38.9g",
      "炭水化物": "119.9g",
      "食塩相当量": "3.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_aji_hp_260916.html"
  ],
  [
    "ロースかつ定食",
    690,
    {
      "カロリー": "830kcal",
      "たんぱく質": "26.8g",
      "脂質": "31.8g",
      "炭水化物": "113.4g",
      "食塩相当量": "2.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_rosu_hp_260506.html"
  ],
  [
    "鬼おろしポン酢ロースかつ定食",
    790,
    {
      "カロリー": "861kcal",
      "たんぱく質": "28.1g",
      "脂質": "31.9g",
      "炭水化物": "120g",
      "食塩相当量": "4.2g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_oroshipon_rosu_hp_260506.html"
  ],
  [
    "味噌ロースかつ定食",
    790,
    {
      "カロリー": "925kcal",
      "たんぱく質": "29.3g",
      "脂質": "34.3g",
      "炭水化物": "127.9g",
      "食塩相当量": "4.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_miso_rosu_hp_260506.html"
  ],
  [
    "ダブルロースかつ定食",
    1050,
    {
      "カロリー": "1272kcal",
      "たんぱく質": "45.6g",
      "脂質": "62.2g",
      "炭水化物": "137.4g",
      "食塩相当量": "3.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/mori_w_rosu_hp_260506.html"
  ],
  [
    "ダブル鬼おろしポン酢ロースかつ定食",
    1150,
    {
      "カロリー": "1303kcal",
      "たんぱく質": "47g",
      "脂質": "62.2g",
      "炭水化物": "143.9g",
      "食塩相当量": "5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/mori_w_rosu_oroshipon_hp_260506.html"
  ],
  [
    "ダブル味噌ロースかつ定食",
    1150,
    {
      "カロリー": "1367kcal",
      "たんぱく質": "48.1g",
      "脂質": "64.7g",
      "炭水化物": "151.9g",
      "食塩相当量": "5.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/mori_w_rosu_miso_hp_260506.html"
  ],
  [
    "本格唐揚げ定食（5個）",
    890,
    {
      "カロリー": "994kcal",
      "たんぱく質": "36.4g",
      "脂質": "44.7g",
      "炭水化物": "117.1g",
      "食塩相当量": "5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_karaage5_hp_260708.html"
  ],
  [
    "本格唐揚げ定食（8個）",
    1160,
    {
      "カロリー": "1275kcal",
      "たんぱく質": "53.4g",
      "脂質": "61.8g",
      "炭水化物": "133g",
      "食塩相当量": "6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_karaage8_hp_260708.html"
  ],
  [
    "鬼おろしポン酢本格唐揚げ定食（5個）",
    930,
    {
      "カロリー": "887kcal",
      "たんぱく質": "37.6g",
      "脂質": "30g",
      "炭水化物": "122.5g",
      "食塩相当量": "6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_oroshipon_karaage5_hp_260708.html"
  ],
  [
    "鬼おろしポン酢本格唐揚げ定食（8個）",
    1190,
    {
      "カロリー": "1168kcal",
      "たんぱく質": "54.6g",
      "脂質": "47g",
      "炭水化物": "138.4g",
      "食塩相当量": "7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/teishoku/tei_oroshipon_karaage8_hp_260708.html"
  ],
  [
    "サーモンレアかつ＆ロースかつ定食",
    1190,
    {
      "カロリー": "1028kcal",
      "たんぱく質": "37.8g",
      "脂質": "44.3g",
      "炭水化物": "124.6g",
      "食塩相当量": "4.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_salmonrare_rosu_hp_261202.html"
  ],
  [
    "サーモンレアかつ＆“国産ゆめの大地”ロースかつ定食",
    1490,
    {
      "カロリー": "1182kcal",
      "たんぱく質": "44.6g",
      "脂質": "55.8g",
      "炭水化物": "130.6g",
      "食塩相当量": "6.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_salmonrare_yumenodaichi_rosu_hp_261202.html"
  ],
  [
    "サーモンレアかつ＆“国産ゆめの大地”超厚切りリブロースかつ定食",
    1790,
    {
      "カロリー": "1403kcal",
      "たんぱく質": "55.2g",
      "脂質": "72.8g",
      "炭水化物": "137.6g",
      "食塩相当量": "6.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_salmonrare_yumenodaichi_ribu_hp_261202.html"
  ],
  [
    "豪華海鮮盛合せ（カキ２個・アジ１枚・サーモンレアかつ1枚・海老１尾）定食",
    1390,
    {
      "カロリー": "1240kcal",
      "たんぱく質": "38.8g",
      "脂質": "62.4g",
      "炭水化物": "136.2g",
      "食塩相当量": "6.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_gouka_kaisen_salmonrare_ebi_hp_261202.html"
  ],
  [
    "海鮮盛合せ（カキ２個・アジ１枚・サーモンレアかつ1枚）定食",
    1290,
    {
      "カロリー": "1064kcal",
      "たんぱく質": "33.4g",
      "脂質": "48.5g",
      "炭水化物": "128.9g",
      "食塩相当量": "6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_kaisen_salmonrare_hp_261202.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆海老フライ（1尾）定食",
    1270,
    {
      "カロリー": "1225kcal",
      "たんぱく質": "39.5g",
      "脂質": "63.3g",
      "炭水化物": "129.2g",
      "食塩相当量": "5.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_ebi1_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆海老フライ（2尾）定食",
    1550,
    {
      "カロリー": "1401kcal",
      "たんぱく質": "45g",
      "脂質": "77.2g",
      "炭水化物": "136.5g",
      "食塩相当量": "5.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_ebi2_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆カキフライ（2個）定食",
    1330,
    {
      "カロリー": "1404kcal",
      "たんぱく質": "50.7g",
      "脂質": "75.2g",
      "炭水化物": "136.5g",
      "食塩相当量": "5.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_kaki_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆アジフライ（1枚）定食",
    1330,
    {
      "カロリー": "1226kcal",
      "たんぱく質": "37.5g",
      "脂質": "62.2g",
      "炭水化物": "133.7g",
      "食塩相当量": "5.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_aji_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”ロースかつ＆唐揚げ定食",
    1290,
    {
      "カロリー": "1285kcal",
      "たんぱく質": "44.6g",
      "脂質": "65g",
      "炭水化物": "135.8g",
      "食塩相当量": "5.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_rosu_karaage_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆海老フライ（1尾）定食",
    1570,
    {
      "カロリー": "1447kcal",
      "たんぱく質": "50.1g",
      "脂質": "80.2g",
      "炭水化物": "136.1g",
      "食塩相当量": "5.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_ebi1_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆海老フライ（2尾）定食",
    1850,
    {
      "カロリー": "1623kcal",
      "たんぱく質": "55.5g",
      "脂質": "94.1g",
      "炭水化物": "143.5g",
      "食塩相当量": "5.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_ebi2_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆カキフライ（2個）定食",
    1630,
    {
      "カロリー": "1447kcal",
      "たんぱく質": "48.1g",
      "脂質": "79.2g",
      "炭水化物": "140.6g",
      "食塩相当量": "5.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_kaki_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆アジフライ（1枚）定食",
    1630,
    {
      "カロリー": "1507kcal",
      "たんぱく質": "55.2g",
      "脂質": "82g",
      "炭水化物": "142.8g",
      "食塩相当量": "5.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_aji_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”超厚切りリブロースかつ＆唐揚げ定食",
    1590,
    {
      "カロリー": "1625kcal",
      "たんぱく質": "61.3g",
      "脂質": "92.2g",
      "炭水化物": "143.4g",
      "食塩相当量": "6.2g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_yumenodaichi_ribu_rosu_karaage_hp_261125.html"
  ],
  [
    "ロースかつ＆極厚“レア”ヒレかつ定食",
    1590,
    {
      "カロリー": "1412kcal",
      "たんぱく質": "71.3g",
      "脂質": "65.6g",
      "炭水化物": "138.3g",
      "食塩相当量": "7.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_rare_hire_hp_261118.html"
  ],
  [
    "豚バラ野菜豆腐キムチチゲ海鮮３種盛り（カキ２個・アジ１枚・海老１尾）定食",
    1290,
    {
      "カロリー": "1603kcal",
      "たんぱく質": "53.7g",
      "脂質": "89.6g",
      "炭水化物": "150.6g",
      "食塩相当量": "8.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/tei_chige_kaisen_hp_261104.html"
  ],
  [
    "ロースかつ＆カキフライ（2個）定食",
    1030,
    {
      "カロリー": "1072kcal",
      "たんぱく質": "30.7g",
      "脂質": "50.7g",
      "炭水化物": "127.7g",
      "食塩相当量": "3.8g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_kaki_hp_260916.html"
  ],
  [
    "ロースかつ＆アジフライ（1枚）定食",
    1030,
    {
      "カロリー": "1131kcal",
      "たんぱく質": "37.8g",
      "脂質": "53.5g",
      "炭水化物": "129.8g",
      "食塩相当量": "4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_aji_hp_260916.html"
  ],
  [
    "海鮮盛合せ定食（カキ2個・アジ１枚・海老１尾）",
    1030,
    {
      "カロリー": "1042kcal",
      "たんぱく質": "27.7g",
      "脂質": "49.9g",
      "炭水化物": "125.1g",
      "食塩相当量": "4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_kaisen_ebi1_hp_260916.html"
  ],
  [
    "ロースかつ＆海老フライ（1尾）定食",
    970,
    {
      "カロリー": "1071kcal",
      "たんぱく質": "32.7g",
      "脂質": "51.8g",
      "炭水化物": "123.2g",
      "食塩相当量": "3.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_ebi1_hp_260506.html"
  ],
  [
    "ロースかつ＆海老フライ（2尾）定食",
    1250,
    {
      "カロリー": "1247kcal",
      "たんぱく質": "38.1g",
      "脂質": "65.7g",
      "炭水化物": "130.5g",
      "食塩相当量": "3.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_ebi2_hp_260506.html"
  ],
  [
    "ロースかつ＆本格唐揚げ定食",
    990,
    {
      "カロリー": "1249kcal",
      "たんぱく質": "43.9g",
      "脂質": "63.7g",
      "炭水化物": "130.5g",
      "食塩相当量": "4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/moriawase/mori_rosu_kara_hp_260708.html"
  ],
  [
    "“国産ゆめの大地”かけかつ丼 並盛",
    990,
    {
      "カロリー": "1165kcal",
      "たんぱく質": "46.6g",
      "脂質": "52.9g",
      "炭水化物": "126.3g",
      "食塩相当量": "5.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "“国産ゆめの大地”かけかつ丼 大盛",
    1070,
    {
      "カロリー": "1344kcal",
      "たんぱく質": "50.2g",
      "脂質": "53.2g",
      "炭水化物": "167.3g",
      "食塩相当量": "6.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "カキフライとじ丼 並盛",
    930,
    {
      "カロリー": "922kcal",
      "たんぱく質": "27.7g",
      "脂質": "36.7g",
      "炭水化物": "120g",
      "食塩相当量": "5.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_kaki_hp_260916.html"
  ],
  [
    "カキフライとじ丼 大盛",
    1010,
    {
      "カロリー": "1100kcal",
      "たんぱく質": "31.3g",
      "脂質": "37g",
      "炭水化物": "161.1g",
      "食塩相当量": "7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_kaki_hp_260916.html"
  ],
  [
    "ロースかつ丼 並盛",
    690,
    {
      "カロリー": "1011kcal",
      "たんぱく質": "39.8g",
      "脂質": "41.4g",
      "炭水化物": "120.2g",
      "食塩相当量": "5.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_rosu_hp_260506.html"
  ],
  [
    "ロースかつ丼 大盛",
    770,
    {
      "カロリー": "1190kcal",
      "たんぱく質": "43.3g",
      "脂質": "41.7g",
      "炭水化物": "161.3g",
      "食塩相当量": "6.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_rosu_hp_260506.html"
  ],
  [
    "味噌ロースかつ丼 並盛",
    690,
    {
      "カロリー": "913kcal",
      "たんぱく質": "28.5g",
      "脂質": "34.2g",
      "炭水化物": "124.8g",
      "食塩相当量": "4.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_rosu_miso_hp_260506.html"
  ],
  [
    "味噌ロースかつ丼 大盛",
    770,
    {
      "カロリー": "1069kcal",
      "たんぱく質": "31g",
      "脂質": "34.5g",
      "炭水化物": "161.9g",
      "食塩相当量": "4.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/donburi/don_rosu_miso_hp_260506.html"
  ],
  [
    "お子様プレート",
    500,
    {
      "カロリー": "814kcal",
      "たんぱく質": "18.5g",
      "脂質": "29.3g",
      "炭水化物": "124g",
      "食塩相当量": "1.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/sumikko/sumikko_okosama_hp_261117.html"
  ],
  [
    "マミー",
    100,
    {
      "カロリー": "91kcal",
      "たんぱく質": "0.8g",
      "脂質": "0g",
      "炭水化物": "22.1g",
      "食塩相当量": "0～0.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/okosama/okosama_mammy_hp_230222.html"
  ],
  [
    "単品サーモンレアかつ",
    590,
    {
      "カロリー": "198kcal",
      "たんぱく質": "11.1g",
      "脂質": "12.5g",
      "炭水化物": "11.2g",
      "食塩相当量": "2.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_salmonrare_hp_261202.html"
  ],
  [
    "単品“国産ゆめの大地”ロースかつ",
    790,
    {
      "カロリー": "596kcal",
      "たんぱく質": "25.7g",
      "脂質": "41.8g",
      "炭水化物": "30g",
      "食塩相当量": "2.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_yumenodaichi_rosu_hp_261125.html"
  ],
  [
    "単品“国産ゆめの大地”超厚切りリブロースかつ",
    1090,
    {
      "カロリー": "818kcal",
      "たんぱく質": "36.3g",
      "脂質": "58.8g",
      "炭水化物": "36.9g",
      "食塩相当量": "2.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_yumenodaichi_ribu_rosu_hp_261125.html"
  ],
  [
    "単品極厚“レア”ヒレかつ",
    1190,
    {
      "カロリー": "582kcal",
      "たんぱく質": "44.6g",
      "脂質": "33.8g",
      "炭水化物": "24.9g",
      "食塩相当量": "4.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_rare_hire_hp_261118.html"
  ],
  [
    "【惣菜セット】ロースかつ１枚＋カキフライ２個＋ハーフ皮付きポテト",
    490,
    {
      "カロリー": "774kcal",
      "たんぱく質": "24.3g",
      "脂質": "51.9g",
      "炭水化物": "55g",
      "食塩相当量": "1.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_set_nebiki_rosu1_kaki2_hp_261007.html"
  ],
  [
    "【惣菜セット】ロースかつ１枚＋アジフライ１枚＋ハーフ皮付きポテト",
    490,
    {
      "カロリー": "833kcal",
      "たんぱく質": "31.4g",
      "脂質": "54.7g",
      "炭水化物": "57g",
      "食塩相当量": "1.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_set_nebiki_rosu1_aji1_hp_261007.html"
  ],
  [
    "【惣菜セット】アジフライ１枚＋カキフライ２個＋海老フライ１尾＋ハーフ皮付きポテト",
    490,
    {
      "カロリー": "744kcal",
      "たんぱく質": "21.3g",
      "脂質": "51.1g",
      "炭水化物": "52g",
      "食塩相当量": "1.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_set_nebiki_aji1_kaki2_ebi1_hp_261007.html"
  ],
  [
    "【惣菜セット】ロースかつ１枚＋海老フライ１尾＋ハーフ皮付きポテト",
    490,
    {
      "カロリー": "773kcal",
      "たんぱく質": "26.3g",
      "脂質": "52.9g",
      "炭水化物": "50g",
      "食塩相当量": "1.2g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_set_nebiki_rosu1_ebi1_hp_261007.html"
  ],
  [
    "【惣菜セット】ロースかつ１枚＋本格唐揚げ３個＋ハーフ皮付きポテト",
    490,
    {
      "カロリー": "878kcal",
      "たんぱく質": "37.9g",
      "脂質": "56.1g",
      "炭水化物": "59g",
      "食塩相当量": "2.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_set_nebiki_rosu1_kara3_hp_261007.html"
  ],
  [
    "【惣菜セット】倍盛）ロースかつ２枚＋海老フライ２尾＋ハーフ皮付きポテト",
    890,
    {
      "カロリー": "1392kcal",
      "たんぱく質": "50.6g",
      "脂質": "97.2g",
      "炭水化物": "82g",
      "食塩相当量": "2.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_set_nebiki_baimori_rosu2_ebi2_hp_261007.html"
  ],
  [
    "【惣菜セット】倍盛）ロースかつ２枚＋本格唐揚げ６個＋ハーフ皮付きポテト",
    890,
    {
      "カロリー": "1601kcal",
      "たんぱく質": "73.8g",
      "脂質": "103.5g",
      "炭水化物": "99g",
      "食塩相当量": "4.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_set_nebiki_baimori_rosu2_kara6_hp_261007.html"
  ],
  [
    "単品カキフライ（2個）",
    400,
    {
      "カロリー": "177kcal",
      "たんぱく質": "3.4g",
      "脂質": "12.9g",
      "炭水化物": "11.9g",
      "食塩相当量": "0.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_kaki2_hp_260916.html"
  ],
  [
    "単品アジフライ（1枚）",
    350,
    {
      "カロリー": "236kcal",
      "たんぱく質": "10.5g",
      "脂質": "15.7g",
      "炭水化物": "14g",
      "食塩相当量": "0.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_aji_hp_260916.html"
  ],
  [
    "単品ロースかつ（1枚）",
    390,
    {
      "カロリー": "442kcal",
      "たんぱく質": "18.9g",
      "脂質": "30.3g",
      "炭水化物": "23.9g",
      "食塩相当量": "0.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_rosu_nami1_hp_260506.html"
  ],
  [
    "単品コロッケ（1個）",
    90,
    {
      "カロリー": "157kcal",
      "たんぱく質": "2.2g",
      "脂質": "10.3g",
      "炭水化物": "13.9g",
      "食塩相当量": "0.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_korokke1_hp_240809.html"
  ],
  [
    "単品海老フライ（1尾）",
    300,
    {
      "カロリー": "176kcal",
      "たんぱく質": "5.4g",
      "脂質": "13.9g",
      "炭水化物": "7.3g",
      "食塩相当量": "0.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_ebi1_hp_220502.html"
  ],
  [
    "ハーフ皮付きポテト",
    200,
    {
      "カロリー": "165kcal",
      "たんぱく質": "2.2g",
      "脂質": "8.7g",
      "炭水化物": "21g",
      "食塩相当量": "0.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_half_wedgespotatofry_hp_260930.html"
  ],
  [
    "皮付きポテトフライ",
    390,
    {
      "カロリー": "331kcal",
      "たんぱく質": "4.4g",
      "脂質": "17.4g",
      "炭水化物": "43g",
      "食塩相当量": "0.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_wedgespotatofry_hp_260930.html"
  ],
  [
    "単品本格唐揚げ（1個）",
    120,
    {
      "カロリー": "94kcal",
      "たんぱく質": "5.7g",
      "脂質": "5.7g",
      "炭水化物": "5.3g",
      "食塩相当量": "0.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_honkaku_kara1_hp_230830.html"
  ],
  [
    "単品本格唐揚げ（3個）",
    350,
    {
      "カロリー": "281kcal",
      "たんぱく質": "17g",
      "脂質": "17g",
      "炭水化物": "15.9g",
      "食塩相当量": "1.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_kara3_hp_230913.html"
  ],
  [
    "単品本格唐揚げ（5個）",
    550,
    {
      "カロリー": "468kcal",
      "たんぱく質": "28.4g",
      "脂質": "28.4g",
      "炭水化物": "26.5g",
      "食塩相当量": "2.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_kara5_hp_230913.html"
  ],
  [
    "単品本格唐揚げ（8個）",
    810,
    {
      "カロリー": "749kcal",
      "たんぱく質": "45.4g",
      "脂質": "45.4g",
      "炭水化物": "42.3g",
      "食塩相当量": "4.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/souzai/souzai_kara8_hp_230913.html"
  ],
  [
    "単品豚汁（店内）",
    200,
    {
      "カロリー": "144kcal",
      "たんぱく質": "7.4g",
      "脂質": "7.2g",
      "炭水化物": "12.4g",
      "食塩相当量": "3.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_tonjiru_hp_260930.html"
  ],
  [
    "単品豚汁（弁当）",
    290,
    {
      "カロリー": "144kcal",
      "たんぱく質": "7.4g",
      "脂質": "7.2g",
      "炭水化物": "12.4g",
      "食塩相当量": "3.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_tonjiru_takeout_hp_260930.html"
  ],
  [
    "単品　豚バラ野菜豆腐キムチチゲ",
    590,
    {
      "カロリー": "535kcal",
      "たんぱく質": "22.6g",
      "脂質": "35.6g",
      "炭水化物": "33.3g",
      "食塩相当量": "6.2g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_chige_hp_261104.html"
  ],
  [
    "単品マヨネーズ",
    80,
    {
      "カロリー": "139kcal",
      "たんぱく質": "0.1g",
      "脂質": "14.8g",
      "炭水化物": "1.1g",
      "食塩相当量": "0.4g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_sauce_mayo_hp_260708.html"
  ],
  [
    "タルタルソース",
    60,
    {
      "カロリー": "66kcal",
      "たんぱく質": "0.5g",
      "脂質": "6g",
      "炭水化物": "2.4g",
      "食塩相当量": "0.8g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_tarutaru_hp_240809.html"
  ],
  [
    "鬼おろしポン酢",
    140,
    {
      "カロリー": "32kcal",
      "たんぱく質": "1.4g",
      "脂質": "0.1g",
      "炭水化物": "6.5g",
      "食塩相当量": "1.7g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_oroshipon_hp_240809.html"
  ],
  [
    "味噌ソース",
    140,
    {
      "カロリー": "95kcal",
      "たんぱく質": "2.5g",
      "脂質": "2.5g",
      "炭水化物": "14.5g",
      "食塩相当量": "2.1g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_miso_sauce_hp_240809.html"
  ],
  [
    "単品生玉子",
    100,
    {
      "カロリー": "71kcal",
      "たんぱく質": "5.8g",
      "脂質": "4.8g",
      "炭水化物": "0.1g",
      "食塩相当量": "0.2g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_namatamago_hp_260902.html"
  ],
  [
    "トッピングポテサラ",
    90,
    {
      "カロリー": "92kcal",
      "たんぱく質": "1g",
      "脂質": "5.6g",
      "炭水化物": "9.2g",
      "食塩相当量": "0.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_topping_potesara_hp_240809.html"
  ],
  [
    "ミニポテキャベ",
    100,
    {
      "カロリー": "56kcal",
      "たんぱく質": "1.2g",
      "脂質": "2.9g",
      "炭水化物": "7.2g",
      "食塩相当量": "0.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_potecabe_mini_hp_240809.html"
  ],
  [
    "千切りキャベツ",
    100,
    {
      "カロリー": "17kcal",
      "たんぱく質": "1g",
      "脂質": "0.2g",
      "炭水化物": "4.2g",
      "食塩相当量": "0g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_cabbage_hp_250221.html"
  ],
  [
    "ポテキャベ",
    170,
    {
      "カロリー": "109kcal",
      "たんぱく質": "2.1g",
      "脂質": "5.8g",
      "炭水化物": "13.3g",
      "食塩相当量": "0.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_potecabe_hp_240809.html"
  ],
  [
    "トッピングソーセージ（1本）",
    90,
    {
      "カロリー": "87kcal",
      "たんぱく質": "3.5g",
      "脂質": "7.5g",
      "炭水化物": "0.8g",
      "食塩相当量": "0.5g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_sausage1_hp_240809.html"
  ],
  [
    "浅漬けお新香",
    100,
    {
      "カロリー": "17kcal",
      "たんぱく質": "0.2g",
      "脂質": "0g",
      "炭水化物": "3.8g",
      "食塩相当量": "0.9g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_oshinko_hp_250618.html"
  ],
  [
    "単品ふりかけ（さけ）",
    60,
    {
      "カロリー": "11kcal",
      "たんぱく質": "0.5g",
      "脂質": "0.6g",
      "炭水化物": "1.1g",
      "食塩相当量": "0.3g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_hurikake_sake_hp_240809.html"
  ],
  [
    "単品ふりかけ（たまご）",
    60,
    {
      "カロリー": "11kcal",
      "たんぱく質": "0.4g",
      "脂質": "0.5g",
      "炭水化物": "1.2g",
      "食塩相当量": "0.2g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_hurikake_tamago_hp_240809.html"
  ],
  [
    "冷奴",
    100,
    {
      "カロリー": "85kcal",
      "たんぱく質": "7.1g",
      "脂質": "4.4g",
      "炭水化物": "4.4g",
      "食塩相当量": "0g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_hiyayakko_hp_220502.html"
  ],
  [
    "納豆",
    100,
    {
      "カロリー": "80kcal",
      "たんぱく質": "6.4g",
      "脂質": "3.9g",
      "炭水化物": "6.4g",
      "食塩相当量": "0.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_nato_hp_220502.html"
  ],
  [
    "目玉焼き＆ソーセージ",
    210,
    {
      "カロリー": "246kcal",
      "たんぱく質": "15.1g",
      "脂質": "19g",
      "炭水化物": "1.1g",
      "食塩相当量": "0.8g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_eggssg_hp_240809.html"
  ],
  [
    "ライス",
    220,
    {
      "カロリー": "343kcal",
      "たんぱく質": "5.5g",
      "脂質": "0.7g",
      "炭水化物": "81.6g",
      "食塩相当量": "0g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_rice_hp_250221.html"
  ],
  [
    "みそ汁",
    90,
    {
      "カロリー": "28kcal",
      "たんぱく質": "1.4g",
      "脂質": "0.7g",
      "炭水化物": "3.7g",
      "食塩相当量": "1.6g"
    },
    "https://www.matsuyafoods.co.jp/matsunoya/menu/side_menu/side_misoshiru_hp_240809.html"
  ]
];