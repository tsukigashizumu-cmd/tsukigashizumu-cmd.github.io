/* ゲームの問題に出る値段と、答えに出すアプリ画面の表。LPも、あとで撮るストア画像も、この表の数字を使う。
   金額は 1/100 単位の整数（10000 = 100）。答えはプログラムが計算するので、ここには問題の数字だけを書く。 */

/* 基本の5問。画面は英語・米ドル。ほかの通貨では、数字の並びはそのままで桁だけを変えて出す */
window.TAG_FIVE=[
 {k:'stack',p:10000,a:30,b:20,img:'6802308517-01'},
 {k:'ship',cart:4700,ship:800,item:300,img:'6821840147-01'},
 {k:'ship',cart:4200,ship:600,item:800,img:'6821840147-02'},
 {k:'unit',pa:298,ga:450,pb:348,gb:600,img:'6804760060-01'},
 {k:'cart',budget:10000,items:[4200,3650,2500],img:'6802814389-02'}];

/* 国 → 通貨。書いていない国は米ドル */
window.TAG_CURRENCY=(o=>{const r={};for(const c in o)o[c].split(' ').forEach(x=>r[x]=c);return r})({
 EUR:'at be bg cy de ee es fi fr gr hr ie it lt lu lv mt nl pt si sk',JPY:'jp',KRW:'kr',CNY:'cn',TWD:'tw',HKD:'hk',INR:'in',PKR:'pk',IDR:'id',VND:'vn',THB:'th',PHP:'ph',MYR:'my',SGD:'sg',
 GBP:'gb',CHF:'ch',SEK:'se',NOK:'no',DKK:'dk',PLN:'pl',CZK:'cz',HUF:'hu',RON:'ro',RUB:'ru',UAH:'ua',KZT:'kz',TRY:'tr',ILS:'il',AED:'ae',SAR:'sa',QAR:'qa',EGP:'eg',
 AUD:'au',NZD:'nz',CAD:'ca',MXN:'mx',BRL:'br',COP:'co',CLP:'cl',PEN:'pe',ZAR:'za',NGN:'ng',TZS:'tz'});
/* 通貨 → 桁（$100 を何倍して出すか）。為替ではなく、買い物の値段として自然な桁。書いていない通貨は1倍 */
window.TAG_SCALE={JPY:100,KRW:1000,TWD:10,HKD:10,INR:10,PKR:100,IDR:10000,VND:10000,THB:10,PHP:10,SEK:10,NOK:10,DKK:10,CZK:10,HUF:100,RUB:100,UAH:10,KZT:100,TRY:10,EGP:10,MXN:10,COP:1000,CLP:1000,ZAR:10,NGN:1000,TZS:1000};

/* その言語・その通貨で撮った画面がある言語。画面と同じ数字の問題を出す。
   言語を足すときは、同じ形で1つ足し、画像を screens/<言語>/ に入れる。
   crop はスマホで見せる範囲（画像の上から何％〜何％）。画像が無いときは、画面のかわりに数字の値札を出す */
window.TAG_LOCAL={
 ja:{cur:'JPY',five:[
  {k:'stack',p:4990000,a:30,b:15,img:'6802308517.webp',crop:[16.5,51.5],note:'最後の支払額は、税10％込みの画面です。'},
  {k:'ship',cart:605000,ship:95000,item:50000,img:'6821840147-less.png',crop:[16,50]},
  {k:'ship',cart:630000,ship:55000,item:170000,img:'6821840147-more.webp',crop:[13,46.5]},
  {k:'unit',pa:128000,ga:500,pb:168000,gb:700,img:'6804760060.webp',crop:[16.5,39]},
  {k:'cart',budget:1000000,items:[450000,398000,249000],img:'6802814389.webp',crop:[16.5,58]}]}
};
