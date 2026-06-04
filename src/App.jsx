import { useState } from "react";

const C = {
  appBg:    '#EEF2F7',
  cardBg:   '#FFFFFF',
  sectionBg:'#F5F8FC',
  navy:     '#1A2A4A',
  navyMid:  '#2A4A6A',
  textPri:  '#1A2A4A',
  textSec:  '#4A6A8A',
  textMute: '#8AAAC8',
  border:   '#D0DBE8',
  borderMid:'#B8CCDE',
  coral:    '#D85A30',
  coralBg:  '#FEF1EC',
  green:    '#4A9E6B',
  greenBg:  '#EDF7F2',
  headerFg: '#C8D8E8',
};

const EMOJI = {'クマ':'🐻','リス':'🐿️','ウサギ':'🐰','カエル':'🐸','イヌ':'🐶','タヌキ':'🦝','ネコ':'🐱','コアラ':'🐨','ライオン':'🦁','サル':'🐵','パンダ':'🐼','フクロウ':'🦉','キツネ':'🦊','ゾウ':'🐘','ペンギン':'🐧','サメ':'🦈'};

const ALL_SUSPECTS=[
  {id:1,name:'ベアード',animal:'クマ',group:'G1',gender:'M',hat:true,glasses:true,bag:true,ff:'常に冷静でいるのが、ぼくの流儀だ。',fb:'公園のベンチで、ずっと本を読んでいた。間違いない。',fn:'靴が濡れている。公園付近に水たまりはなかったはずだが。'},
  {id:2,name:'スクワーロ',animal:'リス',group:'G1',gender:'M',hat:true,glasses:true,bag:false,ff:'ぼ、ぼくは何も知らないよ！ほんとうに！',fb:'午後3時は公園でどんぐりを……いや、ただ散歩していただけです！',fn:'話すたびに言葉が変わる。どんぐりという言葉を慌てて隠した。'},
  {id:3,name:'ラベッタ',animal:'ウサギ',group:'G1',gender:'F',hat:true,glasses:true,bag:true,ff:'わたし、何でも見ていますよ。気をつけてくださいね。',fb:'公園で友人を待っていました。でも、その友人は来なかった。',fn:'その「友人」の名前を聞くと、一瞬だけ耳が後ろに倒れた。'},
  {id:4,name:'フロッゲン',animal:'カエル',group:'G1',gender:'F',hat:true,glasses:true,bag:false,ff:'余計なことは話さない。それがわたしのルールよ。',fb:'午後3時、公園の池のそばにいた。ひとりでね。',fn:'池のそばにいたなら、なぜ服に泥がついていないのか。'},
  {id:5,name:'ドッゲル',animal:'イヌ',group:'G2',gender:'M',hat:true,glasses:false,bag:true,ff:'なんでも話すよ！ぼくは隠しごとなんてしないから！',fb:'駅の改札の前で、知り合いを見送っていたんだ。',fn:'その時間帯に「見送られた人物」の記録が見当たらない。'},
  {id:6,name:'タヌーク',animal:'タヌキ',group:'G2',gender:'M',hat:true,glasses:false,bag:false,ff:'わたしのことは気にしないでください。どうせ誰も信じないから。',fb:'駅の待合室で、ひたすら居眠りをしていました。',fn:'その時間帯に待合室にタヌキのような人物はいなかったという。'},
  {id:7,name:'キャッツリー',animal:'ネコ',group:'G2',gender:'F',hat:true,glasses:false,bag:true,ff:'話しかけてもいいけど、答えるかどうかはわたし次第よ。',fb:'駅のホームで電車を待っていた。ただそれだけ。',fn:'その時間帯に駅を通過した電車はなかった。'},
  {id:8,name:'コアルト',animal:'コアラ',group:'G2',gender:'F',hat:true,glasses:false,bag:false,ff:'ねむいのに……なんで起こすの。わたし、何もしてないよ。',fb:'駅のベンチで眠っていたわ。気づいたら夕方だった。',fn:'午後3時ごろ、ベンチに人はいなかったと売店の店員が証言している。'},
  {id:9,name:'ライオネル',animal:'ライオン',group:'G3',gender:'M',hat:false,glasses:true,bag:true,ff:'わたしを疑うとは、なかなか度胸があるね。',fb:'午後7時、公園で部下と打ち合わせをしていた。証人はいくらでもいる。',fn:'その「部下」に確認を取ろうとしたが、全員が連絡不通だった。'},
  {id:10,name:'モンテス',animal:'サル',group:'G3',gender:'M',hat:false,glasses:true,bag:false,ff:'ははは！怪しいって？ぼくほど正直な者はいないよ！',fb:'公園で子どもたちと遊んでいたんだ。楽しかったよ、ほんとに。',fn:'公園にいた子どもたちに聞き込みをしたが、全員が否定した。'},
  {id:11,name:'パンドーラ',animal:'パンダ',group:'G3',gender:'F',hat:false,glasses:true,bag:true,ff:'秘密は、抱えていた方が美しいものよ。',fb:'公園の奥の、誰も来ない場所にいた。ひとりで考え事をしていたの。',fn:'カバンの中に別の人物のものと思われる落とし物が入っていた。'},
  {id:12,name:'バーディン',animal:'フクロウ',group:'G3',gender:'F',hat:false,glasses:true,bag:false,ff:'わたしはすべて見ている。あなたのことも、ね。',fb:'公園の木の上から、夕焼けを見ていたわ。とてもきれいだった。',fn:'木の幹には最近誰かが登った形跡がない。'},
  {id:13,name:'フォクシー',animal:'キツネ',group:'G4',gender:'M',hat:false,glasses:false,bag:true,ff:'証拠がないなら、わたしは無実だ。それが法律だよね？',fb:'午後7時は駅の近くのカフェにいた。レシートもある。',fn:'事件現場まで徒歩1分の場所にあるカフェだった。'},
  {id:14,name:'エレファン',animal:'ゾウ',group:'G4',gender:'M',hat:false,glasses:false,bag:false,ff:'わたしは一度見たことは絶対に忘れない。あなたのことも、ね。',fb:'駅のホームで午後7時の電車を待っていた。それだけだ。',fn:'電車の到着時刻を聞くと「……覚えていない」と答えた。'},
  {id:15,name:'ペンゲン',animal:'ペンギン',group:'G4',gender:'F',hat:false,glasses:false,bag:true,ff:'わたしのスケジュールは完璧よ。隙なんてどこにもない。',fb:'午後7時きっかりに駅に着いて、7時15分の電車に乗った。',fn:'その時間帯の電車にペンゲンの名前は見当たらなかった。'},
  {id:16,name:'シャークス',animal:'サメ',group:'G4',gender:'F',hat:false,glasses:false,bag:false,ff:'……質問は、手短に。',fb:'駅の外で、ひとりで立っていた。待ち合わせだ。相手は来なかったが。',fn:'「待ち合わせ相手」の名前を聞くと、「……言えない」とだけ答えた。'},
];
const SCENARIOS=[
  {id:1,name:'消えた金のバッジ事件',attr:'帽子',brief:'「創立記念式典の前夜、金のバッジが保管庫から消えた。監視カメラには犯人の頭まわりだけが映っていた。頼んだよ。」',win:'「……やはりそうか。金のバッジも、真実も、ね。よくやった。」',lose:'「証拠不十分だ。だが、一度の失敗で諦めるな。続けたまえ。」'},
  {id:2,name:'盗まれた秘密のレシピ事件',attr:'メガネ',brief:'「FIB食堂の秘密のレシピが消えた。犯人の目まわりに手がかりがある。頼んだよ。」',win:'「美味しいものには必ず証拠が残る。ご苦労だった。」',lose:'「レシピはまだどこかにある。続けたまえ。」'},
  {id:3,name:'真夜中の侵入者事件',attr:'性別（M/F）',brief:'「FIB本部の極秘ファイル室に侵入があった。その痕跡を追ってくれたまえ。」',win:'「真夜中に動く者は必ず痕跡を残す。まったくそのとおりだった。」',lose:'「侵入者はまだどこかにいる。続けたまえ。」'},
  {id:4,name:'局長への脅迫状事件',attr:'カバン',brief:'「私のもとに脅迫状が届いた。脅迫状を運んだ荷物に手がかりがある。頼んだよ。」',win:'「解決できたんだから、かみさんも許してくれるでしょう。よくやった。」',lose:'「もう一度、証拠を見直してくれたまえ。」'},
];
const MISSIONS=[
  {day:1,name:'ブリーフィング',mode:'本部',ch:'ユゲーン',brief:'「容疑者の顔と特徴を頭に叩き込んでほしいんですよ。うちのかみさんがね、"知らない顔は疑え"と言うんです。」',steps:['容疑者カード8枚を全員で30秒間見る','合図で体を洗い始める（その間は見ない）','湯船に入ったら何個覚えていたか言い合う']},
  {day:2,name:'目撃者尋問',mode:'本部',ch:'ユゲーン',brief:'「目撃者の証言を引き出せ。うちのかみさんがね、"聞き方で答えは変わる"と言うんですよ。」',steps:['尋問官を1名決める','尋問官が心の中で容疑者を1名選ぶ','Yes/Noで答えられる質問だけで指名する']},
  {day:3,name:'泡の暗号',mode:'現場',ch:'シャワルツ',brief:'「現場の壁に暗号が残されている。シャワーを浴びる前に読め。証拠は消える。」',steps:['（入浴前に親が壁に泡でアイコンを書く）','お風呂場に入って暗号を発見・解読する','シャワー前に全員に宣言する']},
  {day:4,name:'アリバイ照合',mode:'本部',ch:'ユゲーン',brief:'「8名全員のアリバイを記録せよ。今は使えなくても、明日には意味を持つ。」',steps:['容疑者カードを1枚ずつ裏返す','アリバイ（時刻・場所）を声に出して読む','親がメモする']},
  {day:5,name:'証拠解凍',mode:'現場',ch:'シャワルツ',brief:'「氷の中に鍵がある。溶かせ。昨日の情報と照らし合わせろ。」',steps:['冷凍庫から氷を取り出して湯船に入れる','氷を溶かしてトークン2個を回収する','DAY4のメモと照らし合わせて犯人グループを特定']},
  {day:6,name:'最終鑑定',mode:'本部',ch:'ユゲーン',brief:'「残り2名だ。うちのかみさんがね、"最後は質問力だ"と言うんですよ。」',steps:['候補2名の属性アイコンを比較する','2名で異なるアイコンを見つける','親にYes/Noで1回だけ質問する']},
  {day:7,name:'最終指名',mode:'両名',ch:'ユゲーン＋シャワルツ',brief:'「……頼んだよ。」',steps:['全員でDAY1〜6の証拠を振り返る','体を洗ってシャワーを浴びる','「犯人は○○です！」と宣言して封筒を開ける']},
];
const GC={
  G1:{c:'#4A9E6B',bg:'#EDF7F2',label:'公園・午後3時',tok:'午後3時 ＋ 公園'},
  G2:{c:'#D85A30',bg:'#FEF1EC',label:'駅・午後3時',tok:'午後3時 ＋ 駅'},
  G3:{c:'#378ADD',bg:'#EBF4FD',label:'公園・午後7時',tok:'午後7時 ＋ 公園'},
  G4:{c:'#BA7517',bg:'#FDF5E6',label:'駅・午後7時',tok:'午後7時 ＋ 駅'},
};
function pickWeek(){const by={G1:[],G2:[],G3:[],G4:[]};ALL_SUSPECTS.forEach(s=>by[s.group].push(s));return Object.values(by).flatMap(g=>[...g].sort(()=>Math.random()-0.5).slice(0,2));}

function AttrGrid({s,large}){
  const attrs=[
    {label:'帽子',icon:'🎩',active:s.hat},
    {label:'眼鏡',icon:'👓',active:s.glasses},
    {label:s.gender==='M'?'男性':'女性',icon:s.gender==='M'?'♂':'♀',active:true,isFemale:s.gender==='F'},
    {label:'カバン',icon:'👜',active:s.bag},
  ];
  return(
    <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 1fr',gap:large?6:4,marginTop:large?10:6}}>
      {attrs.map(a=>{
        const isFem=a.isFemale;const on=a.active;
        const bg=on?(isFem?'#FCE8F0':(a.label==='男性'?'#E8F0FC':'#EEF2F7')):'#F8F9FA';
        const border=on?(isFem?'#D08098':(a.label==='男性'?'#7098D0':C.borderMid)):C.border;
        const col=on?(isFem?'#A02060':(a.label==='男性'?'#2050A0':C.textPri)):'#BECCDA';
        return(
          <div key={a.label} style={{background:bg,border:`1.5px solid ${border}`,borderRadius:7,padding:large?'7px 4px':'4px 2px',textAlign:'center'}}>
            <div style={{fontSize:large?17:13,lineHeight:1,opacity:on?1:0.3}}>{a.icon}</div>
            <div style={{fontSize:large?9:7,color:col,marginTop:2,fontWeight:600,lineHeight:1.2}}>{a.label}</div>
            <div style={{fontSize:large?8:7,color:on?col:'#BECCDA',marginTop:1,fontWeight:700}}>{on?'◉':'✗'}</div>
          </div>
        );
      })}
    </div>
  );
}

function SuspectCard({s,onClick,mini}){
  const gc=GC[s.group];const emoji=EMOJI[s.animal]||'🐾';
  return(
    <div onClick={()=>onClick&&onClick(s)} style={{background:C.cardBg,borderRadius:12,border:`1.5px solid ${C.border}`,borderLeft:`4px solid ${gc.c}`,overflow:'hidden',cursor:onClick?'pointer':'default',transition:'transform 0.15s,box-shadow 0.15s',boxShadow:'0 1px 6px rgba(26,42,74,0.08)'}}
    onMouseEnter={e=>{if(onClick){e.currentTarget.style.transform='translateY(-2px)';e.currentTarget.style.boxShadow=`0 6px 20px rgba(26,42,74,0.15),0 0 0 2px ${gc.c}44`;}}}
    onMouseLeave={e=>{e.currentTarget.style.transform='translateY(0)';e.currentTarget.style.boxShadow='0 1px 6px rgba(26,42,74,0.08)';}}>
      <div style={{height:3,background:`linear-gradient(90deg,${gc.c},${gc.c}88)`}}/>
      <div style={{padding:mini?'10px 10px 0':'12px 12px 0',display:'flex',alignItems:'center',gap:10}}>
        <div style={{width:mini?40:48,height:mini?40:48,borderRadius:'50%',flexShrink:0,background:gc.bg,border:`2px solid ${gc.c}55`,display:'flex',alignItems:'center',justifyContent:'center',fontSize:mini?22:28}}>{emoji}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:mini?14:16,fontWeight:800,color:C.textPri,letterSpacing:'0.3px',lineHeight:1.1,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{s.name}</div>
          <div style={{display:'flex',alignItems:'center',gap:5,marginTop:3}}>
            <span style={{fontSize:9,color:gc.c,fontWeight:700,letterSpacing:'0.5px'}}>{s.animal}</span>
            <span style={{fontSize:8,color:C.textMute,border:`1px solid ${C.border}`,padding:'0px 4px',borderRadius:3,fontFamily:'monospace'}}>{s.group}</span>
          </div>
        </div>
      </div>
      <div style={{padding:mini?'0 10px 10px':'0 12px 12px'}}>
        <AttrGrid s={s} large={!mini}/>
        {!mini&&onClick&&<div style={{marginTop:8,fontSize:10,color:C.textSec,fontStyle:'italic',lineHeight:1.5,borderTop:`1px solid ${C.border}`,paddingTop:6,overflow:'hidden',maxHeight:28}}>❝ {s.ff}</div>}
      </div>
    </div>
  );
}

function Modal({onClose,children,title,subtitle}){
  return(
    <div style={{position:'fixed',inset:0,background:'rgba(10,24,48,0.7)',zIndex:100,display:'flex',flexDirection:'column',overflowY:'auto'}}>
      <div style={{display:'flex',alignItems:'center',padding:'14px 16px',borderBottom:'1px solid rgba(255,255,255,0.15)',background:C.navy,position:'sticky',top:0}}>
        {onClose&&<button onClick={onClose} style={{background:'none',border:'none',color:C.headerFg,fontSize:20,cursor:'pointer',marginRight:12,padding:'0 4px',lineHeight:1}}>←</button>}
        <div>
          <div style={{color:'white',fontFamily:'monospace',fontSize:12,letterSpacing:'2px',textTransform:'uppercase'}}>{title}</div>
          {subtitle&&<div style={{fontSize:9,color:C.headerFg,fontFamily:'monospace',marginTop:1}}>{subtitle}</div>}
        </div>
      </div>
      <div style={{flex:1,padding:16,background:C.appBg}}>{children}</div>
    </div>
  );
}

function CardDetail({s,alibisOn,onClose}){
  const [back,setBack]=useState(false);const gc=GC[s.group];const emoji=EMOJI[s.animal]||'🐾';
  return(
    <Modal onClose={onClose} title="容疑者ファイル" subtitle={`FILE NO.${String(s.id).padStart(3,'0')} · ${s.group}`}>
      <div style={{background:gc.bg,borderRadius:14,padding:20,border:`2px solid ${gc.c}44`,marginBottom:16,textAlign:'center',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',top:-15,right:-15,fontSize:80,opacity:0.07,lineHeight:1}}>{emoji}</div>
        <div style={{fontSize:52,lineHeight:1,marginBottom:10}}>{emoji}</div>
        <div style={{fontSize:28,fontWeight:800,color:C.textPri,marginBottom:4}}>{s.name}</div>
        <div style={{fontSize:12,color:gc.c,fontWeight:700,letterSpacing:'2px',marginBottom:12}}>{s.animal.toUpperCase()} · {gc.label}</div>
        <div style={{maxWidth:280,margin:'0 auto'}}><AttrGrid s={s} large/></div>
      </div>
      <div style={{display:'flex',gap:8,marginBottom:16}}>
        {['表面 — プロフィール','裏面 — アリバイ'].map((lbl,i)=>(
          <button key={i} onClick={()=>{if(i===1&&!alibisOn)return;setBack(i===1);}} style={{flex:1,padding:'10px',borderRadius:8,border:`1.5px solid ${back===(i===1)?gc.c:C.border}`,cursor:i===1&&!alibisOn?'not-allowed':'pointer',background:back===(i===1)?gc.c:C.cardBg,color:back===(i===1)?'white':(i===1&&!alibisOn?C.textMute:C.textPri),fontSize:12,fontWeight:600,transition:'all 0.2s'}}>
            {i===1&&!alibisOn?'🔒 ':''}{lbl}
          </button>
        ))}
      </div>
      {!back?(
        <div style={{background:C.cardBg,borderRadius:10,padding:16,border:`1px solid ${C.border}`}}>
          <div style={{fontSize:10,color:C.textMute,fontFamily:'monospace',marginBottom:8,letterSpacing:'1px',textTransform:'uppercase'}}>// Statement</div>
          <div style={{fontSize:14,color:C.textPri,lineHeight:1.8,fontStyle:'italic'}}>❝ {s.ff}</div>
        </div>
      ):(
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          <div style={{background:C.cardBg,borderRadius:10,padding:16,border:`1.5px solid ${gc.c}55`}}>
            <div style={{fontSize:10,color:gc.c,fontFamily:'monospace',marginBottom:10,letterSpacing:'1px',fontWeight:700}}>// ALIBI REPORT</div>
            <div style={{display:'flex',gap:10,marginBottom:12}}>
              {[{label:'目撃時刻',val:s.group==='G1'||s.group==='G2'?'午後3時':'午後7時'},{label:'目撃場所',val:s.group==='G1'||s.group==='G3'?'公園':'駅'}].map(item=>(
                <div key={item.label} style={{background:gc.bg,border:`1px solid ${gc.c}44`,borderRadius:8,padding:'10px',flex:1,textAlign:'center'}}>
                  <div style={{fontSize:9,color:gc.c,fontWeight:700}}>{item.label}</div>
                  <div style={{fontSize:17,color:C.textPri,fontWeight:800,marginTop:3}}>{item.val}</div>
                </div>
              ))}
            </div>
            <div style={{fontSize:13,color:C.textPri,lineHeight:1.7,fontStyle:'italic'}}>❝ {s.fb}</div>
          </div>
          <div style={{background:C.coralBg,borderRadius:10,padding:14,border:`1px solid ${C.coral}44`}}>
            <div style={{fontSize:10,color:C.coral,fontFamily:'monospace',marginBottom:6,letterSpacing:'1px',fontWeight:700}}>// INVESTIGATOR NOTE</div>
            <div style={{fontSize:12,color:C.textPri,lineHeight:1.6}}>※ {s.fn}</div>
          </div>
        </div>
      )}
    </Modal>
  );
}

function MissionView({day,scenario,onClose}){
  const m=MISSIONS[day-1];const isF=m.mode==='現場';const ac=isF?C.coral:'#2A5A8A';const acBg=isF?C.coralBg:C.sectionBg;
  return(
    <Modal onClose={onClose} title={`DAY ${day} ミッション`} subtitle={m.name}>
      <div style={{display:'flex',gap:8,marginBottom:14}}>
        <div style={{background:acBg,border:`1.5px solid ${ac}`,borderRadius:8,padding:'5px 12px'}}><span style={{fontSize:10,color:ac,fontWeight:700}}>{m.mode}モード</span></div>
        <div style={{background:C.sectionBg,border:`1px solid ${C.border}`,borderRadius:8,padding:'5px 12px'}}><span style={{fontSize:10,color:C.textSec,fontWeight:600}}>{m.ch}</span></div>
      </div>
      <div style={{fontSize:24,fontWeight:800,color:C.textPri,marginBottom:14}}>{m.name}</div>
      {day===3&&scenario&&(
        <div style={{background:C.greenBg,border:`1.5px solid ${C.green}`,borderRadius:10,padding:'12px 14px',marginBottom:14,display:'flex',alignItems:'center',gap:12}}>
          <div style={{fontSize:24}}>📝</div>
          <div><div style={{fontSize:10,color:C.green,fontWeight:700,marginBottom:2}}>今日の暗号（親が泡で書くもの）</div><div style={{fontSize:14,color:C.textPri}}>指定属性：<strong style={{color:C.navy,fontSize:16}}>{scenario.attr}</strong></div></div>
        </div>
      )}
      <div style={{background:C.cardBg,borderRadius:10,padding:16,border:`1px solid ${C.border}`,marginBottom:14}}>
        <div style={{fontSize:10,color:ac,fontFamily:'monospace',letterSpacing:'1px',marginBottom:8,fontWeight:700}}>//{m.ch.toUpperCase()} BRIEFING</div>
        <div style={{fontSize:13,color:C.textPri,lineHeight:1.8,fontStyle:'italic'}}>{m.brief}</div>
      </div>
      <div style={{background:C.cardBg,borderRadius:10,padding:16,border:`1px solid ${C.border}`}}>
        <div style={{fontSize:10,color:C.textMute,fontFamily:'monospace',letterSpacing:'1px',marginBottom:12,fontWeight:600}}>MISSION STEPS</div>
        {m.steps.map((st,i)=>(
          <div key={i} style={{display:'flex',gap:12,marginBottom:i<m.steps.length-1?12:0,alignItems:'flex-start'}}>
            <div style={{width:26,height:26,borderRadius:'50%',background:acBg,border:`2px solid ${ac}`,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}><span style={{fontSize:12,color:ac,fontWeight:800}}>{i+1}</span></div>
            <div style={{fontSize:13,color:C.textPri,lineHeight:1.6,paddingTop:4}}>{st}</div>
          </div>
        ))}
      </div>
    </Modal>
  );
}

function SetupConfirmModal({game,onClose}){
  const [pinInput,setPinInput]=useState('');const [revealed,setRevealed]=useState(false);const [wrong,setWrong]=useState(false);
  function tryReveal(){if(pinInput===game.pin){setRevealed(true);setWrong(false);}else{setWrong(true);setPinInput('');}}
  const gc=GC[game.culprit.group];
  return(
    <Modal onClose={onClose} title="今週のセットアップ確認" subtitle="FOR PARENTS ONLY">
      <div style={{background:C.coralBg,border:`1.5px solid ${C.coral}55`,borderRadius:12,padding:14,marginBottom:14}}>
        <div style={{fontSize:10,color:C.coral,fontWeight:700,marginBottom:6,fontFamily:'monospace'}}>CASE FILE</div>
        <div style={{fontSize:15,fontWeight:800,color:C.textPri,marginBottom:4}}>SCENARIO 0{game.scenario.id}　{game.scenario.name}</div>
        <div style={{fontSize:11,color:C.textSec,fontWeight:600}}>DAY3指定属性：{game.scenario.attr}</div>
      </div>
      <div style={{background:C.cardBg,borderRadius:12,padding:14,border:`1px solid ${C.border}`,marginBottom:14}}>
        <div style={{fontSize:10,color:C.textMute,fontFamily:'monospace',marginBottom:10,fontWeight:600}}>今週の容疑者 ({game.week.length}名)</div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6}}>
          {game.week.map(s=>{const g=GC[s.group];return(
            <div key={s.id} style={{background:C.sectionBg,borderRadius:8,padding:'8px 10px',borderLeft:`3px solid ${g.c}`,display:'flex',alignItems:'center',gap:8}}>
              <span style={{fontSize:18}}>{EMOJI[s.animal]||'🐾'}</span>
              <div><div style={{fontSize:12,fontWeight:700,color:C.textPri}}>{s.name}</div><div style={{fontSize:8,color:g.c,fontWeight:700}}>{s.animal}·{s.group}</div></div>
            </div>
          );})}
        </div>
      </div>
      <div style={{background:C.greenBg,borderRadius:12,padding:14,border:`1.5px solid ${C.green}55`,marginBottom:14}}>
        <div style={{fontSize:10,color:C.green,fontFamily:'monospace',marginBottom:10,fontWeight:700}}>準備チェック</div>
        {[{icon:'🧊',label:'製氷トレーに封入するトークン',val:gc.tok},{icon:'📝',label:'DAY3で泡に書く属性',val:game.scenario.attr}].map(item=>(
          <div key={item.label} style={{display:'flex',alignItems:'center',gap:10,background:C.cardBg,borderRadius:8,padding:'10px 12px',marginBottom:6}}>
            <span style={{fontSize:20}}>{item.icon}</span>
            <div><div style={{fontSize:10,color:C.textSec,marginBottom:2}}>{item.label}</div><div style={{fontSize:14,fontWeight:800,color:C.textPri}}>{item.val}</div></div>
          </div>
        ))}
      </div>
      <div style={{background:revealed?gc.bg:C.cardBg,borderRadius:12,padding:14,border:`1.5px solid ${revealed?gc.c:C.border}`,transition:'all 0.3s'}}>
        <div style={{fontSize:10,color:C.textMute,fontFamily:'monospace',marginBottom:10,fontWeight:600}}>犯人確認（PIN入力で表示）</div>
        {!revealed?(
          <div>
            <div style={{display:'flex',gap:8}}>
              <input value={pinInput} onChange={e=>setPinInput(e.target.value.replace(/\D/g,'').slice(0,4))} type="number" placeholder="PIN" style={{flex:1,background:C.sectionBg,border:wrong?`2px solid ${C.coral}`:`1.5px solid ${C.border}`,borderRadius:8,padding:'10px',color:wrong?C.coral:C.textPri,fontSize:20,fontFamily:'monospace',letterSpacing:'8px',textAlign:'center',outline:'none'}} onKeyDown={e=>e.key==='Enter'&&tryReveal()}/>
              <button disabled={pinInput.length!==4} onClick={tryReveal} style={{padding:'10px 16px',borderRadius:8,border:'none',background:pinInput.length===4?C.navy:'#E0E8F0',color:pinInput.length===4?'white':C.textMute,fontWeight:700,cursor:pinInput.length===4?'pointer':'not-allowed',fontSize:13}}>確認</button>
            </div>
            {wrong&&<div style={{textAlign:'center',fontSize:11,color:C.coral,fontWeight:700,marginTop:6}}>PINが違います</div>}
          </div>
        ):(
          <div style={{textAlign:'center',padding:'10px 0'}}>
            <div style={{fontSize:40,marginBottom:8}}>{EMOJI[game.culprit.animal]||'🐾'}</div>
            <div style={{fontSize:26,fontWeight:800,color:C.textPri,marginBottom:4}}>{game.culprit.name}</div>
            <div style={{fontSize:12,color:gc.c,fontWeight:700,letterSpacing:'1.5px'}}>{game.culprit.animal.toUpperCase()} · {gc.label}</div>
            <button onClick={()=>{setRevealed(false);setPinInput('');}} style={{marginTop:12,padding:'6px 14px',borderRadius:6,border:`1px solid ${C.border}`,background:C.sectionBg,color:C.textSec,fontSize:10,cursor:'pointer'}}>再度隠す</button>
          </div>
        )}
      </div>
    </Modal>
  );
}

function SetupScreen({onComplete,onClose}){
  const [step,setStep]=useState(0);const [sc,setSc]=useState(null);const [week,setWeek]=useState(()=>pickWeek());const [culprit,setCulprit]=useState(null);const [pin,setPin]=useState('');const gc=culprit?GC[culprit.group]:null;
  return(
    <Modal onClose={onClose} title="週次セットアップ" subtitle="FOR PARENTS ONLY">
      <div style={{display:'flex',gap:6,marginBottom:20}}>{['シナリオ','容疑者','犯人','確認'].map((l,i)=><div key={i} style={{flex:1}}><div style={{height:4,borderRadius:2,background:step>i?C.green:step===i?C.navy:C.border,marginBottom:4,transition:'background 0.3s'}}/><div style={{fontSize:8,color:step>=i?C.textSec:C.textMute,fontFamily:'monospace',textAlign:'center',fontWeight:600}}>{l}</div></div>)}</div>
      {step===0&&<div>
        <div style={{fontSize:16,fontWeight:800,color:C.textPri,marginBottom:4}}>シナリオを選ぶ</div>
        <div style={{fontSize:11,color:C.textSec,marginBottom:16}}>今週の事件テーマを選択してください</div>
        <div style={{display:'flex',flexDirection:'column',gap:10}}>
          {SCENARIOS.map(s=>(
            <button key={s.id} onClick={()=>setSc(s)} style={{background:sc?.id===s.id?C.sectionBg:C.cardBg,border:`2px solid ${sc?.id===s.id?C.navy:C.border}`,borderRadius:12,padding:'14px',cursor:'pointer',textAlign:'left',transition:'all 0.2s',boxShadow:sc?.id===s.id?`0 0 0 1px ${C.navy}`:'none'}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}><div style={{fontSize:9,color:C.textMute,fontFamily:'monospace',fontWeight:600}}>SCENARIO 0{s.id}</div>{sc?.id===s.id&&<div style={{fontSize:10,color:C.navy,fontWeight:800}}>◉ 選択中</div>}</div>
              <div style={{fontSize:14,fontWeight:700,color:C.textPri,marginBottom:4}}>{s.name}</div>
              <div style={{fontSize:10,color:C.textSec}}>DAY3指定属性：<strong>{s.attr}</strong></div>
            </button>
          ))}
        </div>
        <button disabled={!sc} onClick={()=>setStep(1)} style={{width:'100%',marginTop:20,padding:'14px',borderRadius:10,border:'none',background:sc?C.navy:'#E0E8F0',color:sc?'white':C.textMute,fontWeight:700,fontSize:14,cursor:sc?'pointer':'not-allowed'}}>次へ →</button>
      </div>}
      {step===1&&<div>
        <div style={{fontSize:16,fontWeight:800,color:C.textPri,marginBottom:4}}>今週の容疑者 8名</div>
        <div style={{fontSize:11,color:C.textSec,marginBottom:12}}>各グループから2名ずつ自動選定しました</div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:14}}>{week.map(s=><SuspectCard key={s.id} s={s} mini/>)}</div>
        <button onClick={()=>{setWeek(pickWeek());setCulprit(null);}} style={{width:'100%',padding:'10px',borderRadius:8,border:`1.5px solid ${C.border}`,background:C.cardBg,color:C.textSec,fontSize:12,cursor:'pointer',fontWeight:600,marginBottom:10}}>🔀 もう一度抽選する</button>
        <button onClick={()=>setStep(2)} style={{width:'100%',padding:'14px',borderRadius:10,border:'none',background:C.navy,color:'white',fontWeight:700,fontSize:14,cursor:'pointer'}}>次へ →</button>
      </div>}
      {step===2&&<div>
        <div style={{fontSize:16,fontWeight:800,color:C.textPri,marginBottom:4}}>犯人を選ぶ</div>
        <div style={{fontSize:11,color:C.textSec,marginBottom:12}}>タップして今週の犯人を秘密裏に選定してください</div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8,marginBottom:14}}>
          {week.map(s=>(
            <div key={s.id} onClick={()=>setCulprit(s)} style={{background:culprit?.id===s.id?C.coralBg:C.cardBg,border:`2px solid ${culprit?.id===s.id?C.coral:C.border}`,borderRadius:10,padding:'14px',cursor:'pointer',transition:'all 0.2s',textAlign:'center'}}>
              <div style={{fontSize:28,marginBottom:6}}>{EMOJI[s.animal]||'🐾'}</div>
              <div style={{fontSize:14,fontWeight:800,color:C.textPri}}>{s.name}</div>
              <div style={{fontSize:9,color:GC[s.group].c,fontWeight:700,marginTop:2}}>{s.animal}</div>
              {culprit?.id===s.id&&<div style={{fontSize:10,color:C.coral,marginTop:6,fontWeight:800}}>◉ 選択済み</div>}
            </div>
          ))}
        </div>
        <button disabled={!culprit} onClick={()=>setStep(3)} style={{width:'100%',padding:'14px',borderRadius:10,border:'none',background:culprit?C.coral:'#E0E8F0',color:culprit?'white':C.textMute,fontWeight:700,fontSize:14,cursor:culprit?'pointer':'not-allowed'}}>封印する →</button>
      </div>}
      {step===3&&culprit&&gc&&sc&&<div>
        <div style={{fontSize:16,fontWeight:800,color:C.textPri,marginBottom:14}}>セットアップ確認</div>
        <div style={{background:gc.bg,borderRadius:12,padding:16,border:`2px solid ${gc.c}55`,marginBottom:12}}>
          <div style={{fontSize:10,color:gc.c,fontFamily:'monospace',marginBottom:8,fontWeight:700}}>// 犯人（秘密）</div>
          <div style={{display:'flex',alignItems:'center',gap:12}}><span style={{fontSize:36}}>{EMOJI[culprit.animal]||'🐾'}</span><div><div style={{fontSize:22,fontWeight:800,color:C.textPri}}>{culprit.name}</div><div style={{fontSize:11,color:gc.c,fontWeight:700,marginTop:2}}>{culprit.animal}·{gc.label}</div></div></div>
        </div>
        <div style={{background:C.greenBg,borderRadius:10,padding:14,border:`1.5px solid ${C.green}55`,marginBottom:12}}>
          <div style={{fontSize:10,color:C.green,fontFamily:'monospace',marginBottom:8,fontWeight:700}}>//準備すること</div>
          {[{icon:'🧊',label:'製氷トレーに封入',val:gc.tok},{icon:'📝',label:'DAY3で泡に書く属性',val:sc.attr}].map(item=>(
            <div key={item.label} style={{display:'flex',gap:10,alignItems:'center',marginBottom:6}}><span>{item.icon}</span><div><div style={{fontSize:10,color:C.textSec}}>{item.label}</div><div style={{fontSize:13,fontWeight:800,color:C.textPri}}>{item.val}</div></div></div>
          ))}
        </div>
        <div style={{background:C.sectionBg,borderRadius:10,padding:14,border:`1px solid ${C.border}`,marginBottom:16}}>
          <div style={{fontSize:10,color:C.textMute,fontFamily:'monospace',marginBottom:8,fontWeight:600}}>封筒PINを設定（4桁）</div>
          <input value={pin} onChange={e=>setPin(e.target.value.replace(/\D/g,'').slice(0,4))} type="number" placeholder="0000" style={{width:'100%',background:C.cardBg,border:`2px solid ${pin.length===4?C.green:C.border}`,borderRadius:8,padding:'10px 12px',color:C.textPri,fontSize:24,fontFamily:'monospace',letterSpacing:'10px',textAlign:'center',outline:'none',boxSizing:'border-box',transition:'border 0.2s'}}/>
        </div>
        <button disabled={pin.length!==4} onClick={()=>onComplete({week,culprit,scenario:sc,pin,day:1})} style={{width:'100%',padding:'14px',borderRadius:10,border:'none',background:pin.length===4?C.green:'#E0E8F0',color:pin.length===4?'white':C.textMute,fontWeight:700,fontSize:14,cursor:pin.length===4?'pointer':'not-allowed'}}>セットアップ完了 ✓</button>
      </div>}
    </Modal>
  );
}

function EnvelopeScreen({culprit,pin,scenario,onClose}){
  const [input,setInput]=useState('');const [opened,setOpened]=useState(false);const [wrong,setWrong]=useState(false);
  function tryOpen(){if(input===pin){setOpened(true);setWrong(false);}else{setWrong(true);setInput('');}}
  const gc=culprit?GC[culprit.group]:null;
  return(
    <Modal onClose={onClose} title="DAY7 — 最終指名">
      {!opened?(
        <div>
          <div style={{textAlign:'center',padding:'28px 0 32px',borderBottom:`1px solid ${C.border}`,marginBottom:24}}><div style={{fontSize:56,marginBottom:12}}>📁</div><div style={{fontSize:15,color:C.textPri,fontWeight:700,marginBottom:4}}>FIB EYES ONLY</div><div style={{fontSize:11,color:C.textSec}}>シャワーを浴び終わったら開封せよ</div></div>
          <div style={{background:C.coralBg,borderRadius:10,padding:16,border:`1.5px solid ${C.coral}55`,marginBottom:20}}>
            <div style={{fontSize:10,color:C.coral,fontWeight:700,fontFamily:'monospace',marginBottom:8}}>// YUGEN BRIEFING</div>
            <div style={{fontSize:13,color:C.textPri,lineHeight:1.8,fontStyle:'italic'}}>「シャワーを浴びたか。よし。PINを入力して、封筒を開けたまえ。うちのかみさんがね、"答えはもうそこにある"と言うんですよ。」</div>
          </div>
          <div style={{marginBottom:16}}>
            <div style={{fontSize:11,color:C.textSec,fontWeight:600,marginBottom:10,textAlign:'center'}}>PINを入力</div>
            <input value={input} onChange={e=>setInput(e.target.value.replace(/\D/g,'').slice(0,4))} type="number" placeholder="••••" style={{width:'100%',background:C.sectionBg,border:wrong?`2px solid ${C.coral}`:`2px solid ${C.border}`,borderRadius:10,padding:'16px',color:wrong?C.coral:C.textPri,fontSize:30,fontFamily:'monospace',letterSpacing:'14px',textAlign:'center',outline:'none',boxSizing:'border-box',transition:'border 0.2s'}} onKeyDown={e=>e.key==='Enter'&&tryOpen()}/>
            {wrong&&<div style={{textAlign:'center',fontSize:12,color:C.coral,fontWeight:700,marginTop:6}}>PINが違います</div>}
          </div>
          <button disabled={input.length!==4} onClick={tryOpen} style={{width:'100%',padding:'15px',borderRadius:10,border:'none',background:input.length===4?C.coral:'#E0E8F0',color:input.length===4?'white':C.textMute,fontWeight:700,fontSize:15,cursor:input.length===4?'pointer':'not-allowed'}}>封筒を開ける</button>
        </div>
      ):(
        <div>
          <div style={{background:gc?.bg,borderRadius:16,padding:28,border:`2px solid ${gc?.c}`,textAlign:'center',marginBottom:20}}>
            <div style={{fontSize:56,marginBottom:12}}>{EMOJI[culprit.animal]||'🐾'}</div>
            <div style={{fontSize:12,color:gc?.c,fontFamily:'monospace',letterSpacing:'2px',marginBottom:10,fontWeight:700}}>// 真犯人</div>
            <div style={{fontSize:32,fontWeight:800,color:C.textPri,marginBottom:6}}>{culprit.name}</div>
            <div style={{fontSize:14,color:gc?.c,fontWeight:700,letterSpacing:'2px'}}>{culprit.animal.toUpperCase()}</div>
            <div style={{marginTop:10,fontSize:11,color:C.textSec,fontWeight:600}}>{gc?.label}</div>
          </div>
          {scenario&&<div style={{background:C.cardBg,borderRadius:10,padding:16,border:`1px solid ${C.border}`,marginBottom:14}}><div style={{fontSize:10,color:C.textMute,fontFamily:'monospace',marginBottom:8,fontWeight:700}}>//YUGEN</div><div style={{fontSize:13,color:C.textPri,lineHeight:1.8,fontStyle:'italic'}}>{scenario.win}</div></div>}
          <button onClick={onClose} style={{width:'100%',padding:'14px',borderRadius:10,border:'none',background:C.green,color:'white',fontWeight:700,fontSize:14,cursor:'pointer'}}>捜査完了 ✓</button>
        </div>
      )}
    </Modal>
  );
}

export default function App(){
  const [game,setGame]=useState(null);const [modal,setModal]=useState(null);const [showSetup,setShowSetup]=useState(false);
  function handleSetupComplete(data){setGame({...data,alibisOn:false});setShowSetup(false);}
  function advanceDay(){if(!game)return;const nd=Math.min(game.day+1,7);setGame(g=>({...g,day:nd,alibisOn:nd>=4?true:g.alibisOn}));}
  const mission=game?MISSIONS[game.day-1]:null;const isF=mission?.mode==='現場';const ac=isF?C.coral:C.navyMid;const acBg=isF?C.coralBg:C.sectionBg;
  return(
    <div style={{minHeight:'100vh',background:C.appBg,color:C.textPri,fontFamily:'"Noto Sans JP",sans-serif',maxWidth:480,margin:'0 auto'}}>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;700;800&display=swap"/>
      <div style={{background:C.navy,padding:'14px 16px 12px',position:'sticky',top:0,zIndex:10,boxShadow:'0 2px 8px rgba(26,42,74,0.3)'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
          <div>
            <div style={{fontSize:10,color:C.headerFg,fontFamily:'monospace',letterSpacing:'3px',marginBottom:2,opacity:0.7}}>〜〜〜 FIB</div>
            <div style={{fontSize:18,fontWeight:800,color:'white',letterSpacing:'2px'}}>フロファイリング</div>
          </div>
          {game&&(
            <button onClick={()=>setModal('mission')} style={{background:isF?'rgba(216,90,48,0.25)':'rgba(200,216,232,0.15)',border:`1.5px solid ${isF?C.coral:C.headerFg}`,borderRadius:8,padding:'5px 12px',textAlign:'center',cursor:'pointer'}}>
              <div style={{fontSize:9,color:isF?C.coral:C.headerFg,fontFamily:'monospace',lineHeight:1.3}}>DAY {game.day}</div>
              <div style={{fontSize:11,fontWeight:800,color:isF?C.coral:'white'}}>{mission?.name}</div>
            </button>
          )}
        </div>
      </div>
      <div style={{padding:16}}>
        {!game?(
          <div style={{paddingTop:32,textAlign:'center'}}>
            <div style={{fontSize:10,color:C.textMute,fontFamily:'monospace',letterSpacing:'3px',marginBottom:14}}>FURO INVESTIGATION BUREAU</div>
            <div style={{fontSize:42,fontWeight:800,color:C.navy,marginBottom:6}}>FIB</div>
            <div style={{fontSize:24,fontWeight:300,color:C.textSec,marginBottom:24}}>捜査開始</div>
            <div style={{background:C.cardBg,borderRadius:12,padding:20,border:`1.5px solid ${C.border}`,marginBottom:24,textAlign:'left',boxShadow:'0 1px 6px rgba(26,42,74,0.08)'}}>
              <div style={{fontSize:10,color:C.textMute,fontFamily:'monospace',marginBottom:8,fontWeight:600}}>// YUGEN DIRECTOR</div>
              <div style={{fontSize:13,color:C.textPri,lineHeight:1.8,fontStyle:'italic'}}>「ああ、来てくれたね。ユゲーンだ。うちのかみさんがね、"ちゃんとお風呂に入りなさい"と言うんですよ。これが捜査の鉄則でして。頼んだよ、捜査官。」</div>
            </div>
            <button onClick={()=>setShowSetup(true)} style={{width:'100%',padding:'16px',borderRadius:12,border:'none',background:C.navy,color:'white',fontSize:15,fontWeight:700,cursor:'pointer',letterSpacing:'1px',boxShadow:'0 4px 16px rgba(26,42,74,0.3)'}}>今週のセットアップを開始する</button>
          </div>
        ):(
          <div>
            {game.scenario&&(
              <div style={{background:C.coralBg,border:`1.5px solid ${C.coral}55`,borderRadius:10,padding:'10px 14px',marginBottom:14,display:'flex',alignItems:'center',gap:8}}>
                <div style={{flex:1}}>
                  <div style={{fontSize:9,color:C.coral,fontFamily:'monospace',fontWeight:700,marginBottom:2}}>CASE FILE #{game.scenario.id.toString().padStart(2,'0')}</div>
                  <div style={{fontSize:13,fontWeight:700,color:C.textPri}}>{game.scenario.name}</div>
                </div>
                <div style={{fontSize:9,color:C.coral,fontFamily:'monospace',border:`1.5px solid ${C.coral}`,padding:'2px 6px',borderRadius:3,fontWeight:700}}>OPEN</div>
              </div>
            )}
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:10}}>
              <div style={{fontSize:11,color:C.textSec,fontWeight:700}}>今週の容疑者　{game.week.length}名</div>
              {game.alibisOn&&<div style={{fontSize:9,color:C.green,fontWeight:700,background:C.greenBg,border:`1px solid ${C.green}`,padding:'2px 8px',borderRadius:4}}>🔓 アリバイ解放済</div>}
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:16}}>{game.week.map(s=><SuspectCard key={s.id} s={s} onClick={s=>setModal({type:'card',s})}/>)}</div>
            <div style={{background:C.cardBg,borderRadius:12,padding:14,border:`1px solid ${C.border}`,marginBottom:12,boxShadow:'0 1px 6px rgba(26,42,74,0.06)'}}>
              <div style={{fontSize:10,color:C.textMute,fontWeight:700,marginBottom:10}}>捜査進捗</div>
              <div style={{display:'flex',gap:4}}>{MISSIONS.map(m=>(
                <div key={m.day} onClick={()=>{if(m.day===game.day)setModal('mission');}} style={{flex:1,borderRadius:7,background:game.day>m.day?'rgba(74,158,107,0.12)':game.day===m.day?(m.mode==='現場'?C.coralBg:C.sectionBg):'transparent',cursor:m.day===game.day?'pointer':'default',padding:'6px 3px',textAlign:'center',border:`1.5px solid ${game.day>m.day?C.green:game.day===m.day?(m.mode==='現場'?C.coral:C.navy):C.border}`,transition:'all 0.2s'}}>
                  <div style={{fontSize:12,fontFamily:'monospace',color:game.day>m.day?C.green:game.day===m.day?(m.mode==='現場'?C.coral:C.navy):C.textMute,fontWeight:game.day===m.day?800:400}}>{m.day}</div>
                  <div style={{fontSize:6,color:game.day>m.day?C.green:game.day===m.day?(m.mode==='現場'?C.coral:C.navy):C.textMute,marginTop:1,lineHeight:1.1,fontWeight:600}}>{m.name.slice(0,3)}</div>
                </div>
              ))}</div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:10}}>
              <button onClick={()=>setModal('mission')} style={{padding:'13px',borderRadius:10,border:`2px solid ${ac}`,background:acBg,color:ac,fontWeight:700,fontSize:13,cursor:'pointer'}}>📋 今日のミッション</button>
              {game.day<7
                ?<button onClick={advanceDay} style={{padding:'13px',borderRadius:10,border:`1.5px solid ${C.border}`,background:C.cardBg,color:C.textPri,fontWeight:700,fontSize:13,cursor:'pointer',boxShadow:'0 1px 4px rgba(26,42,74,0.08)'}}>DAY {game.day+1} へ →</button>
                :<button onClick={()=>setModal('envelope')} style={{padding:'13px',borderRadius:10,border:`2px solid ${C.coral}`,background:C.coralBg,color:C.coral,fontWeight:700,fontSize:13,cursor:'pointer'}}>📁 封筒を開封</button>
              }
            </div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              <button onClick={()=>setModal('confirm')} style={{padding:'10px',borderRadius:8,border:`1.5px solid ${C.green}`,background:C.greenBg,color:C.green,fontSize:11,cursor:'pointer',fontWeight:700}}>📋 セットアップ確認</button>
              <button onClick={()=>setShowSetup(true)} style={{padding:'10px',borderRadius:8,border:`1px solid ${C.border}`,background:C.cardBg,color:C.textSec,fontSize:11,cursor:'pointer',fontWeight:600}}>⚙ 再セットアップ</button>
            </div>
          </div>
        )}
      </div>
      {showSetup&&<SetupScreen onComplete={handleSetupComplete} onClose={()=>setShowSetup(false)}/>}
      {modal==='mission'&&game&&<MissionView day={game.day} scenario={game.scenario} onClose={()=>setModal(null)}/>}
      {modal==='envelope'&&game&&<EnvelopeScreen culprit={game.culprit} pin={game.pin} scenario={game.scenario} onClose={()=>setModal(null)}/>}
      {modal==='confirm'&&game&&<SetupConfirmModal game={game} onClose={()=>setModal(null)}/>}
      {modal?.type==='card'&&game&&<CardDetail s={modal.s} alibisOn={game.alibisOn} onClose={()=>setModal(null)}/>}
    </div>
  );
}
