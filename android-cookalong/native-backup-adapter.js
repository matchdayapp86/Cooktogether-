const nativeKitchenBackup=window.CookingNativeBackup;
function exportNativeKitchenBackup(){
 if(!nativeKitchenBackup)return false;
 try{nativeKitchenBackup.save(JSON.stringify(state,null,2),'its-cooking-simple-backup-'+localDateKey(new Date())+'.json');}catch{toast('Could not open the backup file picker. Your kitchen is unchanged.');}return true;
}
function importNativeKitchenBackup(){
 if(!nativeKitchenBackup)return false;
 try{nativeKitchenBackup.open();}catch{toast('Could not open the backup file picker. Your kitchen is unchanged.');}return true;
}
window.addEventListener('cooking-native-backup-result',event=>{
 const result=event.detail||{};
 if(result.status==='saved'){toast('Backup saved. Keep a private copy somewhere safe.');return;}
 if(result.status==='cancelled'){toast('Backup transfer cancelled. Your kitchen is unchanged.');return;}
 if(result.status==='error'){toast('Backup transfer failed. Your kitchen is unchanged.');return;}
 if(result.status!=='import'||typeof result.data!=='string')return;
 try{
  const next=validateImport(JSON.parse(result.data));
  if(!confirm('Restore backup? This replaces the kitchen data saved on this device. Active timers stay running.'))return;
  if(!replaceSavedKitchen(next))return;
 }catch{toast('Could not restore. Check the file is an It’s Cooking Simple backup.');return;}
 navigate('home');toast('Backup restored');
});