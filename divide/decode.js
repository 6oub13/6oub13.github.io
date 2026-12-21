// The camera, kerning, sign and baseline stay registered to the final 01 drawing.
function createSignature(logo, word) {
  const faces = [...logo.querySelectorAll('path')].map(p => p.getAttribute('d'));
  const chars = [...word.children];
  const glyphs = chars.map(g => g.innerHTML);
  const at = chars.map(g => g.transform.baseVal[0].matrix.e);
  const group = (s,t) => '<g transform="'+t+'">'+s+'</g>';
  const shift = (s,x,y) => group(s,'translate('+x+' '+y+')');
  const path = d => '<path d="'+d+'"/>';
  const parts = ids => [...ids].map(i => path(faces[i])).join('');
  const square = (x,y,w=200,h=200) => group(path(faces[0]),'translate('+x+' '+y+')scale('+w/200+' '+h/200+')');
  const full = parts('01234567');
  const flip = s => group(s,'translate(1000 0)scale(-1 1)');
  const turn = s => group(s,'translate(0 1000)scale(1 -1)');
  const mix = (x,y,t) => x+(y-x)*t;
  const ramp = (k,a,b) => {
    const t = Math.min(1,Math.max(0,(k-a)/(b-a)));
    return t*t*t*(10+t*(-15+6*t));
  };
  const mid = 510.102051;
  function D(t) {
    // Arc A opens out to the outer D, arc B mirrors it along the baseline.
    const m = (a,b) => mix(a,b,t);
    const top = path('M'+m(200,0)+' '+m(200,0)+'H'+m(517.157288,mid)+
      'C'+[m(579.195639,648.1732385),m(200,0),m(639.708267,773.1732385),m(219.233167,55.96440625),m(690.362368,863.6554414),m(255.051026,146.44661)].join(' ')+
      'C'+[m(741.01647,954.13764475),m(290.868884,236.9288125),m(779.32055,1010.102051),m(341.509682,361.9288125),m(800,1010.102051),m(400,500.6)].join(' ')+
      'H'+m(800,810.102051)+'C'+m(800,810.102051)+' '+m(400,334.314575)+' 675.787476 '+m(400,200)+' '+mid+' '+m(400,200)+'H'+m(200,0)+'Z');
    return top+turn(top)+parts('1');
  }
  function V(t) {
    const ax = mix(0,25,t), ay=mix(400,290,t);
    const l=path('M'+ax+' '+ay+'H'+mix(200,250,t)+'L500 '+mix(400,773,t)+'V'+mix(600,1000,t)+'H'+mix(0,406,t)+'Z');
    return parts('0')+flip(parts('0'))+l+flip(l);
  }
  function E(t) {
    return square(0,200)+square(0,600)+[0,1,2].map(j=>square(200,400*j,mix(200,j===1?504:600,ramp(t,.055*j,.89+.055*j)))).join('');
  }
  // Each column reads cuts from the same master. Narrow I columns use only
  // the left-hand face. The two I's carry complementary rhythms.
  const codes=[
    [parts('012'),parts('03467'),flip(parts('1356')),parts('156')],
    [parts('1'),square(0,200)+square(0,600),parts('02'),parts('02')],
    [parts('347'),flip(parts('1257')),parts('0234'),V(0)],
    [parts('02'),parts('12'),parts('1'),parts('1')],
    [flip(parts('012')),flip(parts('34567')),parts('0157'),parts('156')],
    [parts('012'),parts('0256'),group(parts('56'),'translate(800 0)scale(-1 1)'),E(0)]
  ];
  function letter(i,k){
    const t=ramp(k,32,57);
    if(t>=1)return glyphs[i];
    if(k<32) return codes[i][Math.min(3,Math.floor(k/8))];
    if(i===0||i===4)return D(t);
    if(i===2)return V(t);
    if(i===5)return E(t);
    if(i===1)return parts('02')+square(0,500-100*t,200,200*t);
    return parts('1')+square(0,400-400*t)+square(0,400+400*t);
  }
  const stamp = full => '<g fill="#ff3424" transform="scale(1.4)">'+full+'</g>';
  const matrix='translate(291.408182594 285.8) scale(.106)';
  const resolved=group(stamp(full)+'<g fill="#f6f4ed">'+word.outerHTML+'</g>',matrix);
  const sequence = frame => {
    if(frame>=96)return resolved;
    const k=frame;
    let letters='';
    for(let i=0;i<6;i++){
      const tick=k-9-i*6;
      if(tick>=0) letters+=shift(letter(i,tick),1900+at[i],200);
    }
    const mark = k>=16?full:parts('012')+
      group(parts('56'),'translate(200 0)scale('+ramp(k,0,13)+' 1)translate(-200 0)')+
      group(parts('347'),'translate(1000 0)scale('+ramp(k,3,16)+' 1)translate(-1000 0)');
    return group(stamp(mark)+'<g fill="#f6f4ed">'+letters+'</g>',matrix);
  };
  sequence.letter=letter;
  return sequence;
}
