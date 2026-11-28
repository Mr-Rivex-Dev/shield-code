const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs=require('fs'); const path=require('path');
function createWindow(){
 const win=new BrowserWindow({width:1500,height:950,minWidth:1000,minHeight:650,
  title:'Shield Code', backgroundColor:'#090a0e',
  webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false}});
 win.loadFile('index.html');
}
app.whenReady().then(()=>{createWindow();app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow()})});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
ipcMain.handle('open-file',async()=>{const r=await dialog.showOpenDialog({properties:['openFile'],filters:[{name:'Code files',extensions:['html','css','js','ts','py','json','md','txt','java','cpp','c','rs','go','php','rb','sql','xml','yaml','yml']} ]});if(r.canceled)return null;let f=r.filePaths[0];return {path:f,content:fs.readFileSync(f,'utf8')}});
ipcMain.handle('save-file',async(_,data)=>{let f=data.path;if(!f){const r=await dialog.showSaveDialog({defaultPath:data.name||'untitled.html'});if(r.canceled)return null;f=r.filePath;}fs.writeFileSync(f,data.content,'utf8');return f});
ipcMain.handle('open-folder',async()=>{const r=await dialog.showOpenDialog({properties:['openDirectory']});return r.canceled?null:r.filePaths[0]});
ipcMain.handle('external',(_,url)=>require('electron').shell.openExternal(url));
