// VAUBAN · modules Grove partagés : caractéristiques (TYPES) et dessins vue de dessus à l'échelle 1 unité = 1 mm (DRAW).
// Utilisé par VAUBLOCKS (vaublocks/index.html) et par Maquette Designer (maquette-designer/index.html).
// Dimensions : fiche Gotronic d'abord, sinon wiki Seeed Studio (voir vaublocks/conception/RESSOURCES.md).
const TYPES={
light:{name:'Capteur de luminosité',ref:'101020132',kind:'A',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
temp:{name:'Capteur de température',ref:'101020015',kind:'A',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
pot:{name:'Potentiomètre',ref:'101020017',kind:'A',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
button:{name:'Bouton',ref:'101020003',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
pir:{name:'Détecteur PIR',ref:'101020020',kind:'D',w:40,h:20,dir:'in',cat:'Capteurs Grove'},
pirmini:{name:'Détecteur PIR miniature',ref:'101020353',kind:'D',w:20,h:20,dir:'in',cat:'Capteurs Grove'},
ultra:{name:'Télémètre à ultrasons',ref:'101020010',kind:'D',w:43,h:23,dir:'in',cat:'Capteurs Grove',bottom:true,check:true},
led:{name:'DEL',ref:'104030005',kind:'D',w:20,h:20,dir:'out',cat:'Actionneurs Grove'},
joy:{name:'Joystick',ref:'101020028',kind:'A',w:40,h:27.5,dir:'in',cat:'Capteurs Grove',pins:2},
buzzer:{name:'Buzzer',ref:'107020000',kind:'D',w:20,h:20,dir:'out',cat:'Actionneurs Grove'},
relay:{name:'Relais',ref:'103020005',kind:'D',w:40,h:20,dir:'out',cat:'Actionneurs Grove'},
servo:{name:'Servomoteur 180°',ref:'DF9GMS (DFRobot SER0006)',kind:'D',w:46,h:14,dir:'out',cat:'Actionneurs Grove',servo:true},
cservo:{name:'Servomoteur à rotation continue',ref:'FS90R (Feetech)',kind:'D',w:46,h:14,dir:'out',cat:'Actionneurs Grove',servo:true}
};
// servomoteurs (vue de dessus, cotes Gotronic) : prise JR + câble adaptateur Grove au bout du cordon ; corps DF9GMS 22 × 12,5 mm, FS90R 23 × 12 mm, pattes de fixation (32 mm)
// charte : servomoteur 180° = corps bleu, palonnier à un bras et graduations ; rotation continue = corps noir, roue et flèche circulaire orange
function servoSVG(body,edge,cont,bw,bh){const bx=30-bw/2,by=7-bh/2;
let g='<rect x="1.6" y="2.5" width="4" height="9" rx="0.4" fill="#f3efe6"/>'+[-3,-1,1,3].map(d=>'<circle cx="3.6" cy="'+(7+d)+'" r="0.45" fill="#e0a11b"/>').join('')+
'<path d="M5.6 6.2H14M5.6 7H14M5.6 7.8H14" stroke-width="0.6" stroke="#8a5a2b"/><path d="M5.6 6.2H14" stroke="#f0a020" stroke-width="0.6"/><path d="M5.6 7.8H14" stroke="#6d4c2f" stroke-width="0.6"/>'+
'<rect x="14" y="3" width="32" height="8" rx="0.8" fill="'+body+'" stroke="'+edge+'" stroke-width="0.4"/><circle cx="16.2" cy="7" r="0.9" fill="#fff"/><circle cx="43.8" cy="7" r="0.9" fill="#fff"/>'+
'<rect x="'+bx+'" y="'+by+'" width="'+bw+'" height="'+bh+'" rx="1" fill="'+body+'" stroke="'+edge+'" stroke-width="0.4"/>';
if(cont)g+='<circle cx="35" cy="7" r="5.4" fill="#eceff1" stroke="#90a4ae" stroke-width="0.4"/><circle cx="35" cy="7" r="1.3" fill="#90a4ae"/><path d="M31.6 4.4A4.3 4.3 0 1 1 30.8 8.2" fill="none" stroke="#f57c00" stroke-width="0.8"/><path d="M29.7 7.2l1.1 1.6 1.5-1.2" fill="none" stroke="#f57c00" stroke-width="0.7"/><text x="25" y="8" font-size="2.6" fill="#f57c00" text-anchor="middle" font-weight="700">360°</text>';
else g+='<path d="M29 7A6 6 0 0 1 41 7" fill="none" stroke="#fff" stroke-width="0.35" stroke-dasharray="0.6 0.8"/><rect x="34.2" y="0.6" width="1.6" height="7" rx="0.8" fill="#f5f5f5" stroke="#9e9e9e" stroke-width="0.3"/><circle cx="35" cy="7" r="1.8" fill="#f5f5f5" stroke="#9e9e9e" stroke-width="0.3"/><text x="25" y="8" font-size="2.6" fill="#fff" text-anchor="middle" font-weight="700">180°</text>';
return g;}
// dessins des modules, vue de dessus, à l'échelle (1 unité = 1 mm), style des planches validées
function pcb(w,h){const bg='#ffffff';return '<rect width="'+w+'" height="'+h+'" rx="1.6" fill="#1565c0" stroke="#0d47a1" stroke-width="0.5"/><circle cx="'+w/2+'" cy="2.3" r="1.1" fill="'+bg+'"/><circle cx="'+w/2+'" cy="'+(h-2.3)+'" r="1.1" fill="'+bg+'"/><circle cx="0" cy="'+h/2+'" r="1.6" fill="'+bg+'"/><circle cx="'+w+'" cy="'+h/2+'" r="1.6" fill="'+bg+'"/>';}
function plugV(h){return '<rect x="1.6" y="'+(h/2-4.5)+'" width="4" height="9" rx="0.4" fill="#f3efe6"/>'+[-3,-1,1,3].map(d=>'<circle cx="3.6" cy="'+(h/2+d)+'" r="0.45" fill="#e0a11b"/>').join('');}
function plugH(w,h){return '<rect x="'+(w/2-4.5)+'" y="'+(h-5.6)+'" width="9" height="4" rx="0.4" fill="#f3efe6"/>'+[-3,-1,1,3].map(d=>'<circle cx="'+(w/2+d)+'" cy="'+(h-3.6)+'" r="0.45" fill="#e0a11b"/>').join('');}
const DRAW={
light:()=>pcb(20,20)+plugV(20)+'<circle cx="13.8" cy="12.6" r="3.6" fill="#f1dcc0" stroke="#8a6a4a" stroke-width="0.35"/><path d="M11.6 11.2h4.4M11.6 12.6h4.4M11.6 14h4.4M16 11.2v1.4M11.6 12.6v1.4" stroke="#d9771e" stroke-width="0.35" fill="none"/><circle cx="14.6" cy="5.6" r="1.2" fill="#fff"/><path d="M14.6 3.4v.8M14.6 7v.8M12.4 5.6h.8M16 5.6h.8M13 4l.5.5M15.7 6.7l.5.5M16.2 4l-.5.5M13.5 6.7l-.5.5" stroke="#fff" stroke-width="0.35"/>',
led:()=>pcb(20,20)+plugV(20)+'<rect x="12.4" y="4" width="3.6" height="3.6" rx="0.5" fill="#f4f1ea"/><circle cx="14.2" cy="5.8" r="1.3" fill="#e8a23a"/><path d="M13.5 5.8h1.4M14.2 5.1v1.4" stroke="#7a4b00" stroke-width="0.3"/><circle cx="14.2" cy="13" r="3" fill="#d32f2f" stroke="#8e1b1b" stroke-width="0.35"/><circle cx="13.2" cy="12" r="0.8" fill="#ff8a80"/>',
pot:()=>pcb(20,20)+plugV(20)+'<circle cx="13.6" cy="10.5" r="5" fill="#b8c0c6" stroke="#5f666c" stroke-width="0.4"/><circle cx="13.6" cy="10.5" r="3.2" fill="#2e3236"/><rect x="13.1" y="7.6" width="1" height="3.4" rx="0.4" fill="#d9dee2"/><path d="M9.4 17.2a5.5 5.5 0 0 1 8.4 0" stroke="#fff" stroke-width="0.35" fill="none"/>',
temp:()=>pcb(20,20)+plugV(20)+'<path d="M15.6 11.8V15.6M16.8 11.8V15.6" stroke="#c9c9c9" stroke-width="0.4"/><ellipse cx="16.2" cy="10.4" rx="1.8" ry="2.2" fill="#5a3a22" stroke="#2d1c10" stroke-width="0.3"/><path d="M13 4.2v6.2" stroke="#fff" stroke-width="0.9" stroke-linecap="round"/><circle cx="13" cy="11.6" r="1.5" fill="#fff"/>',
button:()=>pcb(20,20)+plugV(20)+'<rect x="9.8" y="5.8" width="8.4" height="8.4" rx="0.8" fill="#f1f1f1" stroke="#8f8f8f" stroke-width="0.35"/><circle cx="14" cy="10" r="2.6" fill="#1e88e5" stroke="#0d5aa8" stroke-width="0.35"/>'+[[10.8,6.8],[17.2,6.8],[10.8,13.2],[17.2,13.2]].map(([a,b])=>'<circle cx="'+a+'" cy="'+b+'" r="0.5" fill="#333"/>').join(''),
pir:()=>pcb(40,20)+plugV(20)+'<circle cx="27" cy="10" r="8" fill="#f5f5f5" stroke="#c4c4c4" stroke-width="0.4"/><path d="M27 2.6v14.8M20.6 6.3l12.8 7.4M20.6 13.7l12.8-7.4" stroke="#dcdcdc" stroke-width="0.35"/><circle cx="27" cy="10" r="3.2" fill="none" stroke="#dcdcdc" stroke-width="0.35"/><rect x="9" y="14.8" width="2.4" height="2.4" rx="0.3" fill="#f0c040"/><rect x="12.6" y="14.8" width="2.4" height="2.4" rx="0.3" fill="#f0c040"/>',
pirmini:()=>pcb(20,20)+plugV(20)+'<circle cx="13.6" cy="10" r="5.4" fill="#f5f5f5" stroke="#c4c4c4" stroke-width="0.4"/><path d="M13.6 4.8v10.4M9.1 7.4l9 5.2M9.1 12.6l9-5.2" stroke="#dcdcdc" stroke-width="0.3"/>',
buzzer:()=>pcb(20,20)+plugV(20)+'<circle cx="13.2" cy="10" r="5.8" fill="#1f2226" stroke="#0e1012" stroke-width="0.4"/><circle cx="13.2" cy="10" r="4.4" fill="none" stroke="#3a3f45" stroke-width="0.4"/><circle cx="13.2" cy="10" r="1" fill="#0e1012"/><text x="13.2" y="5.8" font-size="2.2" fill="#c8ccd0" text-anchor="middle">+</text>',
relay:()=>pcb(40,20)+plugV(20)+'<rect x="8.6" y="2.25" width="19" height="15.5" rx="0.8" fill="#2a6fdb" stroke="#123d82" stroke-width="0.4"/><text x="18.1" y="9.6" font-size="2.6" fill="#e8f0ff" text-anchor="middle" font-weight="700">RELAIS</text><text x="18.1" y="13.2" font-size="2.1" fill="#e8f0ff" text-anchor="middle">10 A</text><circle cx="7" cy="17.6" r="0.9" fill="#e53935"/><rect x="30" y="3.5" width="8" height="13" rx="0.6" fill="#2e9e5b" stroke="#1b5e37" stroke-width="0.4"/>'+[6.8,13.2].map(y=>'<circle cx="34" cy="'+y+'" r="2.1" fill="#c9ced3" stroke="#7d848b" stroke-width="0.3"/><path d="M32.6 '+y+'h2.8" stroke="#5f666c" stroke-width="0.5"/>').join(''),
servo:()=>servoSVG('#1e88e5','#0d5aa7',false,22,12.5),
cservo:()=>servoSVG('#26292d','#0e1012',true,23,12),
joy:()=>'<g transform="translate(0 3.75)">'+pcb(40,20)+'</g>'+plugV(27.5)+'<path d="M37 9.6v8.3M32.9 13.75h8.2M37 9.6l-0.9 1.2M37 9.6l0.9 1.2M37 17.9l-0.9-1.2M37 17.9l0.9-1.2M32.9 13.75l1.2-0.9M32.9 13.75l1.2 0.9M41.1 13.75l-1.2-0.9M41.1 13.75l-1.2 0.9" stroke="#fff" stroke-width="0.35" fill="none" opacity="0.85"/><circle cx="20.8" cy="13.75" r="13.7" fill="#2a2d31" stroke="#16181a" stroke-width="0.4"/><circle cx="20.8" cy="13.75" r="10.6" fill="#1d1f22" stroke="#3a3f45" stroke-width="0.5"/><circle cx="20.8" cy="13.75" r="8.6" fill="#24272b"/>',
ultra:()=>{const B='#ffffff';let g='<rect width="43" height="21.1" rx="1.6" fill="#1565c0" stroke="#0d47a1" stroke-width="0.5"/>'+[[2.2,10.6],[27.6,1.75],[27.6,19.3]].map(([a,b])=>'<circle cx="'+a+'" cy="'+b+'" r="1" fill="'+B+'" stroke="#0d47a1" stroke-width="0.3"/>').join('');
[11.5,31.4].forEach(cx=>{g+='<circle cx="'+cx+'" cy="10.3" r="7.2" fill="#c9ced2" stroke="#8d959b" stroke-width="0.4"/><circle cx="'+cx+'" cy="10.3" r="5.6" fill="#3b4045"/><path d="M'+(cx-4.6)+' 8.3h9.2M'+(cx-5.2)+' 10.3h10.4M'+(cx-4.6)+' 12.3h9.2M'+(cx-2)+' 5.2v10.2M'+cx+' 4.7v11.2M'+(cx+2)+' 5.2v10.2" stroke="#555b61" stroke-width="0.25"/>';});
g+='<text x="15" y="3" font-size="2.4" font-weight="bold" fill="#fff">T</text><text x="35.3" y="3" font-size="2.4" font-weight="bold" fill="#fff">R</text>';
g+='<rect x="17.3" y="14.5" width="8.9" height="8.5" rx="0.6" fill="#f3efe6" stroke="#a9a193" stroke-width="0.35"/><rect x="18" y="18" width="7.5" height="4.6" rx="0.4" fill="#e4ddd0"/>'+[18.8,20.55,22.3,24.05].map(x=>'<circle cx="'+x+'" cy="15.8" r="0.45" fill="#e0a11b"/>').join('');
g+=['GND','VCC','NC','SIG'].map((n,k)=>'<text transform="translate('+(19.3+k*1.75)+' 14) rotate(-90)" font-size="1" fill="#fff">'+n+'</text>').join('');
return g;}
};
