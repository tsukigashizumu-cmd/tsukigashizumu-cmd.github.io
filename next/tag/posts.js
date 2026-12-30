/* Xの投稿と、まったく同じ数字の問題。開き方： next/x/granola/ （または next/?p=granola）
   教材用の架空の値段。アプリの値段は書かない。足すときは、投稿の文と画像の数字をそのまま写し、計算を確かめる。
   granola: 12oz $4.80 = 40¢/oz。16oz $7.20 は10%引きで $6.48 = 40.5¢/oz、20%引きで $5.76 = 36¢/oz。レジでは 5.76-4.80 = 96¢ 多い */
window.TAG_POSTS={
 granola:{app:'6804760060',ok:0,
  items:[{size:'12 oz',price:'$4.80'},{size:'16 oz',price:'$7.20'}],
  steps:[{en:'16 oz: 10% off',ja:'16 oz は10％引き',per:['40¢','40.5¢']},{en:'16 oz: 20% off',ja:'16 oz は20％引き',per:['40¢','36¢']}],
  en:{h:'Same granola.<br>Which bag?',q:'Which costs less per ounce?',unit:'per ounce',win:'You beat the big bag.',lose:'So close. Off by 8¢.',
   why:'Even with 10% off, the big bag costs 40.5¢ an ounce. The small one is 40¢.',turn:'Make it 20% off',
   h2:'Now the big bag wins.',why2:'36¢ an ounce against 40¢. But you pay 96¢ more at the register today.',
   own:'Your bags have other numbers. Put them in UnitPrice.',more:'Five more price tags'},
  ja:{h:'どっちの袋を買う？',q:'1オンスあたり、安いのは？',unit:'1オンスあたり',win:'大袋に勝った。',lose:'あと8セントで負け。',
   why:'10％引きでも、大袋は1オンス40.5セント。小袋は40セントです。',turn:'20％引きにしてみる',
   h2:'今度は、大袋の勝ち。',why2:'1オンス36セントと40セント。でも今日レジで払うのは、大袋のほうが96セント多い。',
   own:'あなたの袋は、数字が違います。UnitPrice 単価比較に入れてみる。',more:'値札をあと5枚'}}
};
