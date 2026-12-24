//----------DHTML Menu Created using AllWebMenus PRO ver 5.3-#908---------------
//C:\Users\aaron.CK\Desktop\main_menu.awm
var awmMenuName='main_menu';
var awmLibraryBuild=908;
var awmLibraryPath='/awmData-main_menu';
var awmImagesPath='/awmData-main_menu';
var awmSupported=(navigator.appName + navigator.appVersion.substring(0,1)=="Netscape5" || document.all || document.layers || navigator.userAgent.indexOf('Opera')>-1 || navigator.userAgent.indexOf('Konqueror')>-1)?1:0;
if (awmSupported){
var nua=navigator.userAgent,scriptNo=(nua.indexOf('Chrome')>-1)?2:((nua.indexOf('Safari')>-1)?2:(nua.indexOf('Gecko')>-1)?2:((nua.indexOf('Opera')>-1)?4:1));
var mpi=document.location,xt="";
var mpa=mpi.protocol+"//"+mpi.host;
var mpi=mpi.protocol+"//"+mpi.host+mpi.pathname;
if(scriptNo==1){oBC=document.all.tags("BASE");if(oBC && oBC.length) if(oBC[0].href) mpi=oBC[0].href;}
while (mpi.search(/\\/)>-1) mpi=mpi.replace("\\","/");
mpi=mpi.substring(0,mpi.lastIndexOf("/")+1);
var mpin=mpi;
var e=document.getElementsByTagName("SCRIPT");
for (var i=0;i<e.length;i++){if (e[i].src){if (e[i].src.indexOf(awmMenuName+".js")!=-1){xt=e[i].src.split("/");if (xt[xt.length-1]==awmMenuName+".js"){xt=e[i].src.substring(0,e[i].src.length-awmMenuName.length-3);if (e[i].src.indexOf("://")!=-1){mpi=xt;}else{if(xt.substring(0,1)=="/")mpi=mpa+xt; else mpi+=xt;}}}}}
while (mpi.search(/\/\.\//)>-1) {mpi=mpi.replace("/./","/");}
var awmMenuPath=mpi.substring(0,mpi.length-1);
while (awmMenuPath.search("'")>-1) {awmMenuPath=awmMenuPath.replace("'","%27");}
document.write("<SCRIPT SRC='"+(awmMenuPath+awmLibraryPath).replace(/\/$/,"")+"/awmlib"+scriptNo+".js'><\/SCRIPT>");
var n=null;
awmzindex=1000;
}

var awmImageName='';
var awmPosID='';
var awmPosClass='';
var awmSubmenusFrame='';
var awmSubmenusFrameOffset;
var awmOptimize=1;
var awmHash='FONYJVYWCEFUTINWYKJYWMLAAR';
var awmNoMenuPrint=1;
var awmUseTrs=0;
var awmSepr=["0","","",""];
var awmMarg=[0,0,0,0];
function awmBuildMenu(){
if (awmSupported){
awmImagesColl=[];
awmCreateCSS(0,1,0,n,'#10167F',n,n,n,'none','0','#000000','0px 0px 0px 0',0,'0px / 0px',n);
awmCreateCSS(1,2,1,'#FFFFFF','#10167F',n,'bold 3mm Verdana',n,'none','0','#000000','3px 3px 3px 3',1,'0px / 0px',n);
awmCreateCSS(0,2,1,'#999999','#10167F',n,'bold 3mm Verdana',n,'none','0','#000000','3px 3px 3px 3',1,'0px / 0px',n);
awmCreateCSS(0,1,0,n,'#EFEFE7',n,n,n,'none','0','#000000','0px 0px 0px 0',0,'0px / 0px',n);
awmCreateCSS(1,2,1,'#FFFFFF','#10167F',n,'3mm Verdana',n,'solid','1','#999999','2px 2px 2px 2',1,'0px / 0px',n);
awmCreateCSS(0,2,1,'#FFFFFF','#999999',n,'3mm Verdana',n,'solid','1','#999999','2px 2px 2px 2',1,'0px / 0px',n);
var s0=awmCreateMenu(0,0,0,0,1,0,0,0,0,30,30,0,1,0,3,0,1,n,n,100,1,0,0,0,0,-1,1,200,200,0,0,0,"0,0,0",n,n,n,n,n,n,n,n,0,0,0,0,0,0,0,0,1,0,0,2,n,n,'',n,0,[]);
it=s0.addItem(1,2,n," &nbsp; &nbsp;TIG torches &nbsp; &nbsp;",n,"","","",n,n,n,n,n,0,0,2,0,0,0,n);
var s1=it.addSubmenu(0,0,0,0,0,0,0,3,1,1,0,n,n,100,0,0,0,-1,1,200,200,0,0,"0,0,0",0,"0",1);
it=s1.addItem(4,5,n,"Master Series",n,"","","",n,n,n,"http://www.ckworldwide.com/master.htm",n,0,0,2,0,0,1,n);
it=s1.addItem(4,5,n,"Standard Series",n,"","","",n,n,n,"http://www.ckworldwide.com/standard.htm",n,0,0,2,0,0,2,n);
it=s1.addItem(4,5,n,"Machine Series",n,"","","",n,n,n,"http://www.ckworldwide.com/machine_torches.htm",n,0,0,2,0,0,3,n);
it=s1.addItem(4,5,n,"Trim-Line",n,"","","",n,n,n,"http://www.ckworldwide.com/trim-line.htm",n,0,0,2,0,0,4,n);
it=s1.addItem(4,5,n,"Flex-Loc",n,"","","",n,n,n,"http://www.ckworldwide.com/flex-loc.htm",n,0,0,2,0,0,5,n);
it=s1.addItem(4,5,n,"Airco",n,"","","",n,n,n,"http://www.ckworldwide.com/airco.htm",n,0,0,2,0,0,6,n);
it=s1.addItem(4,5,n,"Micro Torch",n,"","","",n,n,n,"http://www.ckworldwide.com/micro_torch.htm",n,0,0,2,0,0,7,n);
it=s1.addItem(4,5,n,"Pencil Torches",n,"","","http://www.ckworldwide.com/pencil_torches.htm",n,n,n,"http://www.ckworldwide.com/pencil_torches.htm",n,0,0,2,0,0,8,n);
it=s0.addItem(1,2,n," &nbsp; &nbsp;accessories &nbsp; &nbsp;",n,"","","",n,n,n,n,n,0,0,2,0,0,9,n);
var s1=it.addSubmenu(0,0,0,0,0,0,0,3,1,1,0,n,n,100,0,1,0,-1,1,200,200,0,0,"0,0,0",0,"0",1);
it=s1.addItem(4,5,n,"gas saver front end",n,"","","",n,n,n,"http://www.ckworldwide.com/gas_saver.htm",n,0,0,2,0,0,10,n);
it=s1.addItem(4,5,n,"replacement parts",n,"","","",n,n,n,"http://www.ckworldwide.com/form_105.htm",n,0,0,2,0,0,11,n);
it=s1.addItem(4,5,n,"consumables",n,"","","",n,n,n,"http://www.ckworldwide.com/consumables.htm",n,0,0,2,0,0,12,n);
it=s1.addItem(4,5,n,"fuse block",n,"","","",n,n,n,"http://www.ckworldwide.com/fuse_block.htm",n,0,0,2,0,0,13,n);
it=s1.addItem(4,5,n,"amperage controls",n,"","","",n,n,n,"http://www.ckworldwide.com/amperage_controls.htm",n,0,0,2,0,0,14,n);
it=s1.addItem(4,5,n,"hose covers",n,"","","",n,n,n,"http://www.ckworldwide.com/hose_covers.htm",n,0,0,2,0,0,15,n);
it=s1.addItem(4,5,n,"wedge collets",n,"","","",n,n,n,"http://www.ckworldwide.com/wedge_collets.htm",n,0,0,2,0,0,16,n);
it=s1.addItem(4,5,n,"safe-loc connectors",n,"","","",n,n,n,"http://www.ckworldwide.com/safe_loc.htm",n,0,0,2,0,0,17,n);
it=s1.addItem(4,5,n,"tungsten gauge",n,"","","http://www.ckworldwide.com/tungsten_gauge.htm",n,n,n,"http://www.ckworldwide.com/tungsten_gauge.htm",n,0,0,2,0,0,18,n);
it=s1.addItem(4,5,n,"trailing shield",n,"","","http://www.ckworldwide.com/trailing_shield.htm",n,n,n,"http://www.ckworldwide.com/trailing_shield.htm",n,0,0,2,0,0,19,n);
it=s1.addItem(4,5,n,"extension/hookup kits",n,"","","http://www.ckworldwide.com/hookup_extension_kits.htm",n,n,n,"http://www.ckworldwide.com/hookup_extension_kits.htm",n,0,0,2,0,0,20,n);
it=s0.addItem(1,2,n," &nbsp; &nbsp;cold wire feed &nbsp; &nbsp;",n,"","","",n,n,n,n,n,0,0,2,0,0,21,n);
var s1=it.addSubmenu(0,0,0,0,0,0,0,3,1,1,0,n,n,100,0,2,0,-1,1,200,200,0,0,"0,0,0",0,"0",1);
it=s1.addItem(4,5,n,"feed units",n,"","","",n,n,n,"http://www.ckworldwide.com/coldwire.htm",n,0,0,2,0,0,22,n);
it=s1.addItem(4,5,n,"hand held torches",n,"","","",n,n,n,"http://www.ckworldwide.com/coldwire_hand.htm",n,0,0,2,0,0,23,n);
it=s1.addItem(4,5,n,"machine mounted torches",n,"","","",n,n,n,"http://www.ckworldwide.com/coldwire_machine.htm",n,0,0,2,0,0,24,n);
it=s0.addItem(1,2,n," &nbsp; &nbsp;tungsten / grinder &nbsp; &nbsp;",n,"","","",n,n,n,n,n,0,0,2,0,0,25,n);
var s1=it.addSubmenu(0,0,0,0,0,0,0,3,1,1,0,n,n,100,0,3,0,-1,1,200,200,0,0,"0,0,0",0,"0",1);
it=s1.addItem(4,5,n,"tungsten electrodes",n,"","","",n,n,n,"http://www.ckworldwide.com/tungsten.htm",n,0,0,2,0,0,26,n);
it=s1.addItem(4,5,n,"tungsten grinder",n,"","","",n,n,n,"http://www.ckworldwide.com/turbosharp.htm",n,0,0,2,0,0,27,n);
it=s1.addItem(4,5,n,"tungsten gauge",n,"","","http://www.ckworldwide.com/tungsten_gauge.htm",n,n,n,"http://www.ckworldwide.com/tungsten_gauge.htm",n,0,0,2,0,0,28,n);
it=s0.addItem(1,2,n," &nbsp; &nbsp;purge chamber &nbsp; &nbsp;",n,"","","",n,n,n,"http://www.ckworldwide.com/purge_chamber.htm",n,0,0,2,0,0,29,n);
s0.pm.buildMenu();
}}