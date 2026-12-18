import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AsyncStorage from '@react-native-async-storage/async-storage';

function useSaved<T,>(key: string, initial: T) {
  const [value, setValue] = useState(initial);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { let active = true; AsyncStorage.getItem(key).then(raw => { if (active && raw) setValue(JSON.parse(raw)); }).catch(() => { if (active) setError('No pudimos recuperar los datos guardados.'); }).finally(() => { if (active) setReady(true); }); return () => { active = false; }; }, [key]);
  useEffect(() => { if (ready) AsyncStorage.setItem(key, JSON.stringify(value)).catch(() => setError('No pudimos guardar los cambios.')); }, [key, value, ready]);
  return {value, setValue, ready, error};
}
function Button({label, onPress, active = false, disabled = false}: {label: string; onPress: () => void; active?: boolean; disabled?: boolean}) {
 return <Pressable accessibilityRole="button" accessibilityState={{selected: active, disabled}} disabled={disabled} onPress={onPress} style={({pressed}) => [s.button, active && s.active, {opacity: disabled ? .4 : pressed ? .65 : 1}]}><Text style={[s.buttonText, active && {color: '#fff'}]}>{label}</Text></Pressable>;
}
function Shell({children, eyebrow, title, subtitle}: {children: React.ReactNode; eyebrow: string; title: string; subtitle: string}) {
return <SafeAreaProvider><SafeAreaView style={s.safe}><StatusBar style="dark"/><KeyboardAvoidingView style={{flex: 1}} behavior={Platform.OS === 'ios' ? 'padding' : undefined}><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={s.page}><View style={s.brand}><Text style={s.logo}>●</Text><Text style={s.eyebrow}>{eyebrow}</Text><Text style={s.edition}>DEMO / 01</Text></View><Text style={s.title}>{title}</Text><Text style={s.subtitle}>{subtitle}</Text>{children}<Text style={s.footer}>HECHO CON REACT NATIVE  ·  PORTAFOLIO</Text></ScrollView></KeyboardAvoidingView></SafeAreaView></SafeAreaProvider>;
}
const BG='#eef1fa', INK='#242944', ACCENT='#6662b4';
type Habit={id:string;title:string;goal:string;days:string[]};
function dayKey(d:Date){return `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;}
export default function App(){
const {value:habits,setValue:setHabits,ready,error}=useSaved<Habit[]>('bloom.habits.v1',[{id:'1',title:'Mover el cuerpo',goal:'20 minutos de movimiento',days:[]},{id:'2',title:'Leer un poco',goal:'10 páginas, nuevas ideas',days:[]},{id:'3',title:'Tomar agua',goal:'Una pausa para hidratarte',days:[]}]);
const [title,setTitle]=useState('');const today=dayKey(new Date());
const week=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return {key:dayKey(d),label:['D','L','M','M','J','V','S'][d.getDay()],day:d.getDate()};});
const done=habits.filter(h=>h.days.includes(today)).length;
return <Shell eyebrow="BLOOM / HÁBITOS" title={'Pequeños rituales.\nGrandes cambios.'} subtitle="No necesitas hacerlo perfecto. Solo volver a empezar.">
<View style={s.card}><Text style={s.muted}>TU PROGRESO DE HOY</Text><Text style={s.large}>{done} de {habits.length}</Text><View style={s.bar}><View style={[s.fill,{width:`${habits.length?done/habits.length*100:0}%`}]}/></View><Text style={s.muted}>{done===habits.length&&habits.length?'Lo lograste. Disfruta tu progreso.':'Cada pequeño esfuerzo cuenta.'}</Text></View>
<Text style={s.section}>Los últimos 7 días</Text><View style={[s.row,{justifyContent:'space-between'}]}>{week.map(d=><View key={d.key} style={{alignItems:'center',gap:8}}><Text style={s.muted}>{d.label}</Text><View style={[s.badge,d.key===today&&{backgroundColor:ACCENT}]}><Text style={[s.badgeText,d.key===today&&{color:'#fff'}]}>{d.day}</Text></View></View>)}</View>
{!ready&&<Text style={s.muted}>Cargando hábitos…</Text>}{!!error&&<Text accessibilityRole="alert">{error}</Text>}
{habits.map(h=><View key={h.id} style={s.card}><Text style={s.section}>{h.title}</Text><Text style={s.muted}>{h.goal}</Text><View style={[s.row,{justifyContent:'space-between'}]}>{week.map(d=><Text key={d.key} accessibilityLabel={`${d.key}: ${h.days.includes(d.key)?'completado':'pendiente'}`} style={{fontSize:24,color:h.days.includes(d.key)?ACCENT:'#cdd0e1'}}>{h.days.includes(d.key)?'●':'○'}</Text>)}</View><Button label={h.days.includes(today)?'✓ Completado hoy':'Marcar como hecho'} active={h.days.includes(today)} disabled={!ready} onPress={()=>setHabits(habits.map(item=>item.id===h.id?{...item,days:item.days.includes(today)?item.days.filter(d=>d!==today):[...item.days,today]}:item))}/><Button label="Eliminar hábito" disabled={!ready} onPress={()=>setHabits(habits.filter(item=>item.id!==h.id))}/></View>)}
<Text style={s.section}>Un nuevo comienzo</Text><TextInput style={s.input} accessibilityLabel="Nombre del hábito" placeholder="Ej. Meditar 5 minutos" maxLength={60} value={title} onChangeText={setTitle}/><Button label="+ Crear hábito" active disabled={!ready||!title.trim()} onPress={()=>{setHabits([...habits,{id:Date.now().toString(),title:title.trim(),goal:'Tu momento de cada día',days:[]}]);setTitle('');}}/>
</Shell>;
}

const s = StyleSheet.create({
 safe:{flex:1,backgroundColor:BG}, page:{width:'100%',maxWidth:560,alignSelf:'center',padding:24,paddingBottom:40,gap:20},
 brand:{flexDirection:'row',alignItems:'center',gap:10,marginTop:12,marginBottom:20},logo:{color:ACCENT,fontSize:26},eyebrow:{fontSize:13,fontWeight:'800',letterSpacing:2,color:INK},edition:{marginLeft:'auto',fontSize:10,color:'#6c746e',letterSpacing:1},
 title:{fontSize:46,fontWeight:'800',letterSpacing:-2,color:INK,lineHeight:50},subtitle:{fontSize:16,lineHeight:25,color:'#647067',marginBottom:4},
 card:{backgroundColor:'#fff',borderRadius:24,padding:22,gap:16,borderWidth:1,borderColor:'#e5e8e0'},row:{flexDirection:'row',alignItems:'center',gap:12,flexWrap:'wrap'},
 section:{fontSize:20,fontWeight:'700',color:INK},muted:{fontSize:13,color:'#647067',lineHeight:21},large:{fontSize:36,fontWeight:'800',color:INK},
 button:{minHeight:46,justifyContent:'center',paddingHorizontal:18,paddingVertical:12,borderRadius:16,backgroundColor:'#e9ece5'},active:{backgroundColor:ACCENT},buttonText:{fontSize:14,fontWeight:'700',color:INK},
 input:{backgroundColor:'#fff',borderWidth:1,borderColor:'#d7ddd2',borderRadius:16,padding:16,fontSize:16,color:INK,minHeight:52},
 footer:{fontSize:10,letterSpacing:1.5,color:'#778276',textAlign:'center',marginTop:20},bar:{height:8,borderRadius:4,backgroundColor:'#e7eade',overflow:'hidden'},fill:{height:8,backgroundColor:ACCENT,borderRadius:4},
 badge:{alignSelf:'flex-start',borderRadius:20,backgroundColor:'#e9ece5',paddingHorizontal:12,paddingVertical:7},badgeText:{fontSize:11,letterSpacing:1,fontWeight:'700',color:INK},
});
