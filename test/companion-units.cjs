const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const node={addEventListener(){},querySelector(){return this},querySelectorAll(){return []},showModal(){this.open=true}}
const ctx=vm.createContext({document:node,window:node,localStorage:{getItem:()=>null,setItem(){}},history:{},console,setTimeout,clearTimeout,assert,shell:fs.readFileSync('docs/sw.js','utf8'),files:fs.readdirSync('docs/pals')})
for(const f of ['art','plan','route','cloud','app'])vm.runInContext(fs.readFileSync('docs/'+f+'.js','utf8').replace(/\ninit\(\)\s*$/,''),ctx)
// An independent map in reading order catches a wrong ID, a missing introduction,
// or an accidental return to using one or two field-note links as the unlock rule.
vm.runInContext(`
const range=(start,end)=>Array.from({length:end-start+1},(_,j)=>start+j)
const expected={
 265:[1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107],
 266:[1108,1109,1110,1111,1112,1113,1114,1115],
 268:[1116,1117,1118,1119,1120,1121,1122,1123,1124],
 270:[1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137],
 271:[1125,1138,1139,1140,1141],
 273:[1142,1143,1144,1145,1146,1147,1148,1149,1150,1151],
 275:[1154,1155,1156,1157,1158,1159,1160],
 277:[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],
 279:[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180],
 280:[1181,1182,1183,1184,1185],
 283:[1196,1197,1198,1199,1200,1201,1202,1203],
 285:[1204,1205,1206,1207,1208],
 287:[1209,1210,1211,1212,1213,1214,1215,1216],
 288:[1217,1218,1219,1220,1221,1222,1223,1224],
 289:[1225,1226,1227,1228,1229],
 291:[1232,1233,1234,1235,1236,1237,1238],
 292:[1239,1240,1241,1242,1243,1244,1245],
 294:[1246,1247,1248,1249,1250,1251,1252,1253],
 296:[1254,1255,1256,1257,1258,1259,1260,1261,1262],
 297:[1263,1264,1265,1266,1267,1268],
 298:[1269,1270,1271,1272],
 302:[1279,1280,1281,1282,1283,1284,1285],
 304:[1295,1296,1297,1298,1299,1300,1301],
 306:[1302,1303,1304,1305,1306,1307,1308,1309,1310],
 308:[1316,1317,1318,1319,1320,1321,1322,1323,1324,1325,1326],
 311:[1330,1331,1332,1333,1334,1335,1336,1337,1338,1339],
 313:[1340,1341,1342,1343,1344,1345,1346,1347,1348,1349],
 315:[1350,1351,1352,1353,1354,1355,1356],
 317:[1357,1358,1359,1360,1361,1362,1363,1364,1365,1366,1367],
 319:[1368,1369,1370,1371,1372,1373,1374,1375],
 322:[1376,1377,1378,1379,1380,1381,1382,1383,1384,1385,1386,1387],
 324:[1388,1389,1390,1391,1392,1393,1394,1395,1396],
 326:[1397,1398,1399,1400,1401,1402,1403,1404],
 328:[1405,1406,1407,1408,1409,1410,1411,1412,1413,1414],
 330:[1415,1416,1417,1418,1419],
 332:[1420,1421,1422,1423,1424,1425,1426,1427],
 334:[1428,1429,1430,1431,1432,1433,1434,1435],
 336:[1436,1437,1438,1439,1440,1441,1442,1443,1444],
 338:[1445,1446,1447,1448,1449,1450,1451],
 340:[1452,1453,1454,1455,1456,1457,1458,1459,1460],
 300:[1273,1274,1275,1276,1277,1278],
 263:[1090,1091,1092,1093,1094,1095],
 261:[1077,1078,1079,1080,1081,1082],
 260:[1072,1073,1074,1075,1076],
 258:[1062,1063,1064,1065,1066,1067,1068,1069,1070,1071],
 256:[1058,1059,1060,1061],
 254:[1052,1053,1054,1055,1056,1057],
 251:[1039,1040,1041,1042,1043,1044,1045],
 250:[1033,1034,1035,1036,1037,1038],
 248:[1023,1024,1025,1026,1027,1028,1029,1030,1031,1032],
 245:[1012,1013,1014,1015,1016,1017,1018],
 242:[997,998,999,1000,1001,1002,1003],
 240:[979,980,981,982,983,984,985,986],
 237:[964,965,966,967,968,969,970,971],
 235:[912,918,919,923,927,929,950],
 234:[930,931,932,933,934,935,936],
 2:range(10,17),5:range(49,58),8:range(102,112),10:range(131,138),88:range(29,35),
 89:range(73,80),90:range(120,126),102:[...range(158,160),...range(167,170)],
 132:range(233,241),136:range(276,282),139:[...range(318,321),...range(343,347)],
 142:range(351,357),143:range(373,379),146:[259,...range(392,397)],
 150:range(449,455),152:[449,...range(478,483)],155:range(432,438),159:[405,...range(543,551)],
 167:range(560,568),169:range(575,581),173:range(596,604),175:range(606,612),178:range(623,631),
 182:range(637,645),196:range(666,675),198:[655,...range(684,690)],199:range(697,703),
 204:range(714,722),207:range(730,738),208:range(739,744),210:range(745,752),
 215:range(780,786),219:range(805,811),221:range(822,831),225:range(847,854),231:range(899,909)
}
const cats=rewards.flatMap((r,i)=>r[4]?[i]:[])
assert.deepEqual(cats,Object.keys(expected).map(Number))
assert.deepEqual(Object.keys(companionUnits).sort(),cats.slice(5).map(i=>rewards[i][2]).sort())
const early='2026-01-01',late='2026-02-09'
let cases=0
for(const i of cats){
 const r=rewards[i],ids=needed(r),name=companionUnitName(r),links=notesFor(i).flatMap(card=>card[1])
 assert(name.trim()&&by(r[4]),r[0])
 assert.deepEqual(ids.map(dayOf),expected[i],name)
 if(companionUnits[r[2]])assert(links.every(n=>ids.includes(n)),name)
 state=initial()
 state.done=Object.fromEntries(links.map(n=>[n,early]))
 assert(!unlock().includes(i),name)
 for(const last of ids){
  state=initial()
  for(const n of ids.slice().reverse())if(n!==last)state.done[n]=early
  assert(!unlock().includes(i)&&!got(i),name)
  assert.deepEqual(missing(r),[last])
  assert.equal(unitProgress(r),'已讀 '+(ids.length-1)+' / '+ids.length+' 篇')
  if(last===ids[0]){
   const before=JSON.stringify(state)
   page='bag';gift(i)
   const html=dialog.innerHTML
   assert(html.includes(name)&&html.includes('尚欠 1 篇')&&html.includes(unitProgress(r)))
   assert(html.indexOf('read:'+last+'"')<html.indexOf('已讀篇目'))
   assert(ids.every(n=>html.includes('read:'+n+'"')))
   assert.equal(JSON.stringify(state),before)
  }
  state.done[last]=late
  assert(unlock().includes(i)&&got(i),name)
  assert.deepEqual(unlock(),[])
  assert.equal(dateOf(i),late)
  assert.equal(state.prizes.filter(k=>k===i).length,1)
  cases++
 }
 // An earlier reader already has this reward and only the old readings.
 const old=initial()
 old.done=Object.fromEntries(links.map(n=>[n,early]))
 old.prizes=[i];old.collected[i]=early
 state=validate(JSON.parse(JSON.stringify(old)))
 assert(got(i)&&!unlock().includes(i)&&!afterReading(i))
 assert.equal(dateOf(i),early)
 gift(i)
 assert(dialog.innerHTML.includes(name)&&!dialog.innerHTML.includes('怎樣收藏'))
 for(const n of ids)state.done[n]=late
 assert(!unlock().includes(i)&&state.prizes.filter(k=>k===i).length===1)
 assert.equal(dateOf(i),early)
}
// An artifact can be collected without completing the companion's unit.
state=initial()
state.done[10816]=early
assert.deepEqual(unlock(),[222])
assert(!got(221)&&got(222))
console.log('PASS:',cats.length,'companion units,',cases,'single omissions and catch-ups, old awards, independent artifacts')
`,ctx)
