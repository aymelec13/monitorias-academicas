// ===== Configuración de Firebase =====
// Proyecto: monitorias-academicas (cuenta aymelec13@gmail.com)
import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyBGk12yzyITDty46X4QQBggKHPd9O_yNSw',
  authDomain: 'monitorias-academicas.firebaseapp.com',
  projectId: 'monitorias-academicas',
  storageBucket: 'monitorias-academicas.firebasestorage.app',
  messagingSenderId: '400268448027',
  appId: '1:400268448027:web:1ab171189d3c06616f03be',
}

const app = initializeApp(firebaseConfig)

// instancia de Firestore que usan los componentes
export const db = getFirestore(app)
