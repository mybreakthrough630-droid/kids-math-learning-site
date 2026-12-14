/* Each station has its own hands-on story. Levels increase the numbers or add a constraint. */
function story(t,l){
  const a=rand(2+l,4+l), b=rand(2,3+l), name=choice(['小桃','豆豆','阿米']);
  function task(question,answer,scene,hint,explain,action,options=numberOptions(answer)){
    const reveal=t===0 && l===2?{fruit:scene.match(/🍓|🍎|🍑/u)[0],count:answer}:null;
    return {...item({question,answer,visualItems:[scene],hint,explain,options}),scene,action,reveal};
  }
  const tiles=(n,pic)=>Array.from({length:n},()=>`<button class="piece" aria-pressed="false" aria-label="${pic}">${pic}</button>`).join('');
  const bag=(title,html)=>`<div class="bag"><b>${title}</b><div>${html}</div></div>`;

  switch(t){
    case 0:{
      const fruit=choice(['🍓','🍎','🍑']),target={'🍓':'士多啤梨','🍎':'蘋果','🍑':'蜜桃'}[fruit];
      const n=rand(3+l,5+l*2),extra=rand(1,l+2);
      if(l===2){
        const hidden=rand(2,5);
        return task(`小兔${name}帶咗 ${n+hidden} 個${target}去野餐。風吹起野餐布，遮住咗幾多個${target}？`,hidden,
          tiles(n,fruit)+'<b class="cloth">？</b>','數一數睇得見的水果，再由總數減去這個數。',
          `一共有 ${n+hidden} 個，睇得見 ${n} 個。遮住了 ${n+hidden} − ${n} = ${hidden} 個。`,'點一下看得見的水果，猜猜布下面藏了幾多。');
      }
      const lost=l>=3?rand(1,3):0,more=l===4?rand(2,4):0;
      const pile=shuffle([...Array(n).fill(fruit),...Array(extra).fill('🍋')]).map(x=>tiles(1,x)).join('');
      if(l===1){
        return task(`小兔${name}想幫水果配對。每個檸檬配一個${target}。還有幾多個${target}未配對？`,n-extra,pile,
          '先點一個檸檬，再點一個'+target+'。看看最後剩下甚麼。',
          `${n} 個${target}配 ${extra} 個檸檬，剩下 ${n} − ${extra} = ${n-extra} 個${target}。`,'試吓每次點兩款不同的水果。');
      }
      return task(`小兔${name}準備野餐！${lost?'牠會送出 '+lost+' 個'+target+'。':''}${more?'小熊又會送來 '+more+' 個'+target+'。':''}${lost?"最後":"野餐布上"}有幾多個${target}？`,n-lost+more,pile,
        lost?'先數'+target+'。送出就減，收到就加。':'小兔只想要'+target+'，檸檬留畀小熊。',
        `有 ${n} 個${target}。${lost?n+' − '+lost+(more?' + '+more:'')+' = '+(n-lost+more)+'。':''}`,'點一下水果做記號，再點一下取消。');
    }
    case 1:{
      const first=rand(6,9),rest=rand(1,5),wanted=10-first;
      const total=l===0?10:10+rest+(l-1)*5;
      const base=l===0?first:total-wanted-rest;
      const taking=l>=3,answer=taking?base:total-base;
      return task(taking?`熊貓有 ${total} 個飯糰，送出 ${total-base} 個。午餐盒還有幾多個？`:`熊貓要帶 ${total} 個飯糰上車，已經放好 ${base} 個。還欠幾多個？`,answer,
        `<div class="ten">${(taking?tiles(total,'🍙'): '<span>🍙</span>'.repeat(base))}${taking?'':tiles(total-base,'＋').replaceAll('class=', 'data-fill="yes" class=')}</div>`,
        taking?'點走送出的飯糰，數一數餘下的。':'每排有 5 格。先數空位，試試把空位填滿。',
        `${total} − ${taking?total-base:base} = ${answer}，所以${taking?'餘下':'還欠'} ${answer} 個。`,taking?'點飯糰劃走，每排最多 5 個。':'點 ＋ 放飯糰，再點可取走。');
    }
    case 2:{
      const give=l>=2?rand(1,a-1):0,arrive=l===4?rand(2,5):0;
      const total=a+b+arrive;
      return task(`老虎站長開車喇！紅車有 ${a} 位乘客，藍車有 ${b} 位。${give?give+' 位由紅車走到藍車。':''}${arrive?'再有 '+arrive+' 位上藍車。':''}${l===1?'兩架車的乘客人數相差幾多？':l===2?'藍車現在有幾位？':'兩架車合共有幾位乘客？'}`,
        l===1?Math.abs(a-b):l===2?b+give:total,
        bag('紅車',tiles(a,'🐯'))+bag('藍車',tiles(b,'🐱')),
        l===1?'試試兩邊一對一配好。':give?'轉車會改變兩架車的總人數嗎？':'兩車的人數要加起來。',
        l===1?`${Math.max(a,b)} − ${Math.min(a,b)} = ${Math.abs(a-b)}。`:l===2?`藍車多了 ${give} 位，${b} + ${give} = ${b+give}。`:`${give?'轉車沒有改變總人數。':''}${a} + ${b}${arrive?' + '+arrive:''} = ${total}。`,give?'點小老虎換車，再點可以送牠回去。':'這是開車前的乘客。點一下做記號。');
    }
    case 3:{
      const step=rand(1,2+l),nums=[rand(1,6)];
      const jumps=Array.from({length:5},(_,i)=>step+(l===3?i%2:l===4?i:0));
      jumps.forEach(j=>nums.push(nums.at(-1)+j));
      const gap=l===2?rand(2,4):5;
      return task(`樹熊跳過河，${l===3?'輪流跳一小步和一大步':l===4?'每次都比上次多跳 1 格':'每次跳一樣遠'}。哪個數字被水花遮住了？`,nums[gap],
        nums.map((n,i)=>`<button class="piece rock" data-note="${i===0?'起點':i===gap||i===gap+1?'看前後兩個數，試試自己計。':'從上一塊石頭跳了 '+jumps[i-1]+' 格'}">${i===gap?'💦':n}</button>`).join(''),
        '用後一個數減去前一個數，找出跳了幾格。',`每步分別加 ${jumps.join('、')}。順序是 ${nums.join('、')}。`,'點石頭查一查每一步跳幾遠。');
    }
    case 4:{
      const size=[2,3,3,4,5][l],icons=shuffle(['🐟','🦐','🦀','🐚']),seq=icons.slice(0,size);
      if(l===2)seq[1]=seq[0];
      if(l===4)seq.push(seq[1]);
      const hole=2*size+(l<2?0:rand(0,size-1));
      const row=Array.from({length:hole+1},(_,i)=>seq[i%size]);
      const answer=row.pop();
      return task('企鵝把海洋貼紙按規律貼在車窗上。下一張是哪一款？',answer,
        row.map((x,i)=>`<button class="piece" data-pattern="${i%size}">${x}</button>`).join('')+'<b>？</b>',
        '由左邊開始，找一組會重複出現的貼紙。',`每 ${size} 張一組，依次是 ${seq.join(' ')}。下一張是 ${answer}。`,'點一張貼紙，看看其他組的相同位置。',shuffle(icons));
    }
    case 5:{
      const n=rand(5+l,7+l*2),pos=rand(2,n-2),move=l>=3?rand(1,pos-1):0;
      const rank=pos-move,ans=l===0?rank-1:l===2?n-pos:l===3?rank:n-rank+1;
      return task(`戴帽的小狗排隊買車票。${move?'牠跟前面的小狗交換位置，每次向前一位，共換了 '+move+' 次。':''}${['牠前面有幾隻小狗？','牠從後數排第幾？','牠後面有幾隻小狗？','現在從前數排第幾？','現在從後數排第幾？'][l]}`,ans,
        '<b>前</b>'+Array.from({length:n},(_,i)=>tiles(1,i===pos-1?'🧢':'🐶')).join('')+'<b>後</b>',
        '帽子代表小狗原本的位置。問排第幾，就要連自己一起數。',`原本第 ${pos} 位。${move?'向前 '+move+' 位後排第 '+rank+'。':''}${l===0?rank+' − 1':l===2?n+' − '+rank:l===3?pos+' − '+move:n+' − '+rank+' + 1'} = ${ans}。`,'帽子代表一隻小狗。由前向後，逐個點。');
    }
    case 6:{
      if(l===0){
        const sets=[['🍒','🍓','🍎','🥕','水果'],['🚗','🚲','🚂','🎻','交通工具'],['🎺','🎻','🥁','🍉','樂器']];
        const [x,y,z,other,type]=choice(sets);
        const options=shuffle([x,y,z,other]);
        return task(`小貓收拾玩具。哪一件不屬於${type}？`,other,options.map(x=>tiles(1,x)).join(''),
          '先找出三件同一類的物件。',`${x}、${y} 和 ${z} 都是${type}，所以要揀 ${other}。`,'先點選同一類的三件物件。',shuffle(options));
      }
      const n=rand(2+Math.min(l,2),4+Math.min(l,2)),cap=l<2?2:l+1,rem=l===4?rand(1,cap-1):0;
      const count=n*cap+rem;
      return task(`小貓把 ${count} 條魚裝入小袋，每袋剛好放 ${cap} 條。${l===4?'裝滿後剩下幾條？':'可以裝滿幾袋？'}`,l===4?rem:count/cap,tiles(count,'🐟'),
        `每數到 ${cap} 條就在畫板畫一個圈。`,`${Math.floor(count/cap)} 袋，每袋 ${cap} 條，共 ${count-rem} 條。還剩 ${rem} 條。`,'逐條點魚，每 '+cap+' 條一組。');
    }
    case 7:{
      const n=rand(2+l,4+l),sq=l%2===0,k=sq?4:3,shared=l>=2,answer=n*k-(shared?n-1:0);
      const edges=new Map();
      const unit=(i)=>[i*44+10,i%2?10:84];
      for(let i=0;i<n;i++){
        const x=10+i*(shared?70:83);
        const points=sq?[[x,12],[x+70,12],[x+70,82],[x,82]]:shared?[unit(i),unit(i+1),unit(i+2)]:[[x,82],[x+35,12],[x+70,82]];
        points.forEach((v,j)=>{
          const end=points[(j+1)%k];
          edges.set([v.join(','),end.join(',')].sort().join('/'),`<path d="M${v} L${end}" />`);
        });
      }
      const width=!sq&&shared?(n+1)*44+20:sq&&shared?n*70+20:83*n+8;
      const picture=`<svg class="sticks" viewBox="0 0 ${width} 95" aria-label="小棒拼圖">${Array.from(edges.values(),(line,i)=>line.replace('<path ',`<path tabindex="0" role="button" aria-pressed="false" aria-label="小棒 ${i+1}" `)).join('')}</svg>`;
      return task(`青蛙用小棒砌出 ${n} 個${sq?'正方形':'三角形'}。${shared?'相鄰兩個共用一條邊。':'每個圖形分開砌。'}共用了幾根小棒？`,answer,
        picture,
        '先數第一個圖形。接着每個圖形要多放幾根？',`第一個用 ${k} 根，之後每個添 ${shared?k-1:k} 根。共 ${Array(n).fill(shared?k-1:k).map((x,i)=>i?x:k).join(' + ')} = ${answer} 根。`,'點小棒轉色，數過的邊只計一次。');
    }
    case 8:{
      const total=l<2?10:20,qty=l===4?2:1,paid=l===4?30:total;
      return task(`小猴帶了 ${paid} 元，買 ${qty} 杯果汁和 1 個麵包。還有幾多元？`,paid-a*qty-b,bag('果汁每杯 '+a+' 元','🧃')+bag('麵包每個 '+b+' 元','🥐')+bag('我的錢包',tiles(paid,'①')),
        '先計果汁一共幾多錢，再加麵包的價錢。',`${paid} − ${a}${qty===2?' − '+a:''} − ${b} = ${paid-a*qty-b} 元。`,'每枚硬幣值 1 元，點硬幣付款，再點可收回。');
    }
    case 9:{
      const unit=[1,1,2,3,5][l],diff=l%2;
      return task(`小雞點算兩日賣出的車票。每個圖案代表 ${unit} 張。${diff?'兩日相差':'兩日合共'}幾多張？`,(diff?Math.abs(a-b):a+b)*unit,bag('星期一',tiles(a,'🎟️'))+bag('星期二',tiles(b,'🎟️')),
        '先數圖案，每個圖案都代表相同數量的車票。',`星期一 ${a*unit} 張，星期二 ${b*unit} 張。${diff?'相差':'合共'} ${(diff?Math.abs(a-b):a+b)*unit} 張。`,'點車票做記號，留意每張圖代表幾多。');
    }
    case 10:{
      const n=4+l,win=rand(1,n),choices=shuffle([win,...shuffle(Array.from({length:n},(_,i)=>i+1).filter(x=>x!==win)).slice(0,3)]);
      const clues=shuffle(choices.filter(x=>x!==win));
      if(l>=2){
        const [x,y,z]=clues;
        const high=win>x;
        const low=win<y;
        const first=high?'號碼比 '+x+' 大':'號碼比 '+x+' 小';
        const second=low?'號碼比 '+y+' 小':'號碼比 '+y+' 大';
        return task(`獅子藏起金鎖匙。箱子${first}，而且${second}。${z} 號箱只有羽毛。金鎖匙在哪一箱？`,win,
          choices.map(x=>tiles(1,'📦 '+x)).join(''),'按照每句線索劃走不可能的箱子。',
          `按兩個大小條件可排除 ${x} 和 ${y} 號。再排除 ${z} 號，剩下 ${win} 號。`,'點箱子排除它，再點一次可以還原。',choices);
      }
      return task(`獅子把金鎖匙藏在其中一個箱。獅子說：「唔喺 ${clues[0]} 號，亦唔喺 ${clues[1]} 號。」小鳥說：「${clues[2]} 號箱是空的。」鎖匙在哪一箱？`,win,
        choices.map(x=>tiles(1,'📦 '+x)).join(''),'每聽到一句線索，就排除一個不可能的箱。',`排除 ${clues.join('、')} 號，只剩下 ${win} 號箱。`,'點箱子排除它。再點一次可以還原。',choices);
    }
    case 11:{
      const hats=shuffle(['🎩','🧢','👒','🎓']).slice(0,2+Math.floor(l/2)),shirts=['👕','👚','🦺','🥼'].slice(0,rand(l===0?1:2,Math.min(4,l+2)));
      const ban=l>=3;
      return task(`小狐狸要換制服。每次揀一頂帽和一件衫。${ban?hats[0]+' 和 '+shirts[0]+' 不能一起穿。':''}一共有幾多種配搭？`,hats.length*shirts.length-Number(ban),
        hats.map(h=>bag(h,shirts.map(s=>tiles(1,s)).join(''))).join(''),
        '先固定一頂帽，試齊每一件衫，再換帽。',`${hats.length} 頂帽，每頂可以配 ${shirts.length} 件衫。${ban?'扣除不能穿的一套，':''}共有 ${hats.length*shirts.length-Number(ban)} 套。`,'逐頂帽試，點選可以配搭的衫。');
    }
  }
}
