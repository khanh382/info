/* Nhân vật: ảnh người thật đứng yên, áo choàng và vạt áo bay theo gió, khói màu quanh người.
   Vẽ bằng WebGL trên canvas #nv, toạ độ theo khung gốc: x 370..2050, y -20..1080. */
const NhanVat = (() => {
  const cv = document.querySelector('#nv'), gl = cv.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: true });
  const api = { ready: false, ok: false, rush: 0, entering: false, draw() {} };
  if (!gl) return api;
  const HEAD = 'precision highp float;uniform float t,g,ph,rv,gt,fl,side;uniform vec3 aura;';
  const TO = 'vec4 to(vec3 p){return vec4((p.x-370.)/840.-1.,1.-(p.y+20.)/550.,-p.z/2000.,1.);}';
  const NOISE = `float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}`;
  // Màn xuất hiện: vòng sáng đi từ chân lên quá mũ, người hiện ra ở phần vòng đã quét qua
  const WARP = `const vec2 GC=vec2(1110.,840.),GR=vec2(430.,92.);
  float line(float x){float e=(x-GC.x)/GR.x;return mix(1010.,-190.,rv)+GR.y*sqrt(max(0.,1.-e*e));}
  vec2 warp(vec2 p){if(rv>=1.)return vec2(1.,0.);float v=p.y+70.*(fb(p*.016+vec2(0.,t*.9))-.5)-line(p.x);return vec2(smoothstep(-6.,26.,v),exp(-max(v,0.)*.017)*step(.001,rv));}`;
  const prog = (vs, fs) => {
    const p = gl.createProgram();
    [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([k, s]) => { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); gl.attachShader(p, o); });
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p));
    return { p, u: Object.fromEntries(['t', 'g', 'ph', 'aura', 'im', 'rv', 'gt', 'fl', 'side'].map(k => [k, gl.getUniformLocation(p, k)])) };
  };
  // Tấm vải: u chạy ngang vai, v chạy từ vai xuống gấu áo
  const CAPE_V = HEAD + TO + `attribute vec2 a;varying vec2 uv;varying vec3 nn,pp;
  vec3 S(float u,float v){
    vec2 top=vec2(mix(925.,1315.,u),mix(430.,425.,u)-95.*sin(3.1416*u));
    float lift=.8+.2*g+.07*sin(ph*.45)+.05*sin(ph*.83+1.);
    float end=mix(1.95,.42,pow(u,.8))*1.-(lift-.8)*mix(.15,.75,u);
    float th=mix(1.62-.35*u,end,smoothstep(0.,.75,v));
    float L=mix(680.,590.,u)+60.*sin(3.1416*u);
    vec2 d=vec2(cos(th),sin(th)),q=vec2(-d.y,d.x);
    float w=v*5.2-ph*1.7+u*3.4;
    float amp=pow(v,1.25)*(30.+20.*g);
    vec2 p=top+d*L*v*(1.-.05*g*sin(w))+q*(amp*sin(w)+pow(v,3.)*(9.+8.*g)*sin(v*12.-ph*3.6+u*11.));
    float f=u*25.+1.3*sin(v*3.2-ph*.8)+.8*sin(u*7.+ph*.35);
    float dep=(16.+44.*v)*(.75+.25*sin(u*9.+2.));
    float z=dep*sin(f)+.3*dep*sin(f*2.1+v*4.-ph)+(20.+75.*v)*v*sin(w+.9);
    p.x+=dep*.34*cos(f);
    return vec3(p,z-120.);
  }
  void main(){float e=.006;uv=a;vec3 p=S(a.x,a.y);vec3 du=S(a.x+e,a.y)-S(a.x-e,a.y),dv=S(a.x,a.y+e)-S(a.x,a.y-e);nn=cross(du,dv);pp=p;gl_Position=to(p);}`;
  const CAPE_F = HEAD + NOISE + WARP + `varying vec2 uv;varying vec3 nn,pp;
  void main(){
    vec2 wp=warp(pp.xy);if(wp.x<.01)discard;vec3 N=normalize(nn);float side=N.z;if(N.z<0.)N=-N;
    vec3 K=normalize(vec3(.75,-.5,.42)),F=normalize(vec3(-.5,-.25,.8)),V=vec3(0,0,1);
    float grain=fb(pp.xy*.09),weave=n(uv*vec2(620.,420.));
    vec3 lining=vec3(.115,.010,.022),outer=vec3(.060,.034,.023);
    vec3 base=side>0.?lining:outer;
    base*=.78+.35*grain+.12*weave;
    // hoa văn chìm trên lớp lót
    vec2 c=uv*vec2(15.,13.);c.x+=.5*mod(floor(c.y),2.);vec2 q=abs(fract(c)-.5);float dm=smoothstep(.05,.0,abs(q.x+q.y-.3));
    if(side>0.)base*=1.+.22*dm;
    float k=max(dot(N,K),0.),f=max(dot(N,F),0.);
    vec3 col=base*(.10+1.75*k*vec3(1.25,.98,.66)+.5*f*vec3(.8,.85,1.));
    float sp=pow(max(dot(N,normalize(K+V)),0.),side>0.?22.:34.);col+=sp*vec3(.30,.17,.10)*(side>0.?.13:.28);
    float rim=pow(1.-N.z,3.);col+=rim*(aura*.16+vec3(.05,.03,.01))*smoothstep(.05,.5,uv.y);
    // viền chỉ vàng
    float ed=min(min(uv.x,1.-uv.x)*620.,(1.-uv.y)*680.);
    float tr=smoothstep(15.,13.5,ed)*smoothstep(5.,6.5,ed);
    col=mix(col,vec3(.42,.25,.08)*(.14+1.1*k+.4*f)*(.7+.5*weave)+sp*.12,tr);col=min(col,vec3(.46,.30,.17));
    // bóng của người đổ lên vải
    float ao=smoothstep(.0,.42,uv.y+.55*smoothstep(1330.,1500.,pp.x)+.35*smoothstep(900.,800.,pp.x));col*=.22+.78*ao;
    col=pow(col*1.25,vec3(.4545*1.02));col*=1.-smoothstep(860.,1080.,pp.y)*.45;
    col+=(aura*.8+vec3(.5,.4,.22))*wp.y;gl_FragColor=vec4(min(col,1.),1.)*wp.x;}`;
  const QUAD_V = 'attribute vec2 a;varying vec2 p;void main(){p=vec2(370.+a.x*1680.,-20.+a.y*1100.);gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,-.5,1.);}';
  const SMOKE_F = HEAD + NOISE + `varying vec2 p;void main(){vec2 q=(p-vec2(1110.,560.))/vec2(700.,540.);float r=length(q);
    vec2 s=p*.0036+vec2(-t*.09-ph*.05,t*.03);float a=fb(s+1.6*vec2(fb(s+t*.05),fb(s+9.-t*.04)));
    float m=smoothstep(1.,.35,r)*smoothstep(.42,.85,a);
    float st=pow(n(vec2(p.x*.0035-ph*.42,p.y*.055+sin(p.x*.004+t*.3)*1.5)),9.)*smoothstep(1.,.3,r)*(.12+.6*g);
    float o=m*.55+st*.7;gl_FragColor=vec4(mix(aura,vec3(1.,.86,.6),.22)*o,o*.55);}`;
  const MAN_F = HEAD + NOISE + WARP + `uniform sampler2D im;varying vec2 p;
  float b(float x,float a,float c,float d){return smoothstep(a,c,x)*smoothstep(d,c,x);}
  void main(){vec2 wp=warp(p);vec2 q=p;
    float y=smoothstep(690.,1080.,p.y),A=8.+6.*g; // chỉ vạt áo bên phải bay, bàn tay đút túi đứng yên
    float R=b(p.x,1235.,1335.,1450.);
    q.x+=y*A*R*(sin(p.y*.011-ph*1.7)-.5);
    vec2 u=vec2((q.x-780.)/738.,q.y/1080.);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)discard;
    vec4 c=texture2D(im,u);
    // ánh sáng quanh người hắt nhẹ lên áo, không chạm khuôn mặt
    float e=0.;for(int i=1;i<9;i++){float o=float(i)*.0026;e+=max(c.a-min(texture2D(im,u+vec2(-o,0.)).a,texture2D(im,u+vec2(o,-o*.2)).a),0.);}e=e*e/64.;
    c.rgb+=aura*e*c.a*.42*smoothstep(330.,440.,p.y);
    c.rgb*=1.-smoothstep(900.,1080.,p.y)*.35;c.rgb=min(c.rgb+(aura*.9+vec3(.6,.5,.3))*wp.y*c.a,vec3(c.a));
    // phần chưa quét tới: bóng sáng mờ của nhân vật
    float gh=c.a*(1.-wp.x)*smoothstep(.02,.22,rv)*(.17+.12*sin(p.y*.42-t*16.)+.75*max(e,0.));float lum=dot(c.rgb,vec3(.4,.4,.2));
    gl_FragColor=c*wp.x+vec4((aura*.75+vec3(.25,.2,.1))*gh*(.45+1.6*lum),gh*.55);}`;
  // Cổng phép: vẽ hai lượt, nửa sau nằm dưới nhân vật (side -1), nửa trước nằm trên (side 1)
  const GATE_F = HEAD + NOISE + `varying vec2 p;const vec2 GC=vec2(1110.,840.),GR=vec2(430.,92.);
  float rg(vec2 e,vec2 R,float r0,float w){float r=length(e);float d=abs(r-r0)/max(length(e/R)/max(r,.001),1e-5);return exp(-d*d/(w*w))+.35*exp(-d/(w*4.5));}
  float bx(vec2 q,vec2 b){vec2 d=abs(q)-b;return length(max(d,0.))+min(max(d.x,d.y),0.);}
  void main(){
    vec2 e=(p-GC)/GR;float r=length(e),a=atan(e.y,e.x),o=0.,w=0.;
    float half_=smoothstep(-.05,.05,e.y*side);
    // vòng dưới chân: hai đường tròn, vạch khắc, ngũ giác xoay
    float op=smoothstep(0.,1.,gt);vec2 eo=e/max(.15+.85*op,.01);float ro=length(eo);
    float base=rg(eo,GR,1.,2.6)+.6*rg(eo,GR,.84,1.6);
    base+=.7*step(.9,ro)*step(ro,.97)*step(.62,fract((a+t*.7)*9.549));
    float an=mod(a-t*1.1,1.25664)-.62832,pe=ro*cos(an)/.8090;base+=.8*smoothstep(.05,.0,abs(pe-.8));
    float disc=smoothstep(1.,.0,ro)*.35;
    o+=(base+disc)*half_*gt;w+=base*.35*half_*gt;
    // vòng quét đi lên
    if(rv>.001&&rv<1.){float ly=mix(1010.,-190.,rv);vec2 m=(p-vec2(GC.x,ly))/GR;float hv=smoothstep(-.05,.05,m.y*side),k=smoothstep(0.,.06,rv)*smoothstep(1.,.86,rv);
      float s=rg(m,GR,1.,3.2)*(.75+.5*sin(atan(m.y,m.x)*5.+t*9.));o+=s*hv*k*1.3;w+=s*hv*k*.8;}
    // cột sáng
    float ex=abs(p.x-GC.x)/GR.x;
    if(ex<1.&&p.y<GC.y+GR.y){float up=(GC.y-p.y)/900.;float st=n(vec2(p.x*.045,p.y*.003+t*2.6))*n(vec2(p.x*.016+4.,p.y*.0016+t*1.7));
      float c=smoothstep(.12,.62,st)*(.35+.65*pow(ex,2.))*sqrt(1.-ex*ex)*smoothstep(1.05,.0,up)*smoothstep(GR.y,-10.,p.y-GC.y);
      o+=c*gt*(side<0.?1.15:.34);w+=c*gt*.25;}
    // các lá bài sáng cuộn lên theo cột
    for(int i=0;i<12;i++){float f=float(i),q=fract(f*.381+t*.42),A=f*2.4+t*2.3+q*3.,z=sin(A);if(z*side<0.)continue;
      vec2 c=vec2(GC.x+cos(A)*GR.x*(1.02-.25*q),GC.y+z*GR.y*.9-q*880.);float s=sin(f*7.+t*3.);mat2 M=mat2(cos(s),sin(s),-sin(s),cos(s));vec2 u=M*(p-c);u.x/=max(abs(cos(A*1.4+f)),.22);
      float d=bx(u,vec2(12.,18.))-3.,l=(smoothstep(1.5,-1.,d)*.5+smoothstep(2.5,.0,abs(d))*.9+.3*exp(-max(d,0.)*.12))*sin(q*3.1416)*gt*(.7+.3*z);o+=l;w+=l*.55;}
    // loé sáng khi đã hiện đủ
    if(side>0.&&fl>0.){vec2 v=(p-vec2(1110.,470.));float D=length(v*vec2(1.,1.15)),T=1.-fl;float b=exp(-D/(150.+260.*T))*fl*fl*.75;float sw=exp(-pow((D-900.*T*(2.-T))/(26.+50.*T),2.))*fl*.6;o+=b+sw;w+=b*.8+sw*.3;}
    vec2 ed=smoothstep(vec2(0.),vec2(90.,70.),vec2(min(p.x-370.,2050.-p.x),p.y+20.));float E=ed.x*ed.y;
    vec3 c=(aura*o+vec3(1.,.9,.66)*w)*E;gl_FragColor=vec4(min(c,1.),clamp(max(c.r,max(c.g,c.b))*.5,0.,1.));}`;
  let P;
  try { P = { cape: prog(CAPE_V, CAPE_F), smoke: prog(QUAD_V, SMOKE_F), man: prog(QUAD_V, MAN_F), gate: prog(QUAD_V, GATE_F) }; api.ok = api.entering = true; } catch (e) { console.error(e); return api; }
  const NU = 150, NV = 90, vtx = [], idx = [];
  for (let j = 0; j <= NV; j++) for (let i = 0; i <= NU; i++) vtx.push(i / NU, j / NV);
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { const k = j * (NU + 1) + i; idx.push(k, k + 1, k + NU + 1, k + 1, k + NU + 2, k + NU + 1); }
  const buf = (T, d) => { const b = gl.createBuffer(); gl.bindBuffer(T, b); gl.bufferData(T, d, gl.STATIC_DRAW); return b; };
  const mesh = buf(gl.ARRAY_BUFFER, new Float32Array(vtx)), quad = buf(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])); buf(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx));
  gl.enableVertexAttribArray(0); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const im = new Image();
  im.onload = () => {
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(([k, v]) => gl.texParameteri(gl.TEXTURE_2D, k, v));
    api.ready = true; api.onready && api.onready();
  };
  im.onerror = () => { api.ok = api.entering = false; api.onlost && api.onlost(); };
  im.src = NV_ANH;
  cv.addEventListener('webglcontextlost', () => { api.ready = api.entering = false; api.onlost && api.onlost(); });
  let ph = 0, g = 0, col = [.88, .69, .35];
  // Nhịp xuất hiện (giây): vòng sáng hiện ngay và sáng dần cùng lúc bài xoay, người hiện từ dưới lên, loé sáng, cổng tắt
  const ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  let T = 0;
  // gust: 0 gió nhẹ, 1 gió mạnh khi rút bài
  api.draw = (t, dt, gust, hex) => {
    if (!api.ready) return;
    const w = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 1.5)), hh = Math.round(w * 1100 / 1680);
    if (w && cv.width !== w) { cv.width = w; cv.height = hh; }
    T += dt; const rv = T > 2.95 ? 1 : ease(1.3, 2.9, T), gt = ease(.05, 1.7, T) * (1 - ease(2.9, 4.1, T)), fl = T < 2.5 ? 0 : Math.max(0, 1 - (T - 2.5) / .9);
    if (rv >= 1 && api.onshown) { api.onshown(); api.onshown = null; }
    api.rush = gt; api.entering = T < 4.4; if (T > 1.4 && T < 3.1) gust = 1;
    g += (gust - g) * Math.min(1, dt * 2.2); ph += dt * (1.15 + g * 1.9);
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255); col = col.map((v, i) => v + (c[i] - v) * Math.min(1, dt * 2.5));
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const use = (o, b) => { gl.useProgram(o.p); gl.uniform1f(o.u.t, t); gl.uniform1f(o.u.g, g); gl.uniform1f(o.u.ph, ph); gl.uniform1f(o.u.rv, rv); gl.uniform1f(o.u.gt, gt); gl.uniform1f(o.u.fl, fl); gl.uniform3fv(o.u.aura, col); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); };
    gl.enable(gl.BLEND); gl.disable(gl.DEPTH_TEST); use(P.smoke, quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    const gate = s => { if (gt <= 0 && fl <= 0) return; use(P.gate, quad); gl.uniform1f(P.gate.u.side, s); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    gate(-1); if (rv <= 0) return gate(1);
    gl.enable(gl.DEPTH_TEST); use(P.cape, mesh); gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    gl.disable(gl.DEPTH_TEST); use(P.man, quad); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gate(1);
  };
  return api;
})();
