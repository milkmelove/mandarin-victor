"use strict";
/* Mandarin, Slowly — comprehensible-input stories.
   Sequenced: each story reuses words from the stories before it.
   Audio: recorded file audio/<lesson>-<n>.mp3 if present, else the
   phone's Mandarin voice (speechSynthesis, zh-CN). */

const LESSONS = [
{ id:"hello", title:"Hello", zh:"你好", scene:"wave",
  blurb:"Meet Xiaoming. He is learning Chinese, same as you.",
  words:[["你好","nǐ hǎo","hello"],["我","wǒ","I / me"],["是","shì","to be"],["叫","jiào","to be called"],["美国人","Měiguó rén","American"],["说","shuō","to speak"],["英语","Yīngyǔ","English"],["学","xué","to study"],["中文","Zhōngwén","Chinese"],["喜欢","xǐhuan","to like"],["谢谢","xièxie","thank you"],["再见","zàijiàn","goodbye"]],
  lines:[
    ["你好！","Nǐ hǎo!","Hello!"],
    ["我是小明。","Wǒ shì Xiǎomíng.","I am Xiaoming."],
    ["我叫小明。","Wǒ jiào Xiǎomíng.","My name is Xiaoming."],
    ["我是美国人。","Wǒ shì Měiguó rén.","I am American."],
    ["我说英语。","Wǒ shuō Yīngyǔ.","I speak English."],
    ["我学中文。","Wǒ xué Zhōngwén.","I study Chinese."],
    ["我喜欢中文。","Wǒ xǐhuan Zhōngwén.","I like Chinese."],
    ["你好吗？","Nǐ hǎo ma?","How are you?"],
    ["我很好，谢谢。","Wǒ hěn hǎo, xièxie.","I am very well, thank you."],
    ["再见！","Zàijiàn!","Goodbye!"]]},

{ id:"family", title:"My Family", zh:"我的家人", scene:"family",
  blurb:"Xiaoming's family: dad, mom, older brother, older sister.",
  words:[["这","zhè","this"],["的","de","(possessive)"],["家","jiā","home / family"],["爸爸","bàba","dad"],["妈妈","māma","mom"],["哥哥","gēge","older brother"],["姐姐","jiějie","older sister"],["爱","ài","to love"],["我们","wǒmen","we"]],
  lines:[
    ["我是小明。","Wǒ shì Xiǎomíng.","I am Xiaoming."],
    ["这是我的家。","Zhè shì wǒ de jiā.","This is my family."],
    ["这是我爸爸。","Zhè shì wǒ bàba.","This is my dad."],
    ["这是我妈妈。","Zhè shì wǒ māma.","This is my mom."],
    ["这是我哥哥。","Zhè shì wǒ gēge.","This is my older brother."],
    ["这是我姐姐。","Zhè shì wǒ jiějie.","This is my older sister."],
    ["我爱爸爸，我爱妈妈。","Wǒ ài bàba, wǒ ài māma.","I love dad, I love mom."],
    ["爸爸爱妈妈。","Bàba ài māma.","Dad loves mom."],
    ["我们是一家人。","Wǒmen shì yì jiā rén.","We are one family."],
    ["我喜欢我的家。","Wǒ xǐhuan wǒ de jiā.","I like my family."]]},

{ id:"numbers", title:"One, Two, Three", zh:"一二三", scene:"numbers",
  blurb:"Counting to ten, and counting apples.",
  words:[["一","yī","one"],["二","èr","two"],["三","sān","three"],["四","sì","four"],["五","wǔ","five"],["六","liù","six"],["七","qī","seven"],["八","bā","eight"],["九","jiǔ","nine"],["十","shí","ten"],["个","gè","(measure word)"],["有","yǒu","to have"],["苹果","píngguǒ","apple"],["几","jǐ","how many"]],
  lines:[
    ["一、二、三。","Yī, èr, sān.","One, two, three."],
    ["四、五、六。","Sì, wǔ, liù.","Four, five, six."],
    ["七、八、九、十。","Qī, bā, jiǔ, shí.","Seven, eight, nine, ten."],
    ["我家有五个人。","Wǒ jiā yǒu wǔ gè rén.","My family has five people."],
    ["爸爸、妈妈、哥哥、姐姐和我。","Bàba, māma, gēge, jiějie hé wǒ.","Dad, mom, brother, sister and me."],
    ["五个人，一家人。","Wǔ gè rén, yì jiā rén.","Five people, one family."],
    ["我有三个苹果。","Wǒ yǒu sān gè píngguǒ.","I have three apples."],
    ["哥哥有两个苹果。","Gēge yǒu liǎng gè píngguǒ.","Brother has two apples."],
    ["你有几个苹果？","Nǐ yǒu jǐ gè píngguǒ?","How many apples do you have?"],
    ["我有十个苹果！我喜欢苹果。","Wǒ yǒu shí gè píngguǒ! Wǒ xǐhuan píngguǒ.","I have ten apples! I like apples."]]},

{ id:"food", title:"Eat and Drink", zh:"吃和喝", scene:"food",
  blurb:"Hungry, thirsty, rice, noodles and tea.",
  words:[["吃","chī","to eat"],["喝","hē","to drink"],["饭","fàn","meal / rice"],["米饭","mǐfàn","cooked rice"],["面条","miàntiáo","noodles"],["水","shuǐ","water"],["茶","chá","tea"],["饿","è","hungry"],["渴","kě","thirsty"],["想","xiǎng","to want"],["也","yě","also"],["一起","yìqǐ","together"]],
  lines:[
    ["我饿了。","Wǒ è le.","I am hungry."],
    ["我想吃饭。","Wǒ xiǎng chīfàn.","I want to eat."],
    ["我喜欢吃米饭。","Wǒ xǐhuan chī mǐfàn.","I like eating rice."],
    ["姐姐喜欢吃面条。","Jiějie xǐhuan chī miàntiáo.","Sister likes eating noodles."],
    ["哥哥喜欢吃苹果。","Gēge xǐhuan chī píngguǒ.","Brother likes eating apples."],
    ["我渴了，我想喝水。","Wǒ kě le, wǒ xiǎng hē shuǐ.","I am thirsty, I want to drink water."],
    ["爸爸喜欢喝茶。","Bàba xǐhuan hē chá.","Dad likes drinking tea."],
    ["妈妈也喜欢喝茶。","Māma yě xǐhuan hē chá.","Mom also likes drinking tea."],
    ["我们一起吃饭。","Wǒmen yìqǐ chīfàn.","We eat together."],
    ["吃饭真好！","Chīfàn zhēn hǎo!","Eating is great!"]]},

{ id:"house", title:"My House", zh:"我的房子", scene:"house",
  blurb:"A small house, three rooms, one bed, one table.",
  words:[["房子","fángzi","house"],["房间","fángjiān","room"],["床","chuáng","bed"],["桌子","zhuōzi","table"],["椅子","yǐzi","chair"],["门","mén","door"],["大","dà","big"],["小","xiǎo","small"],["里","lǐ","inside"],["在","zài","at / in"]],
  lines:[
    ["这是我的房子。","Zhè shì wǒ de fángzi.","This is my house."],
    ["我的房子不大。","Wǒ de fángzi bú dà.","My house is not big."],
    ["我的房子很小。","Wǒ de fángzi hěn xiǎo.","My house is small."],
    ["房子里有三个房间。","Fángzi lǐ yǒu sān gè fángjiān.","The house has three rooms."],
    ["这是我的房间。","Zhè shì wǒ de fángjiān.","This is my room."],
    ["我的房间里有一张床。","Wǒ de fángjiān lǐ yǒu yì zhāng chuáng.","My room has a bed."],
    ["房间里有一张桌子。","Fángjiān lǐ yǒu yì zhāng zhuōzi.","The room has a table."],
    ["桌子旁边有椅子。","Zhuōzi pángbiān yǒu yǐzi.","Next to the table there is a chair."],
    ["门在那里。","Mén zài nàlǐ.","The door is over there."],
    ["我喜欢我的小房子。","Wǒ xǐhuan wǒ de xiǎo fángzi.","I like my small house."]]},

{ id:"day", title:"My Day", zh:"我的一天", scene:"day",
  blurb:"Up at seven, work, home, study, sleep at ten.",
  words:[["早上","zǎoshang","morning"],["晚上","wǎnshang","evening"],["今天","jīntiān","today"],["明天","míngtiān","tomorrow"],["起床","qǐchuáng","to get up"],["睡觉","shuìjiào","to sleep"],["工作","gōngzuò","to work"],["去","qù","to go"],["回","huí","to return"],["点","diǎn","o'clock"]],
  lines:[
    ["早上好！","Zǎoshang hǎo!","Good morning!"],
    ["我早上七点起床。","Wǒ zǎoshang qī diǎn qǐchuáng.","I get up at seven in the morning."],
    ["我吃早饭。","Wǒ chī zǎofàn.","I eat breakfast."],
    ["我去工作。","Wǒ qù gōngzuò.","I go to work."],
    ["爸爸也去工作。","Bàba yě qù gōngzuò.","Dad also goes to work."],
    ["晚上我回家。","Wǎnshang wǒ huí jiā.","In the evening I go home."],
    ["我们一起吃晚饭。","Wǒmen yìqǐ chī wǎnfàn.","We eat dinner together."],
    ["晚上我学习中文。","Wǎnshang wǒ xuéxí Zhōngwén.","In the evening I study Chinese."],
    ["我十点睡觉。","Wǒ shí diǎn shuìjiào.","I sleep at ten."],
    ["明天见！","Míngtiān jiàn!","See you tomorrow!"]]},

{ id:"friend", title:"My Friend", zh:"我的朋友", scene:"friend",
  blurb:"Xiaohong studies English. Xiaoming studies Chinese.",
  words:[["朋友","péngyou","friend"],["她","tā","she"],["他","tā","he"],["看","kàn","to watch / read"],["电影","diànyǐng","movie"],["高兴","gāoxìng","happy"]],
  lines:[
    ["我有一个朋友。","Wǒ yǒu yí gè péngyou.","I have a friend."],
    ["她叫小红。","Tā jiào Xiǎohóng.","Her name is Xiaohong."],
    ["小红是我的朋友。","Xiǎohóng shì wǒ de péngyou.","Xiaohong is my friend."],
    ["她学英语，我学中文。","Tā xué Yīngyǔ, wǒ xué Zhōngwén.","She studies English, I study Chinese."],
    ["我们一起学习。","Wǒmen yìqǐ xuéxí.","We study together."],
    ["我们一起看电影。","Wǒmen yìqǐ kàn diànyǐng.","We watch movies together."],
    ["我喜欢看电影，她也喜欢。","Wǒ xǐhuan kàn diànyǐng, tā yě xǐhuan.","I like movies, she likes them too."],
    ["我们一起吃饭，一起喝茶。","Wǒmen yìqǐ chīfàn, yìqǐ hē chá.","We eat together and drink tea together."],
    ["我很高兴。","Wǒ hěn gāoxìng.","I am happy."],
    ["朋友真好！","Péngyou zhēn hǎo!","Friends are great!"]]},

{ id:"shopping", title:"Buying Things", zh:"买东西", scene:"shopping",
  blurb:"A cheap book, an expensive phone.",
  words:[["买","mǎi","to buy"],["商店","shāngdiàn","store"],["书","shū","book"],["手机","shǒujī","phone"],["多少钱","duōshao qián","how much money"],["贵","guì","expensive"],["便宜","piányi","cheap"],["块","kuài","dollar / yuan"]],
  lines:[
    ["我去商店。","Wǒ qù shāngdiàn.","I go to the store."],
    ["我想买一本书。","Wǒ xiǎng mǎi yì běn shū.","I want to buy a book."],
    ["这本书多少钱？","Zhè běn shū duōshao qián?","How much is this book?"],
    ["这本书十块钱。","Zhè běn shū shí kuài qián.","This book is ten dollars."],
    ["不贵，很便宜。","Bú guì, hěn piányi.","Not expensive, very cheap."],
    ["小红想买手机。","Xiǎohóng xiǎng mǎi shǒujī.","Xiaohong wants to buy a phone."],
    ["手机多少钱？","Shǒujī duōshao qián?","How much is the phone?"],
    ["手机很贵。","Shǒujī hěn guì.","The phone is expensive."],
    ["她不买手机，她买书。","Tā bù mǎi shǒujī, tā mǎi shū.","She does not buy the phone, she buys a book."],
    ["我们买了两本书。","Wǒmen mǎi le liǎng běn shū.","We bought two books."]]},

{ id:"weather", title:"Today's Weather", zh:"今天的天气", scene:"weather",
  blurb:"Sun today, rain tomorrow.",
  words:[["天气","tiānqì","weather"],["太阳","tàiyáng","sun"],["热","rè","hot"],["冷","lěng","cold"],["下雨","xià yǔ","to rain"],["会","huì","will"],["时候","shíhou","when / time"]],
  lines:[
    ["今天天气很好。","Jīntiān tiānqì hěn hǎo.","The weather is good today."],
    ["今天有太阳。","Jīntiān yǒu tàiyáng.","There is sun today."],
    ["今天很热。","Jīntiān hěn rè.","It is hot today."],
    ["我想喝水，我渴了。","Wǒ xiǎng hē shuǐ, wǒ kě le.","I want water, I am thirsty."],
    ["明天冷吗？","Míngtiān lěng ma?","Will it be cold tomorrow?"],
    ["明天很冷。","Míngtiān hěn lěng.","Tomorrow will be cold."],
    ["明天会下雨吗？","Míngtiān huì xià yǔ ma?","Will it rain tomorrow?"],
    ["会下雨。","Huì xià yǔ.","It will rain."],
    ["下雨的时候，我在家看书。","Xià yǔ de shíhou, wǒ zài jiā kàn shū.","When it rains, I read at home."],
    ["我喜欢太阳，不喜欢下雨。","Wǒ xǐhuan tàiyáng, bù xǐhuan xià yǔ.","I like the sun, I do not like rain."]]},

{ id:"animals", title:"Animals", zh:"动物", scene:"animals",
  blurb:"A small cat, a big dog, birds and fish.",
  words:[["动物","dòngwù","animal"],["猫","māo","cat"],["狗","gǒu","dog"],["鸟","niǎo","bird"],["鱼","yú","fish"],["可爱","kě'ài","cute"],["跑","pǎo","to run"]],
  lines:[
    ["我家有一只猫。","Wǒ jiā yǒu yì zhī māo.","My family has a cat."],
    ["猫很小，很可爱。","Māo hěn xiǎo, hěn kě'ài.","The cat is small and cute."],
    ["小红有一只狗。","Xiǎohóng yǒu yì zhī gǒu.","Xiaohong has a dog."],
    ["狗很大。","Gǒu hěn dà.","The dog is big."],
    ["狗喜欢跑。","Gǒu xǐhuan pǎo.","The dog likes to run."],
    ["猫喜欢睡觉。","Māo xǐhuan shuìjiào.","The cat likes to sleep."],
    ["天上有鸟。","Tiān shàng yǒu niǎo.","There are birds in the sky."],
    ["水里有鱼。","Shuǐ lǐ yǒu yú.","There are fish in the water."],
    ["我喜欢动物。","Wǒ xǐhuan dòngwù.","I like animals."],
    ["猫和狗是朋友。","Māo hé gǒu shì péngyou.","The cat and the dog are friends."]]},

{ id:"school", title:"Learning Chinese", zh:"学中文", scene:"school",
  blurb:"Teacher, student, listen, read, write. Slowly, you can do it.",
  words:[["学校","xuéxiào","school"],["老师","lǎoshī","teacher"],["学生","xuésheng","student"],["听","tīng","to listen"],["读","dú","to read aloud"],["写","xiě","to write"],["难","nán","hard"],["可是","kěshì","but"],["慢慢","mànman","slowly"],["可以","kěyǐ","can"]],
  lines:[
    ["我去学校学中文。","Wǒ qù xuéxiào xué Zhōngwén.","I go to school to learn Chinese."],
    ["老师很好。","Lǎoshī hěn hǎo.","The teacher is good."],
    ["我是学生。","Wǒ shì xuésheng.","I am a student."],
    ["老师说中文，我听。","Lǎoshī shuō Zhōngwén, wǒ tīng.","The teacher speaks Chinese, I listen."],
    ["我读中文书。","Wǒ dú Zhōngwén shū.","I read a Chinese book."],
    ["我写中文。","Wǒ xiě Zhōngwén.","I write Chinese."],
    ["中文难吗？","Zhōngwén nán ma?","Is Chinese hard?"],
    ["中文有点难。","Zhōngwén yǒudiǎn nán.","Chinese is a little hard."],
    ["可是我喜欢学中文。","Kěshì wǒ xǐhuan xué Zhōngwén.","But I like learning Chinese."],
    ["慢慢来，我可以！","Mànman lái, wǒ kěyǐ!","Take it slowly, I can do it!"]]},

{ id:"city", title:"In the City", zh:"在城市里", scene:"city",
  blurb:"Big city, many cars, good noodles.",
  words:[["城市","chéngshì","city"],["住","zhù","to live"],["车","chē","car"],["路","lù","road"],["饭馆","fànguǎn","restaurant"],["近","jìn","near"],["远","yuǎn","far"],["好吃","hǎochī","delicious"],["多","duō","many"]],
  lines:[
    ["我住在城市里。","Wǒ zhù zài chéngshì lǐ.","I live in a city."],
    ["城市很大，人很多。","Chéngshì hěn dà, rén hěn duō.","The city is big, there are many people."],
    ["路上有很多车。","Lù shàng yǒu hěn duō chē.","There are many cars on the road."],
    ["我走路去学校。","Wǒ zǒulù qù xuéxiào.","I walk to school."],
    ["学校离我家很近。","Xuéxiào lí wǒ jiā hěn jìn.","School is near my home."],
    ["商店也近。","Shāngdiàn yě jìn.","The store is near too."],
    ["饭馆离我家很远。","Fànguǎn lí wǒ jiā hěn yuǎn.","The restaurant is far from my home."],
    ["我们去饭馆吃饭。","Wǒmen qù fànguǎn chīfàn.","We go to the restaurant to eat."],
    ["饭馆的面条很好吃。","Fànguǎn de miàntiáo hěn hǎochī.","The restaurant's noodles are delicious."],
    ["我喜欢这个城市。","Wǒ xǐhuan zhè gè chéngshì.","I like this city."]]},

{ id:"tired", title:"Tired", zh:"累了", scene:"tired",
  blurb:"Worked all day. Rest, tea, a book.",
  words:[["累","lèi","tired"],["休息","xiūxi","to rest"],["身体","shēntǐ","body / health"],["重要","zhòngyào","important"],["现在","xiànzài","now"]],
  lines:[
    ["今天我工作了一天。","Jīntiān wǒ gōngzuò le yì tiān.","Today I worked all day."],
    ["我很累。","Wǒ hěn lèi.","I am tired."],
    ["我想休息。","Wǒ xiǎng xiūxi.","I want to rest."],
    ["我想睡觉。","Wǒ xiǎng shuìjiào.","I want to sleep."],
    ["妈妈说：休息吧。","Māma shuō: Xiūxi ba.","Mom says: rest."],
    ["我喝茶，休息。","Wǒ hē chá, xiūxi.","I drink tea and rest."],
    ["我看一会儿书。","Wǒ kàn yíhuìr shū.","I read a book for a while."],
    ["现在我不累了。","Xiànzài wǒ bú lèi le.","Now I am not tired."],
    ["身体好，很重要。","Shēntǐ hǎo, hěn zhòngyào.","A healthy body is important."],
    ["晚上十点，我睡觉。明天见！","Wǎnshang shí diǎn, wǒ shuìjiào. Míngtiān jiàn!","At ten at night, I sleep. See you tomorrow!"]]},

{ id:"exercise", title:"Exercise", zh:"运动", scene:"exercise",
  blurb:"Run in the morning, swim, basketball. Every day.",
  words:[["运动","yùndòng","exercise"],["跑步","pǎobù","to run"],["游泳","yóuyǒng","to swim"],["打篮球","dǎ lánqiú","to play basketball"],["每天","měitiān","every day"],["以后","yǐhòu","after"]],
  lines:[
    ["我喜欢运动。","Wǒ xǐhuan yùndòng.","I like exercise."],
    ["我每天早上跑步。","Wǒ měitiān zǎoshang pǎobù.","I run every morning."],
    ["小红喜欢游泳。","Xiǎohóng xǐhuan yóuyǒng.","Xiaohong likes to swim."],
    ["哥哥喜欢打篮球。","Gēge xǐhuan dǎ lánqiú.","Brother likes basketball."],
    ["我们一起运动。","Wǒmen yìqǐ yùndòng.","We exercise together."],
    ["运动的时候，我喝很多水。","Yùndòng de shíhou, wǒ hē hěn duō shuǐ.","When I exercise, I drink a lot of water."],
    ["运动以后，我很饿。","Yùndòng yǐhòu, wǒ hěn è.","After exercise, I am hungry."],
    ["我吃很多饭。","Wǒ chī hěn duō fàn.","I eat a lot of food."],
    ["运动让身体好。","Yùndòng ràng shēntǐ hǎo.","Exercise makes the body healthy."],
    ["我每天都运动。","Wǒ měitiān dōu yùndòng.","I exercise every day."]]},

{ id:"year", title:"Xiaoming's Year", zh:"小明的一年", scene:"year",
  blurb:"The big story. Everything you know, one year later.",
  words:[["年","nián","year"],["以前","yǐqián","before"]],
  lines:[
    ["我是小明，我是美国人。","Wǒ shì Xiǎomíng, wǒ shì Měiguó rén.","I am Xiaoming, I am American."],
    ["一年前，我不会说中文。","Yì nián qián, wǒ bú huì shuō Zhōngwén.","A year ago, I could not speak Chinese."],
    ["现在我每天学中文。","Xiànzài wǒ měitiān xué Zhōngwén.","Now I study Chinese every day."],
    ["我去学校，老师很好。","Wǒ qù xuéxiào, lǎoshī hěn hǎo.","I go to school, the teacher is good."],
    ["我和朋友小红一起学习，一起看电影。","Wǒ hé péngyou Xiǎohóng yìqǐ xuéxí, yìqǐ kàn diànyǐng.","My friend Xiaohong and I study together and watch movies together."],
    ["我在家和家人一起吃饭。","Wǒ zài jiā hé jiārén yìqǐ chīfàn.","At home I eat with my family."],
    ["我喜欢吃面条，喜欢喝茶。","Wǒ xǐhuan chī miàntiáo, xǐhuan hē chá.","I like noodles and tea."],
    ["我每天早上跑步，身体很好。","Wǒ měitiān zǎoshang pǎobù, shēntǐ hěn hǎo.","I run every morning, my body is healthy."],
    ["我喜欢我的家，喜欢这个城市。","Wǒ xǐhuan wǒ de jiā, xǐhuan zhè gè chéngshì.","I like my home and this city."],
    ["我爱中文。慢慢来，我可以！","Wǒ ài Zhōngwén. Mànman lái, wǒ kěyǐ!","I love Chinese. Slowly, I can do it!"]]}
];

/* ---------- simple scene art (shapes only, no emoji) ---------- */
function person(x,y,shirt,skin){return `<circle cx="${x}" cy="${y}" r="13" fill="${skin||'#e8b98a'}"/>
<path d="M${x-15} ${y+52} v-26 a15 15 0 0 1 30 0 v26 z" fill="${shirt}"/>`;}
const SCENES = {
wave:`<rect width="520" height="220" fill="#182230"/><circle cx="450" cy="48" r="26" fill="#c9a227"/>
${person(260,86,'#d64541')}<path d="M282 108 q34-26 40-58" stroke="#e8b98a" stroke-width="11" fill="none" stroke-linecap="round"/>
<rect y="196" width="520" height="24" fill="#10161e"/>`,
family:`<rect width="520" height="220" fill="#182230"/><path d="M110 96 L260 30 L410 96" stroke="#c9a227" stroke-width="10" fill="none" stroke-linecap="round"/>
${person(150,104,'#3e6fb0')}${person(222,104,'#d64541')}${person(294,104,'#4caf7d')}${person(366,104,'#8e6cc8')}
<rect y="196" width="520" height="24" fill="#10161e"/>`,
numbers:`<rect width="520" height="220" fill="#182230"/>
<text x="70" y="140" font-size="92" font-weight="800" fill="#d64541">一</text>
<text x="200" y="140" font-size="92" font-weight="800" fill="#c9a227">二</text>
<text x="330" y="140" font-size="92" font-weight="800" fill="#4caf7d">三</text>
<circle cx="452" cy="70" r="24" fill="#d64541"/><path d="M452 46 q4-14 16-18" stroke="#4caf7d" stroke-width="6" fill="none" stroke-linecap="round"/>`,
food:`<rect width="520" height="220" fill="#182230"/>
<path d="M140 110 h240 a120 66 0 0 1 -240 0z" fill="#e8e2d4"/><rect x="196" y="176" width="128" height="12" rx="6" fill="#c9a227"/>
<path d="M210 92 q10-22 0-40 M260 92 q10-22 0-40 M310 92 q10-22 0-40" stroke="#9aa7b4" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M330 60 L430 20 M345 78 L445 38" stroke="#c9a227" stroke-width="8" stroke-linecap="round"/>`,
house:`<rect width="520" height="220" fill="#182230"/><circle cx="66" cy="46" r="24" fill="#c9a227"/>
<path d="M130 110 L260 36 L390 110" stroke="#d64541" stroke-width="14" fill="none" stroke-linecap="round"/>
<rect x="162" y="110" width="196" height="86" fill="#243140"/><rect x="238" y="140" width="44" height="56" fill="#c9a227"/>
<rect x="184" y="128" width="34" height="34" fill="#9fc7e8"/><rect x="302" y="128" width="34" height="34" fill="#9fc7e8"/>
<rect y="196" width="520" height="24" fill="#10161e"/>`,
day:`<rect width="520" height="220" fill="#182230"/>
<circle cx="260" cy="104" r="62" fill="#f2ede4"/><circle cx="260" cy="104" r="54" fill="#243140"/>
<path d="M260 104 L260 66 M260 104 L292 118" stroke="#c9a227" stroke-width="9" stroke-linecap="round"/>
<circle cx="86" cy="52" r="22" fill="#c9a227"/><path d="M434 34 a26 26 0 1 0 18 44 a20 20 0 1 1 -18-44z" fill="#e8e2d4"/>`,
friend:`<rect width="520" height="220" fill="#182230"/>
${person(196,86,'#d64541')}${person(324,86,'#3e6fb0')}
<path d="M214 116 q46 26 92 0" stroke="#e8b98a" stroke-width="11" fill="none" stroke-linecap="round"/>
<rect y="196" width="520" height="24" fill="#10161e"/>`,
shopping:`<rect width="520" height="220" fill="#182230"/>
<path d="M150 84 h220 l-16 104 a10 10 0 0 1 -10 8 H176 a10 10 0 0 1 -10-8z" fill="#243140"/>
<path d="M206 84 a54 40 0 0 1 108 0" stroke="#c9a227" stroke-width="10" fill="none"/>
<text x="260" y="168" font-size="56" font-weight="800" fill="#d64541" text-anchor="middle">书</text>`,
weather:`<rect width="520" height="220" fill="#182230"/><circle cx="140" cy="74" r="40" fill="#c9a227"/>
<path d="M300 96 a44 34 0 0 1 84-8 a36 28 0 0 1 30 40 H306 a30 24 0 0 1-6-32z" fill="#9aa7b4"/>
<path d="M330 148 l-8 26 M372 148 l-8 26 M414 148 l-8 26" stroke="#6fb3e0" stroke-width="8" stroke-linecap="round"/>`,
animals:`<rect width="520" height="220" fill="#182230"/>
<circle cx="196" cy="118" r="42" fill="#e8b98a"/><path d="M166 92 l-8-34 30 20zM226 92 l8-34-30 20z" fill="#e8b98a"/>
<circle cx="180" cy="112" r="5" fill="#101418"/><circle cx="212" cy="112" r="5" fill="#101418"/>
<path d="M188 132 q8 7 16 0" stroke="#101418" stroke-width="4" fill="none" stroke-linecap="round"/>
<ellipse cx="356" cy="128" rx="52" ry="40" fill="#8a6a4a"/><circle cx="410" cy="104" r="28" fill="#8a6a4a"/>
<path d="M396 82 q-16 26-4 44" stroke="#6d5339" stroke-width="14" fill="none" stroke-linecap="round"/>
<circle cx="418" cy="100" r="5" fill="#101418"/><ellipse cx="436" cy="112" rx="8" ry="6" fill="#101418"/>
<rect y="196" width="520" height="24" fill="#10161e"/>`,
school:`<rect width="520" height="220" fill="#182230"/>
<rect x="120" y="36" width="280" height="140" rx="10" fill="#1e3a2f" stroke="#c9a227" stroke-width="6"/>
<text x="260" y="132" font-size="72" font-weight="800" fill="#f2ede4" text-anchor="middle">中文</text>`,
city:`<rect width="520" height="220" fill="#182230"/><circle cx="458" cy="44" r="22" fill="#c9a227"/>
<rect x="60" y="86" width="72" height="110" fill="#243140"/><rect x="150" y="46" width="84" height="150" fill="#2c3d50"/>
<rect x="252" y="76" width="70" height="120" fill="#243140"/><rect x="340" y="30" width="88" height="166" fill="#2c3d50"/>
<g fill="#c9a227"><rect x="76" y="104" width="14" height="14"/><rect x="102" y="104" width="14" height="14"/><rect x="76" y="134" width="14" height="14"/>
<rect x="170" y="66" width="14" height="14"/><rect x="198" y="66" width="14" height="14"/><rect x="170" y="96" width="14" height="14"/><rect x="198" y="126" width="14" height="14"/>
<rect x="360" y="52" width="14" height="14"/><rect x="390" y="82" width="14" height="14"/><rect x="360" y="112" width="14" height="14"/></g>
<rect y="196" width="520" height="24" fill="#10161e"/>`,
tired:`<rect width="520" height="220" fill="#182230"/>
<path d="M330 36 a40 40 0 1 0 26 68 a32 32 0 1 1 -26-68z" fill="#e8e2d4"/>
<rect x="90" y="140" width="300" height="34" rx="10" fill="#243140"/><rect x="90" y="112" width="86" height="34" rx="12" fill="#f2ede4"/>
<path d="M176 128 h214 v46 h-214z" fill="#d64541"/><circle cx="196" cy="120" r="17" fill="#e8b98a"/>
<rect x="96" y="174" width="12" height="24" fill="#10161e"/><rect x="372" y="174" width="12" height="24" fill="#10161e"/>`,
exercise:`<rect width="520" height="220" fill="#182230"/><circle cx="70" cy="46" r="24" fill="#c9a227"/>
${person(220,70,'#d64541')}
<path d="M220 122 l-38 44 M220 122 l44 26 l6 44" stroke="#243140" stroke-width="15" fill="none" stroke-linecap="round"/>
<path d="M206 96 l-44 20 M234 96 l40-26" stroke="#e8b98a" stroke-width="11" fill="none" stroke-linecap="round"/>
<circle cx="392" cy="150" r="34" fill="#e07b39"/><path d="M358 150 h68 M392 116 v68 M368 126 q24 24 48 0 M368 174 q24-24 48 0" stroke="#101418" stroke-width="4" fill="none"/>
<rect y="196" width="520" height="24" fill="#10161e"/>`,
year:`<rect width="520" height="220" fill="#182230"/>
<circle cx="260" cy="110" r="74" fill="none" stroke="#c9a227" stroke-width="8"/>
<text x="260" y="138" font-size="76" font-weight="800" fill="#d64541" text-anchor="middle">年</text>
<g fill="#f2ede4"><circle cx="90" cy="50" r="4"/><circle cx="430" cy="40" r="4"/><circle cx="470" cy="120" r="4"/><circle cx="56" cy="140" r="4"/><circle cx="150" cy="180" r="4"/><circle cx="390" cy="184" r="4"/></g>`
};

/* ---------- state ---------- */
const store = {
  get(k, d){ try{ const v = localStorage.getItem("mz:"+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v){ try{ localStorage.setItem("mz:"+k, JSON.stringify(v)); }catch(e){} }
};
let done = store.get("done", []);
let prefs = store.get("prefs", {pinyin:true, english:false, slow:true});
let streak = store.get("streak", {last:"", count:0});
let tab = "today";
let openLesson = null;
let playingAll = false;

function todayStr(){ const d = new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
function touchStreak(){
  const t = todayStr();
  if(streak.last === t) return;
  const y = new Date(Date.now() - 864e5);
  const yStr = y.getFullYear()+"-"+(y.getMonth()+1)+"-"+y.getDate();
  streak.count = (streak.last === yStr) ? streak.count + 1 : 1;
  streak.last = t;
  store.set("streak", streak);
}
function nextLesson(){ return LESSONS.find(l => !done.includes(l.id)) || null; }

/* ---------- audio ---------- */
let zhVoice = null;
function pickVoice(){
  if(!("speechSynthesis" in window)) return;
  const vs = speechSynthesis.getVoices();
  zhVoice = vs.find(v => /^zh[-_]CN/i.test(v.lang)) || vs.find(v => /^zh/i.test(v.lang)) || null;
}
if("speechSynthesis" in window){ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

let currentAudio = null;
function stopAudio(){
  playingAll = false;
  if(currentAudio){ currentAudio.pause(); currentAudio = null; }
  if("speechSynthesis" in window) speechSynthesis.cancel();
  document.querySelectorAll(".sentence.playing").forEach(el => el.classList.remove("playing"));
  const b = document.getElementById("play-all");
  if(b) b.textContent = "▶ Play the story";
}
function speak(text, onEnd){
  if(!("speechSynthesis" in window)){ if(onEnd) onEnd(); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "zh-CN";
  if(zhVoice) u.voice = zhVoice;
  u.rate = prefs.slow ? 0.72 : 0.95;
  u.onend = () => { if(onEnd) onEnd(); };
  u.onerror = () => { if(onEnd) onEnd(); };
  speechSynthesis.speak(u);
}
/* Recorded file first (audio/<lesson>-<line>.mp3), phone voice if missing. */
function playLine(lesson, idx, onEnd){
  const text = lesson.lines[idx][0];
  const a = new Audio("audio/" + lesson.id + "-" + idx + ".mp3");
  currentAudio = a;
  let fellBack = false;
  const fallback = () => { if(!fellBack){ fellBack = true; currentAudio = null; speak(text, onEnd); } };
  a.onerror = fallback;
  a.onended = () => { currentAudio = null; if(onEnd) onEnd(); };
  a.playbackRate = prefs.slow ? 0.85 : 1;
  a.play().catch(fallback);
}
function playAll(lesson){
  if(playingAll){ stopAudio(); return; }
  stopAudio();
  playingAll = true;
  const b = document.getElementById("play-all");
  if(b) b.textContent = "■ Stop";
  let i = 0;
  const step = () => {
    if(!playingAll) return;
    if(i >= lesson.lines.length){ stopAudio(); return; }
    document.querySelectorAll(".sentence.playing").forEach(el => el.classList.remove("playing"));
    const el = document.getElementById("line-" + i);
    if(el){ el.classList.add("playing"); el.scrollIntoView({block:"center", behavior:"smooth"}); }
    playLine(lesson, i, () => { i++; setTimeout(step, 350); });
  };
  step();
}

/* ---------- rendering ---------- */
const app = document.getElementById("app");
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");

function renderStreak(){
  const pill = document.getElementById("streak-pill");
  pill.textContent = streak.count > 0 ? streak.count + (streak.count === 1 ? " day" : " days") : "";
}

function renderToday(){
  const next = nextLesson();
  const pct = Math.round(done.length / LESSONS.length * 100);
  const reviewPool = LESSONS.filter(l => done.includes(l.id));
  app.innerHTML = `
    <h1>Listen first.<br>Understand from the story.</h1>
    <p class="sub">Short stories, slow Mandarin, same words coming back again and again.
    English stays off until you ask for it. That is the whole method.</p>
    <div class="card">
      <h2>${done.length} of ${LESSONS.length} stories</h2>
      <div class="progress-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
      <div class="progress-label">${pct}% of the first path${streak.count ? " · " + streak.count + "-day streak" : ""}</div>
    </div>
    ${next ? `
    <div class="card">
      <h2>Today: ${esc(next.title)} <span style="color:var(--muted)">${next.zh}</span></h2>
      <p>${esc(next.blurb)}</p>
      <div style="height:14px"></div>
      <button class="btn btn-primary" id="go-next">Start the story</button>
      ${reviewPool.length ? `<button class="btn btn-ghost" id="go-review">Review an old story</button>` : ""}
    </div>` : `
    <div class="card">
      <h2>Path finished. 一年了。</h2>
      <p>You finished all ${LESSONS.length} stories. Keep re-listening — repetition is where it sticks.
      Next level stories can be added whenever you say the word.</p>
      <div style="height:14px"></div>
      <button class="btn btn-primary" id="go-review">Review a story</button>
    </div>`}
    <div class="card">
      <h2>How to use it</h2>
      <p><b>1.</b> Play the story. Just listen and follow the picture.<br>
      <b>2.</b> Play it again. Tap any line to hear it alone.<br>
      <b>3.</b> Only then turn English on and check yourself.<br>
      <b>4.</b> When pinyin starts feeling easy, turn it off. Characters only.</p>
    </div>
    <p class="note">20–30 minutes a day beats two hours once a week. If you understand most of it
    from context, you are at the right level.</p>`;
  const gn = document.getElementById("go-next");
  if(gn) gn.onclick = () => openLessonView(next.id);
  const gr = document.getElementById("go-review");
  if(gr) gr.onclick = () => {
    const pool = reviewPool.length ? reviewPool : LESSONS;
    openLessonView(pool[Math.floor(Math.random() * pool.length)].id);
  };
}

function renderLessons(){
  app.innerHTML = `<h1>Stories</h1>
    <p class="sub">In order. Each story reuses the words from the ones before it.</p>` +
    LESSONS.map((l, i) => `
    <button class="lesson-row ${done.includes(l.id) ? "done" : ""}" data-lesson="${l.id}">
      <span class="lesson-num">${done.includes(l.id) ? "✓" : i + 1}</span>
      <span class="lesson-meta">
        <span class="lesson-title">${esc(l.title)}<span class="zh">${l.zh}</span></span>
        <span class="lesson-sub" style="display:block">${esc(l.blurb)}</span>
      </span>
      ${done.includes(l.id) ? '<span class="lesson-check">✓</span>' : ""}
    </button>`).join("");
  app.querySelectorAll("[data-lesson]").forEach(b => b.onclick = () => openLessonView(b.dataset.lesson));
}

function renderWords(){
  const unlocked = LESSONS.filter(l => done.includes(l.id));
  const words = [];
  const seen = new Set();
  unlocked.forEach(l => l.words.forEach(w => { if(!seen.has(w[0])){ seen.add(w[0]); words.push(w); } }));
  if(!words.length){
    app.innerHTML = `<h1>Words</h1><p class="sub">Finish your first story and its words land here.
    Tap any word to hear it.</p>`;
    return;
  }
  app.innerHTML = `<h1>Words</h1>
    <p class="sub">${words.length} words from ${unlocked.length} finished ${unlocked.length === 1 ? "story" : "stories"}. Tap to hear.</p>
    <div class="word-grid">` +
    words.map(w => `<button class="word-chip" data-say="${esc(w[0])}">
      <span class="w-zh">${w[0]}</span><span class="w-py">${w[1]}</span>
      <span class="w-en">${esc(w[2])}</span></button>`).join("") + `</div>`;
  app.querySelectorAll("[data-say]").forEach(b => b.onclick = () => { stopAudio(); speak(b.dataset.say); });
}

function openLessonView(id){
  stopAudio();
  openLesson = LESSONS.find(l => l.id === id);
  const l = openLesson;
  const idx = LESSONS.indexOf(l);
  const isDone = done.includes(l.id);
  app.innerHTML = `
    <button class="back" id="back">← Stories</button>
    <div class="scene"><svg viewBox="0 0 520 220" role="img" aria-label="${esc(l.title)}">${SCENES[l.scene] || ""}</svg></div>
    <h1 style="margin-top:0">${idx + 1}. ${esc(l.title)} <span style="color:var(--muted);font-size:20px">${l.zh}</span></h1>
    <p class="sub">${esc(l.blurb)}</p>
    ${isDone ? `<div class="done-banner">Finished. Listen again — the second and third time through is where it locks in.</div>` : ""}
    <div class="controls">
      <button class="chip play" id="play-all">▶ Play the story</button>
    </div>
    <div class="controls">
      <button class="chip ${prefs.pinyin ? "on" : ""}" id="tg-pinyin">Pinyin</button>
      <button class="chip ${prefs.english ? "on" : ""}" id="tg-english">English</button>
      <button class="chip ${prefs.slow ? "on" : ""}" id="tg-slow">Slow</button>
    </div>
    <div id="lines">` +
    l.lines.map((line, i) => `
      <div class="sentence" id="line-${i}" data-line="${i}">
        <div class="s-zh">${line[0]}</div>
        <div class="s-py ${prefs.pinyin ? "" : "hidden"}">${line[1]}</div>
        <div class="s-en ${prefs.english ? "" : "hidden"}">${esc(line[2])}</div>
      </div>`).join("") + `
    </div>
    <div class="card" style="margin-top:16px">
      <h2>New words in this story</h2>
      <div class="new-words">` +
      l.words.map(w => `<button class="word-chip" data-say="${esc(w[0])}">
        <span class="w-zh">${w[0]}</span><span class="w-py">${w[1]}</span>
        <span class="w-en">${esc(w[2])}</span></button>`).join("") + `
      </div>
    </div>
    ${isDone
      ? (nextLesson() ? `<button class="btn btn-primary" id="go-next2">Next story: ${esc(nextLesson().title)}</button>` : "")
      : `<button class="btn btn-primary" id="mark-done">I listened — mark finished</button>`}
    <p class="note" style="margin-top:14px">Tap any line to hear it alone. English off first, check after.</p>`;
  window.scrollTo(0, 0);
  document.getElementById("back").onclick = () => { stopAudio(); openLesson = null; render(); };
  document.getElementById("play-all").onclick = () => playAll(l);
  const toggle = (key, btnId, cls) => {
    const b = document.getElementById(btnId);
    b.onclick = () => {
      prefs[key] = !prefs[key];
      store.set("prefs", prefs);
      b.classList.toggle("on", prefs[key]);
      if(cls) document.querySelectorAll("." + cls).forEach(el => el.classList.toggle("hidden", !prefs[key]));
    };
  };
  toggle("pinyin", "tg-pinyin", "s-py");
  toggle("english", "tg-english", "s-en");
  toggle("slow", "tg-slow", null);
  app.querySelectorAll("[data-line]").forEach(el => el.onclick = () => {
    stopAudio();
    el.classList.add("playing");
    playLine(l, Number(el.dataset.line), () => el.classList.remove("playing"));
  });
  app.querySelectorAll("[data-say]").forEach(b => b.onclick = () => { stopAudio(); speak(b.dataset.say); });
  const md = document.getElementById("mark-done");
  if(md) md.onclick = () => {
    if(!done.includes(l.id)) done.push(l.id);
    store.set("done", done);
    touchStreak();
    renderStreak();
    openLessonView(l.id);
  };
  const gn2 = document.getElementById("go-next2");
  if(gn2) gn2.onclick = () => openLessonView(nextLesson().id);
}

function render(){
  renderStreak();
  document.querySelectorAll("#tabbar .tab").forEach(t =>
    t.classList.toggle("active", t.dataset.tab === tab));
  if(tab === "today") renderToday();
  else if(tab === "lessons") renderLessons();
  else renderWords();
}
document.querySelectorAll("#tabbar .tab").forEach(t => t.onclick = () => {
  stopAudio(); openLesson = null; tab = t.dataset.tab; render(); window.scrollTo(0, 0);
});
render();
