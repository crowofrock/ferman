// Açılış (1891) ve Bozok (1853). [Türkçe, İngilizce]
import * as T from './metin.js';
const B = 'boran', X = 'halil0', BB = 'baba0', N = 'ana0', D = 'done0', MU = 'muhtar0', K = 'katip0', Z = 'zaptiye0', M = 'mestan0', C = 'halil12', E = 'elif', KD = 'kadin0', KA = 'kadin1', CO = 'cocuk0', OB = 'obali0', TE = 'tellal0', AL = 'alici0', KB = 'boran0';
const L = (k, tr, en) => ({ k, t: [tr, en] }), S = (tr, en, d = [], e) => ({ t: [tr, en], d, e });
Object.assign(T.Y.kim, {
  halil0: ['Ağabeyin Halil', 'Your brother Halil'], baba0: ['Baban', 'Your father'], ana0: ['Anan Hatun', 'Your mother Hatun'], done0: ['Kardeşin Döne', 'Your sister Döne'], boran0: ['Kardeşin Boran', 'Your brother Boran'],
  muhtar0: ['Muhtar', 'Village headman'], katip0: ['Kâtip', 'Clerk'], zaptiye0: ['Zaptiye', 'Gendarme'], mestan0: ['Mestan Emmi', 'Uncle Mestan'], kadin0: ['Kadın', 'Woman'], kadin1: ['Çocuğun annesi', 'The boy’s mother'], cocuk0: ['Çocuk', 'Little boy'], obali0: ['Obadan biri', 'A man from the oba'], tellal0: ['Tellal', 'Auctioneer'], alici0: ['Alan adam', 'The buyer'],
});
Object.assign(T.Y, {
  gun0No: ['Önce', 'Before'], gun0Ad: ['Bozok', 'Bozok'], gun0Ne: ['Güz 1853. Boran on beş yaşında. Obayı köylere dağıtıyorlar.', 'Autumn 1853. Boran is fifteen. The oba is being split up among villages.'],
  uzan0: ['Anahtara bak', 'Look at the key'], ilit0: ['Suyu ateşte ılıt', 'Warm the water by the fire'], suVer0: ['Alaca’ya su ver', 'Give Alaca water'], otur0: ['Halil’in yanına otur', 'Sit by Halil'],
  ana0s: ['Anan mı?', 'Is that your mother?'], elTut0: ['Çocuğun elinden tut', 'Take the boy’s hand'], direk0: ['Direğin ucundan tut', 'Hold the end of the pole'], kaldir0: ['Direği kaldır', 'Raise the pole'], as0: ['Çulu kapıya as', 'Hang the blanket in the doorway'],
  ip0: ['İpi babandan al', 'Take the rope from your father'], cek0: ['İpi çek', 'Pull the rope'], kar0: ['Bezi karla ıslat', 'Wet the cloth with snow'], koy0: ['Bezi babanın alnına koy', 'Lay the cloth on your father’s forehead'], cul0: ['Çulu tut', 'Hold the blanket down'], kep0: ['Kepeneği Halil’e ört', 'Put the cloak over Halil'], odun0: ['Ateşe odun at', 'Put wood on the fire'], yat0: ['Babanın yanına uzan', 'Lie down beside your father'],
  in0: ['Direği aşağıdan tut', 'Take the pole from below'], kalk0: ['Ayağa kalk', 'Get back up'],
  yavas0: ['Yavaş yürüyebilirsin', 'You can walk slowly'], durma0: ['Ama duramazsın. Kâtip bekliyor.', 'But you can’t stop. The clerk is waiting.'], halil0b: ['Şimdi Halil’sin', 'You are Halil now'], halil0n: ['Boran sırtında.', 'Boran is on your back.'],
});
Object.assign(T.KART, {
  ocak0: [['1891 güzü, Sarız. Elif’in evi, gece.', 'Autumn 1891, Sarız. Elif’s house, at night.']],
  ates0: [['Otuz sekiz yıl önce. 1853 güzü, Bozok yolu.', 'Thirty-eight years earlier. Autumn 1853, on the road to Bozok.'], ['Boran on beş, ağabeyi Halil yirmi iki yaşında.', 'Boran is fifteen. His brother Halil is twenty-two.']],
  meydan0: [['Devletin defterinde şöyle yazıyordu: “{oba} obası, on yedi hane, Bozok köylerine yerleştirildi.”', 'The state’s register said: “{oba} oba, seventeen households, settled in the villages of Bozok.”'], ['Her köye iki üç hane verdiler.', 'Each village was given two or three households.']],
  ahir0: [['Çadırı ahırın yanına kurdular. Üç gün sonra kâtip geri geldi.', 'They put up their tent beside the barn. Three days later the clerk came back.']],
  at0: [['Kasım ayı. Köye vergi memuru geldi.', 'November. The tax officials came to the village.']],
  kis0: [['Ocak ayı. İki haftadır kar yağıyor.', 'January. It has been snowing for two weeks.'], ['Boran’ın babası üç gündür ateşler içinde yatıyor.', 'Boran’s father has been burning with fever for three days.']],
  gece0: [['Mart ayı. Karlar erimeden kaçmaya karar verdiler.', 'March. They decided to run before the snow melted.']],
  kacis0: [['Gündüz saklanıp gece yürüdüler. Güneye indikçe kar azaldı.', 'They hid by day and walked by night. The snow thinned out as they went south.'], ['Altıncı gece geçide geldiler.', 'On the sixth night they reached the pass.']],
  son0: [['On iki yıl sonra. Çukurova.', 'Twelve years later. The Çukurova plain.'], ['Boran yirmi yedi yaşında. Halil evlendi, bir kızı var. Adı Elif.', 'Boran is twenty-seven. Halil has married and has a daughter. Her name is Elif.']],
});
Object.assign(T.GOREV, {
  o0_uzan: ['Dedenin boynundaki anahtara bak', 'Look at the key around Grandad’s neck'], o0_su: ['Kovadaki suyu ateşte ılıt', 'Warm the bucket of water by the fire'], o0_ver: ['Suyu Alaca’ya götür', 'Take the water to Alaca'], o0_otur: ['Ateşin başına dön', 'Go back to the fire'],
  m0_ara: ['Kalabalıkta ananı bul', 'Find your mother in the crowd'], m0_cocuk: ['Ağlayan çocuğa bak', 'See why the little boy is crying'], m0_gotur: ['Çocuğu annesine götür', 'Take the boy to his mother'], m0_bul: ['Anan çeşmenin yanında', 'Your mother is by the fountain'],
  h0_bak: ['Ailenin yanında dur', 'Stay with your family'], h0_direk: ['Direği vermeyin', 'Don’t let them take the pole'], h0_kaldir: ['Direği Halil’le dama kaldır', 'Raise the pole to the roof with Halil'], h0_as: ['Muhtarın getirdiği çulu kapıya as', 'Hang the headman’s blanket in the doorway'],
  t0_ip: ['Alaca’nın ipini babandan al', 'Take Alaca’s rope from your father'], t0_gotur: ['Alaca’yı meydana götür', 'Take Alaca to the square'], t0_cek: ['Alaca durdu. İpi çek', 'Alaca has stopped. Pull the rope'],
  k0_kar: ['Kapıdaki karla bezi ıslat', 'Wet the cloth with snow from the doorway'], k0_koy: ['Bezi babanın alnına koy', 'Lay the cloth on your father’s forehead'], k0_cul: ['Rüzgâr çulu söküyor. Tut', 'The wind is tearing the blanket off. Hold it'], k0_kep: ['Babanın kepeneğini Halil’e götür', 'Take your father’s cloak to Halil'], k0_odun: ['Ateşi büyüt', 'Build up the fire'], k0_yat: ['Babanın yanında uyu', 'Sleep beside your father'],
  g0_direk: ['Direği aşağıdan tut', 'Take the pole from below'], c0_yuru: ['Geçide kadar yürü', 'Walk to the pass'], c0_tasi: ['Boran’ı geçitten çıkar', 'Carry Boran over the pass'], c0_kalk: ['Ayağa kalk', 'Get back up'],
});
Object.assign(T.SAHNE, {
  /* 1891 */
  o0anahtar: [L(C, 'Ana, dedemin boynundaki anahtar hangi kapının?', 'Mum, which door is the key around Grandad’s neck for?'), L(E, 'Bu kapının.', 'This one.'), L(C, 'Ama biz bu kapıyı hiç kilitlemiyoruz.', 'But we never lock this door.'), L(E, 'Kilitlemiyoruz.', 'No, we don’t.'), L(C, 'O zaman niye boynunda?', 'Then why does he wear it?'), L(E, 'Uzun hikâye.', 'It’s a long story.'), L(E, 'O senin deden değil, biliyorsun. Benim amcam. Babamın kardeşi.', 'He isn’t your grandad, you know that. He’s my uncle. My father’s brother.'), L(C, 'Baban nerede?', 'Where’s your father?')],
  /* 1853, yolda son gece */
  a0bas: [L(BB, 'Boran, Alaca’ya su ver. Önce ateşin yanında biraz ılıt.', 'Boran, give Alaca some water. Warm it by the fire first.'), L(B, 'At o baba. Soğuk içse ne olur?', 'She’s a horse, Dad. What if it’s cold?'), L(BB, 'Suyu soğuk sevmez.', 'She doesn’t like it cold.')],
  a0ver: [L(B, 'Tamam, ılık işte. İç.', 'There, it’s warm. Drink up.')],
  a0ates: [L(X, 'İçti mi?', 'Did she drink?'), L(B, 'Hepsini içti.', 'All of it.'), L(X, 'Yarın köye varıyoruz.', 'We’ll be at the village tomorrow.'), L(B, 'Bizi niye götürüyorlar?', 'Why are they taking us there?'), L(X, 'Göçmeyelim diye. Hep aynı köyde oturacakmışız, ekin ekecekmişiz.', 'So that we stop migrating. We’re to live in one village and grow crops.'), L(B, 'Sen ekin ekmeyi biliyor musun?', 'Do you know how to grow crops?'), L(X, 'Hayır. Sen?', 'No. Do you?'), L(B, 'Ben de bilmiyorum.', 'Me neither.'), L(D, 'Baba, yazın yaylaya çıkacak mıyız?', 'Dad, will we go up to the summer pasture this year?'), L(BB, 'Bırakmıyorlar kızım.', 'They won’t let us, love.'), L(D, 'Koyunlar yazın ovada ne yiyecek?', 'What will the sheep eat down here in summer?')],
  a0son: [L(N, 'Hadi yatın. Yarın erken kalkacağız.', 'Come on, off to bed. We’re up early tomorrow.')],
  /* köy meydanı */
  m0bas: [L(K, 'İki hane bu köyde kalacak. Üç hane Karaören’e, üç hane Kayadibi’ne.', 'Two households stay in this village. Three go to Karaören, three to Kayadibi.'), L(OB, 'Kardeşimi öbür köye yazmışsınız. Bizi ayırmayın.', 'You’ve put my brother down for the other village. Don’t split us up.'), L(K, 'Defterde ne yazıyorsa o.', 'It goes by the register.'), L(B, 'Ana! Neredesiniz?', 'Mother! Where are you?')],
  m0yanlis: [L(B, 'Ana?', 'Mother?'), L(KD, 'Ben senin anan değilim oğlum. Bizi Karaören’e yazdılar, sen gördün mü nerede toplanıyorlar?', 'I’m not your mother, son. They’ve put us down for Karaören. Have you seen where they’re gathering?'), L(B, 'Görmedim teyze.', 'No, auntie.')],
  m0mestan: [L(M, 'Boran! Babana söyle, bizi Kayadibi’ne yazdılar.', 'Boran! Tell your father they’ve put us down for Kayadibi.'), L(B, 'Uzak mı orası?', 'Is it far?'), L(M, 'Yarım günlük yol. Ama izinsiz köyden çıkmak yasakmış.', 'Half a day’s walk. But we’re not allowed to leave the village without a permit.')],
  m0cocuk: [L(CO, 'Annem gitti.', 'My mum’s gone.'), L(B, 'Adın ne senin?', 'What’s your name?'), L(CO, 'Durdu.', 'Durdu.'), L(B, 'Gel, birlikte arayalım. Ben de anamı arıyorum.', 'Come on, let’s look together. I’m looking for my mother too.')],
  m0anne: [L(KA, 'Durdu! Nereye gittin oğlum?', 'Durdu! Where did you go?'), L(B, 'Şurada ağlıyordu.', 'He was crying over there.'), L(KA, 'Sağ ol. Senin anan çeşmenin yanında, seni soruyordu.', 'Thank you. Your mother’s by the fountain. She was asking for you.')],
  m0ana: [L(N, 'Neredesin sen? Elimden kaçırdım sandım.', 'Where were you? I thought I’d lost you.'), L(B, 'Bizi nereye verdiler?', 'Where have they put us?'), L(X, 'Bu köye. Bizimle bir hane daha kalıyor.', 'This village. One other household is staying with us.'), L(B, 'Öbürleri?', 'And the others?'), L(BB, 'On beş hane gidiyor.', 'Fifteen households are leaving.')],
  /* ahır */
  h0bas: [L(N, 'Ev nerede?', 'Where’s the house?'), L(MU, 'Bana da ev var demediler. Yirmi kişi gelecek dediler.', 'Nobody told me there’d be houses. They said twenty people were coming.'), L(N, 'Çapa, tohum?', 'Hoes? Seed?'), L(MU, 'Onu da bana soruyorlar.', 'They keep asking me that too.'), L(X, 'Bunun kapısı yok.', 'This has no door.'), L(MU, 'Yok. Biz burada hayvan bağlıyorduk.', 'No. We used to keep animals in it.')],
  h0cadir: [L(K, 'Çadır da toplanacak.', 'The tent is to be taken too.'), L(BB, 'Çadırımızı ne yapacaksınız?', 'What do you want with our tent?'), L(K, 'Baharda göçmeyesiniz diye. Emir böyle.', 'It’s so you don’t migrate in spring. Those are the orders.')],
  h0direk: [L(Z, 'O direk de arabaya.', 'That pole goes on the cart too.'), L(X, 'Vermem. Boran, ucundan tut!', 'You’re not having it. Boran, grab the end!')],
  h0ver: [L(X, 'Ahıra kiriş lazım. Dam çökmüş, bak.', 'The barn needs a beam. Look, the roof’s sagging.'), L(K, 'Bırak, alsınlar.', 'Leave it. Let them have it.'), L(Z, 'Emir çadır diyor.', 'The orders say the tent.'), L(K, 'Çadırı aldık. Yaz: çadır, bir adet.', 'We’ve got the tent. Put down: tent, one.')],
  h0kalk: [L(X, 'Tuttu mu?', 'Is it holding?'), L(B, 'Tuttu.', 'It’s holding.'), L(X, 'Burada dursun. Giderken alırız.', 'Leave it there. We’ll take it when we go.'), L(BB, 'Nereye gideceğiz oğlum?', 'Go where, son?')],
  h0cul: [L(MU, 'Bizim hanım gönderdi. Kapıya asarsınız.', 'My wife sent this. You can hang it in the doorway.'), L(N, 'Sağ ol muhtar.', 'Thank you.'), L(MU, 'Kapıyı da yazdım yukarıya. Bakalım.', 'I’ve written to them about a door too. We’ll see.')],
  h0son: [L(D, 'Ana, burası at kokuyor.', 'Mother, it smells of horses in here.'), L(N, 'Kokar kızım. Uyu.', 'It would. Go to sleep.')],
  /* at */
  t0bas: [L(K, 'Geçen yılın vergisi, bu yılın vergisi. Sekiz yüz kuruş.', 'Last year’s tax and this year’s tax. Eight hundred kuruş.'), L(BB, 'Koyunları aldınız ya.', 'You already took the sheep.'), L(K, 'O, ağnam vergisiydi. Bu ayrı.', 'That was the livestock tax. This is separate.'), L(BB, 'Param yok.', 'I have no money.'), L(K, 'Atın var.', 'You have a horse.')],
  t0ip: [L(BB, 'Sen götür Boran. Sana alışık.', 'You take her, Boran. She’s used to you.'), L(X, 'Baba, ben götüreyim.', 'Dad, let me do it.'), L(BB, 'Sen gidersen kavga çıkar.', 'If you go, there’ll be a fight.')],
  t0dur1: [L(B, 'Hadi Alaca. Yürü.', 'Come on, Alaca. Walk.')],
  t0dur2: [L(B, 'Bakma arkana. Hadi kızım.', 'Don’t look back. Come on, girl.')],
  t0mezat: [L(TE, 'Alaca kısrak, yedi yaşında! Üç yüz kuruş!', 'Piebald mare, seven years old! Three hundred kuruş!'), L(AL, 'Üç yüz elli.', 'Three fifty.'), L(TE, 'Üç yüz elli! Artıran var mı?', 'Three fifty! Any more?'), L(TE, 'Sattım.', 'Sold.')],
  t0kalan: [L(B, 'Sekiz yüz demiştiniz. Daha dört yüz elli eksik.', 'You said eight hundred. That’s still four hundred and fifty short.'), L(K, 'Kalanını baharda ödersiniz.', 'You’ll pay the rest in spring.')],
  t0baba: [L(BB, 'Adı Alaca.', 'Her name’s Alaca.'), L(AL, 'Tamam emmi.', 'All right, uncle.'), L(BB, 'Suyu soğuk sevmez.', 'She doesn’t like her water cold.'), L(AL, 'Tamam emmi.', 'All right, uncle.')],
  t0son: [L(B, 'Baba, eve gidelim.', 'Dad, let’s go home.'), L(BB, 'Gidelim.', 'Let’s go.')],
  /* kış */
  k0bas: [L(N, 'Yine yanıyor. Boran, şu bezi karla ıslat, getir.', 'He’s burning up again. Boran, wet this cloth with snow and bring it here.')],
  k0alaca: [L(BB, 'Alaca’ya su verdin mi?', 'Did you give Alaca her water?')],
  k0S: [S('“Verdim baba.”', '“I did, Dad.”', [L(BB, 'Ilıttın mı?', 'Did you warm it?'), L(B, 'Ilıttım.', 'I warmed it.'), L(BB, 'İyi.', 'Good.')], 'verdim0'), S('“Alaca’yı sattık baba.”', '“We sold Alaca, Dad.”', [L(BB, 'Doğru. Sattık.', 'That’s right. We did.'), L(BB, 'Suyunu ılıtıyorlar mı acaba?', 'I wonder if they warm her water.'), L(B, 'Ilıtıyorlardır.', 'I’m sure they do.')], 'sattik0')],
  k0cul: [L(D, 'Ana, çul gidiyor!', 'Mother, the blanket’s going!')],
  k0koptu: [L(B, 'Tutamıyorum!', 'I can’t hold it!'), L(X, 'Bırak, elini kesecek. Ben otururum kapıya.', 'Let go, it’ll cut your hands. I’ll sit in the doorway.'), L(N, 'Donarsın orada.', 'You’ll freeze there.'), L(X, 'Sırtımı dönerim. Rüzgâr içeri girmesin.', 'I’ll keep my back to it. It’ll stop the wind getting in.')],
  k0kep: [L(BB, 'Boran, kepeneğimi ağabeyine ver.', 'Boran, give my cloak to your brother.'), L(N, 'Sen üşürsün.', 'You’ll be cold.'), L(BB, 'Ben yanıyorum zaten.', 'I’m burning up as it is.')],
  k0verdi: [L(X, 'Babam üşür.', 'Dad will be cold.'), L(B, 'O gönderdi.', 'He sent it.')],
  k0yat: [L(BB, 'Kapıda kim var?', 'Who’s that in the doorway?'), L(B, 'Halil baba.', 'It’s Halil, Dad.'), L(BB, 'İçeri gelsin.', 'Tell him to come in.')],
  k0sabah: [L(N, 'Boran. Kalk oğlum.', 'Boran. Wake up, son.'), L(B, 'Kar durmuş.', 'It’s stopped snowing.'), L(N, 'Baban öldü.', 'Your father’s dead.')],
  k0kapi: [L(B, 'Kapı olsaydı ölmezdi.', 'He wouldn’t have died if we’d had a door.'), L(X, 'Bir gün yaparım bir kapı.', 'I’ll make a door one day.')],
  /* kaçış */
  g0bas: [L(N, 'Halil, bırak şu direği. Geç kalıyoruz.', 'Halil, leave that pole. We’re running late.'), L(X, 'Bırakmam. Çadırdan bir bu kaldı.', 'I won’t. It’s all we have left of the tent.'), L(X, 'Boran, aşağıdan tut!', 'Boran, take it from below!')],
  g0muhtar: [L(MU, 'Kim var orada?', 'Who’s there?'), L(N, 'Biziz muhtar.', 'It’s us.'), L(MU, 'Sabah sizi bana soracaklar.', 'They’ll come asking me about you in the morning.'), L(X, 'Ne diyeceksin?', 'What will you say?'), L(MU, 'Uyuyordum, görmedim derim. Dereden gidin, yolda karakol var.', 'That I was asleep and saw nothing. Go by the stream, there’s a guard post on the road.')],
  c0sis: [L(X, 'Niye geride kaldın?', 'Why have you fallen behind?'), L(B, 'Ayaklarım şişti. Basamıyorum.', 'My feet are swollen. I can’t stand on them.'), L(X, 'Çarığını çıkar bakayım.', 'Take your shoes off, let me see.'), L(B, 'Çıkmıyor.', 'They won’t come off.')],
  c0birak: [L(B, 'Beni bırak, sen git.', 'Leave me. You go.'), L(X, 'Bırakmam. Bin sırtıma.', 'I won’t. Get on my back.')],
  c0agir: [L(KB, 'Ede, ben çok ağırım.', 'Ede, I’m too heavy.'), L(X, 'Konuşma, ağırlaşıyorsun.', 'Don’t talk, it makes you heavier.')],
  c0dus1: [L(KB, 'Bir yerine bir şey oldu mu?', 'Are you hurt?'), L(X, 'Olmadı. Taşa bastım.', 'No. I stepped on a stone.')],
  c0yol: [L(KB, 'Çok var mı daha?', 'Is it much further?'), L(X, 'Az kaldı.', 'Nearly there.'), L(KB, 'Deminden beri az kaldı diyorsun.', 'You’ve been saying that for ages.'), L(X, 'Az kaldı işte.', 'Well, we’re nearly there.')],
  c0dus2: [L(X, 'Düştüğümü kimseye söyleme.', 'Don’t tell anyone I fell.'), L(KB, 'İki kere düştün.', 'You fell twice.'), L(X, 'İkisini de söyleme.', 'Don’t tell them about either.')],
  c0son: [L(D, 'Ana, bakın! Ova görünüyor.', 'Mother, look! You can see the plain.'), L(N, 'Geçtik oğlum. İndir artık çocuğu.', 'We’re over, son. You can put him down now.'), L(X, 'Aşağıda indiririm.', 'I’ll put him down at the bottom.')],
  /* on iki yıl sonra */
  s0kos: [L(E, 'Baba, daha hızlı!', 'Faster, Dad!'), L('halil', 'Sen büyümüşsün, taşınmıyorsun.', 'You’ve grown. I can hardly carry you.'), L(E, 'Büyümedim!', 'I have not!'), L('halil', 'Konuşma, ağırlaşıyorsun.', 'Don’t talk, it makes you heavier.')],
});
